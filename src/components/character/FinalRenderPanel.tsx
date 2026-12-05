import { useEffect, useMemo, useRef, useState } from "react";
import {
  PortraitBodyType,
  PortraitConfig,
  PortraitRenderAge,
  PortraitRenderExpression,
  PortraitRenderOptions,
} from "@/types/character";
import { PortraitCatalog, loadPortraitCatalog } from "@/lib/portraitCatalog";
import {
  AGE_DESCRIPTIONS,
  BODY_TYPE_DESCRIPTIONS,
  CharacterSheetRenderContext,
  DEFAULT_RENDER_OPTIONS,
  EXPRESSION_DESCRIPTIONS,
  compileRenderPrompt,
} from "@/lib/renderSpecCompiler";
import { savePortraitRender, useStoredPortrait } from "@/lib/portraitStorage";
import {
  RENDER_BRIDGE_STORE_URL,
  RenderBridgeStatus,
  focusRenderTab,
  pingRenderBridge,
  requestAiRender,
  retryRenderGrab,
  sendRenderSavedAck,
  subscribeLateRenderComplete,
} from "@/lib/renderBridgeClient";
import { CharacterPortraitCanvas } from "./CharacterPortraitCanvas";
import { renderCleanPreRenderDataUrl } from "@/lib/portraitRenderer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  RefreshCw,
  RotateCcw,
  Upload,
  Wand2,
} from "lucide-react";

interface FinalRenderPanelProps {
  portrait: PortraitConfig;
  onChange: (next: PortraitConfig) => void;
  sheetContext?: CharacterSheetRenderContext;
  fallbackRaceImage?: string;
}

export function FinalRenderPanel({
  portrait,
  onChange,
  sheetContext,
  fallbackRaceImage,
}: FinalRenderPanelProps) {
  const [catalog, setCatalog] = useState<PortraitCatalog | null>(null);
  const [bridgeConnected, setBridgeConnected] = useState<boolean | null>(null);
  const [renderStatus, setRenderStatus] = useState<RenderBridgeStatus>("idle");
  const [renderMessage, setRenderMessage] = useState<string>("");
  const [copiedExtensionsUrl, setCopiedExtensionsUrl] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const renderOptions: PortraitRenderOptions = {
    ...DEFAULT_RENDER_OPTIONS,
    ...(portrait.renderOptions || {}),
  };

  const storedFinalUrl = useStoredPortrait(
    portrait.renderedPortraitId,
    Boolean(renderOptions.usePreRenderOnly)
  );

  useEffect(() => {
    let mounted = true;
    loadPortraitCatalog().then((c) => {
      if (mounted) setCatalog(c);
    });
    pingRenderBridge().then((ok) => {
      if (mounted) setBridgeConnected(ok);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const compiledSpec = useMemo(() => {
    if (!catalog) return { prompt: "", summary: "" };
    return compileRenderPrompt({ portrait, catalog, sheet: sheetContext });
  }, [portrait, catalog, sheetContext]);

  const updateRenderOptions = (patch: Partial<PortraitRenderOptions>) => {
    onChange({
      ...portrait,
      renderOptions: {
        ...renderOptions,
        ...patch,
      },
    });
  };

  const applyFinalRenderImage = async (rawDataUrl: string, jobId?: string) => {
    const renderId = `render_${Date.now()}`;
    await savePortraitRender(renderId, rawDataUrl);
    if (jobId) {
      sendRenderSavedAck(jobId);
    }
    const historyItem = {
      id: renderId,
      createdAt: new Date().toISOString(),
      bodyType: renderOptions.bodyType,
      expression: renderOptions.expression,
      age: renderOptions.age,
      promptSummary: compiledSpec.summary,
    };
    onChange({
      ...portrait,
      renderOptions: { ...renderOptions, usePreRenderOnly: false },
      renderedPortraitId: renderId,
      renderHistory: [historyItem, ...(portrait.renderHistory || [])].slice(0, 10),
    });
  };

  const applyLateRef = useRef(applyFinalRenderImage);
  applyLateRef.current = applyFinalRenderImage;

  useEffect(() => {
    return subscribeLateRenderComplete(
      async (res) => {
        await applyLateRef.current(res.imageDataUrl, res.renderJobId);
        setRenderStatus("idle");
        setRenderMessage("Recovered & saved final portrait from render tab cleanly.");
      },
      (errMsg) => {
        setRenderStatus("error");
        setRenderMessage(errMsg);
      }
    );
  }, []);

  const handleTriggerFinalRender = async () => {
    if (!catalog) return;
    try {
      const hasBridge = await pingRenderBridge();
      setBridgeConnected(hasBridge);
      if (!hasBridge) {
        setRenderStatus("error");
        setRenderMessage(
          "Render Bridge extension not connected yet. Follow the quick setup steps below, then click Re-check Extension (no page refresh needed)."
        );
        return;
      }

      setRenderStatus("starting");
      setRenderMessage("Exporting Stage 1 blueprint (without UI border)...");
      const baseImageDataUrl = await renderCleanPreRenderDataUrl(portrait, catalog, {
        includeFrame: false,
        bodyBuild: renderOptions.bodyType,
      });

      const result = await requestAiRender({
        baseImageDataUrl,
        prompt: compiledSpec.prompt,
        onStatus: (st, msg) => {
          setRenderStatus(st);
          if (msg) setRenderMessage(msg);
        },
      });

      await applyFinalRenderImage(result.imageDataUrl, result.renderJobId);
      setRenderStatus("idle");
      setRenderMessage("Final portrait rendered and saved cleanly.");
    } catch (err) {
      setRenderStatus("error");
      setRenderMessage(err instanceof Error ? err.message : "Render failed.");
    }
  };

  const handleManualImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === "string") {
        await applyFinalRenderImage(reader.result);
        setRenderStatus("idle");
        setRenderMessage("Imported rendered image saved cleanly.");
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const isRunning =
    renderStatus === "starting" ||
    renderStatus === "attaching" ||
    renderStatus === "generating" ||
    renderStatus === "saving";

  return (
    <div className="space-y-4">
      <Card className="p-3 border-primary/30 bg-muted/20 flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium">Use Pre-Render Directly (No AI Finalizer)</div>
          <p className="text-xs text-muted-foreground">
            Opt out of AI finalization and use the Stage 1 paper-doll blueprint directly (locked bust anatomy, no AI-rendered body build or sheet weapon artwork).
          </p>
        </div>
        <Switch
          checked={Boolean(renderOptions.usePreRenderOnly)}
          onCheckedChange={(checked) => updateRenderOptions({ usePreRenderOnly: checked })}
        />
      </Card>

      {!renderOptions.usePreRenderOnly && (
        <>
          {/* Locked Pipeline Visual Preview: Side-by-Side Blueprint vs Final Portrait */}
          <Card className="p-4 border-primary/40 bg-card/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-cinzel font-semibold text-primary">
                  Stage 2 Final Portrait Pipeline
                </h4>
                <p className="text-xs text-muted-foreground">
                  Visual style &amp; portrait framing are locked to the Skyrim Codex 32-bit aesthetic for 2D gameplay sprite compatibility.
                </p>
              </div>
              {bridgeConnected === true ? (
                <Badge variant="outline" className="text-xs border-emerald-500/40 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                  Extension Connected
                </Badge>
              ) : bridgeConnected === false ? (
                <Badge variant="outline" className="text-xs border-amber-500/40 text-amber-400">
                  <AlertTriangle className="w-3.5 h-3.5 mr-1" />
                  Extension Not Detected
                </Badge>
              ) : null}
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="space-y-1.5 text-center">
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Stage 1 Pre-Render
                </div>
                <div className="aspect-[764/1024] w-full rounded-md overflow-hidden border border-border bg-[#0c1d24]">
                  <CharacterPortraitCanvas
                    portrait={portrait}
                    bodyBuild={renderOptions.bodyType}
                    animated={false}
                    fallbackRaceImage={fallbackRaceImage}
                    className="w-full h-full"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-center">
                <div className="text-[11px] uppercase tracking-wider text-primary font-semibold">
                  Final Rendered Portrait
                </div>
                <div className="aspect-[764/1024] w-full rounded-md overflow-hidden border-2 border-primary/50 bg-[#0c1d24] flex items-center justify-center">
                  {storedFinalUrl ? (
                    <img
                      src={storedFinalUrl}
                      alt="Final rendered character portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="p-3 text-center text-xs text-muted-foreground space-y-1">
                      <Wand2 className="w-6 h-6 mx-auto text-primary/60" />
                      <div>{isRunning ? "Rendering in Google AI Mode..." : "Not rendered yet"}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <Button
                size="sm"
                onClick={handleTriggerFinalRender}
                disabled={isRunning || !catalog}
                className="h-9 px-4 text-xs"
              >
                <Wand2 className="w-3.5 h-3.5 mr-1.5" />
                {isRunning
                  ? "Rendering..."
                  : storedFinalUrl
                  ? "Re-Render Final Portrait"
                  : "Render Final Portrait"}
              </Button>

              {(isRunning || renderStatus === "needs-attention" || renderStatus === "error") && (
                <>
                  <Button size="sm" variant="outline" className="h-9 text-xs" onClick={focusRenderTab}>
                    <ExternalLink className="w-3.5 h-3.5 mr-1" />
                    Focus Render Tab
                  </Button>
                  <Button size="sm" variant="outline" className="h-9 text-xs" onClick={retryRenderGrab}>
                    <RefreshCw className="w-3.5 h-3.5 mr-1" />
                    Retry Grab
                  </Button>
                </>
              )}

              {storedFinalUrl && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9 text-xs"
                    onClick={() => {
                      const a = document.createElement("a");
                      a.download = `${sheetContext?.name || "character"}_final_portrait.webp`;
                      a.href = storedFinalUrl;
                      a.click();
                    }}
                  >
                    <Download className="w-3.5 h-3.5 mr-1" />
                    Download
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-9 text-xs text-muted-foreground"
                    onClick={() => onChange({ ...portrait, renderedPortraitId: undefined })}
                  >
                    <RotateCcw className="w-3.5 h-3.5 mr-1" />
                    Clear Final Render
                  </Button>
                </>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleManualImageUpload}
              />
              <Button
                size="sm"
                variant="ghost"
                className="h-9 text-xs text-muted-foreground"
                onClick={() => fileInputRef.current?.click()}
                title="Import a rendered image manually"
              >
                <Upload className="w-3.5 h-3.5 mr-1" />
                Import Image
              </Button>
            </div>

            {renderMessage && (
              <div
                className={`text-xs rounded-md px-3 py-2 border ${
                  renderStatus === "error" || renderStatus === "needs-attention"
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                    : "border-primary/30 bg-primary/10 text-foreground"
                }`}
              >
                {renderMessage}
              </div>
            )}

            {bridgeConnected === false && (
              <div className="rounded-md border border-primary/30 bg-background/70 p-3.5 space-y-3 text-xs text-muted-foreground">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-foreground text-xs">
                      Quick Setup for Playtesters (~60 seconds, uses your Google account)
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      One-time setup in Chrome or Edge — your progress on this page stays safe.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {RENDER_BRIDGE_STORE_URL && (
                      <Button asChild size="sm" variant="default" className="h-7 text-xs">
                        <a
                          href={RENDER_BRIDGE_STORE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                          Add to Chrome
                        </a>
                      </Button>
                    )}
                    <Button asChild size="sm" variant={RENDER_BRIDGE_STORE_URL ? "outline" : "default"} className="h-7 text-xs">
                      <a
                        href="/downloads/skyrim-codex-render-bridge.zip"
                        download="skyrim-codex-render-bridge.zip"
                      >
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        Download Extension (.zip)
                      </a>
                    </Button>
                  </div>
                </div>

                <ol className="space-y-1.5 text-[11px] text-foreground/90">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary shrink-0">1.</span>
                    <span>
                      Click <strong className="text-foreground">Download Extension (.zip)</strong> above to save{" "}
                      <code className="text-foreground">skyrim-codex-render-bridge.zip</code>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary shrink-0">2.</span>
                    <span>
                      <strong className="text-foreground">Unpack the zip folder first</strong> (Chrome cannot load a{" "}
                      <code className="text-foreground">.zip</code> directly): on Windows, right-click the file →{" "}
                      <em className="text-foreground">Extract All</em> → <em className="text-foreground">Extract</em>; on Mac, double-click the{" "}
                      <code className="text-foreground">.zip</code> to extract the{" "}
                      <code className="text-foreground">skyrim-codex-render-bridge</code> folder.
                    </span>
                  </li>
                  <li className="flex items-center flex-wrap gap-1.5">
                    <span className="font-semibold text-primary shrink-0">3.</span>
                    <span>Open a new browser tab and go to</span>
                    <code className="px-1.5 py-0.5 rounded bg-muted text-foreground font-mono text-[11px]">
                      chrome://extensions
                    </code>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-6 px-2 text-[10px]"
                      onClick={() => {
                        navigator.clipboard?.writeText("chrome://extensions");
                        setCopiedExtensionsUrl(true);
                        window.setTimeout(() => setCopiedExtensionsUrl(false), 2000);
                      }}
                    >
                      {copiedExtensionsUrl ? (
                        <>
                          <Check className="w-3 h-3 mr-1 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                    <span>then switch <strong className="text-foreground">Developer mode</strong> ON (top right).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-primary shrink-0">4.</span>
                    <span>
                      Click <strong className="text-foreground">Load unpacked</strong> (top left) and select the{" "}
                      <strong className="text-foreground">unpacked</strong>{" "}
                      <code className="text-foreground">skyrim-codex-render-bridge</code> folder (the folder containing{" "}
                      <code className="text-foreground">manifest.json</code>).
                    </span>
                  </li>
                  <li className="flex items-center flex-wrap gap-2">
                    <span className="font-semibold text-primary shrink-0">5.</span>
                    <span>Make sure you&apos;re signed into Google in Chrome, then click</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="h-6 px-2.5 text-[11px]"
                      onClick={async () => {
                        const ok = await pingRenderBridge();
                        setBridgeConnected(ok);
                        if (ok) {
                          setRenderStatus("idle");
                          setRenderMessage("Render Bridge detected and ready!");
                        } else {
                          setRenderStatus("error");
                          setRenderMessage("Still not detected — make sure Developer mode is ON and you selected the folder with manifest.json, or reload this tab once.");
                        }
                      }}
                    >
                      <RefreshCw className="w-3 h-3 mr-1" />
                      Re-check Extension
                    </Button>
                  </li>
                </ol>
              </div>
            )}
          </Card>

          {/* Rich Physique, Expression & Age Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Card className="p-3 border-border space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                Body Type / Physique
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(BODY_TYPE_DESCRIPTIONS) as PortraitBodyType[]).map((key) => (
                  <Button
                    key={key}
                    size="sm"
                    variant={renderOptions.bodyType === key ? "default" : "outline"}
                    className="h-7 text-[11px] px-2"
                    onClick={() => updateRenderOptions({ bodyType: key })}
                  >
                    {BODY_TYPE_DESCRIPTIONS[key].label}
                  </Button>
                ))}
              </div>
              <Input
                value={renderOptions.customBodyNote || ""}
                onChange={(e) => updateRenderOptions({ customBodyNote: e.target.value })}
                placeholder="Custom build details (e.g., towering, broad-shouldered, gaunt)..."
                className="h-8 text-xs"
              />
            </Card>

            <Card className="p-3 border-border space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                Facial Expression &amp; Bearing
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(EXPRESSION_DESCRIPTIONS) as PortraitRenderExpression[]).map((key) => (
                  <Button
                    key={key}
                    size="sm"
                    variant={renderOptions.expression === key ? "default" : "outline"}
                    className="h-7 text-[11px] px-2"
                    onClick={() => updateRenderOptions({ expression: key })}
                  >
                    {EXPRESSION_DESCRIPTIONS[key].label}
                  </Button>
                ))}
              </div>
              <Input
                value={renderOptions.customExpressionNote || ""}
                onChange={(e) => updateRenderOptions({ customExpressionNote: e.target.value })}
                placeholder="Custom expression cue (e.g., clenching jaw, glowing stare)..."
                className="h-8 text-xs"
              />
            </Card>

            <Card className="p-3 border-border space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                Age &amp; Weathering
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(AGE_DESCRIPTIONS) as PortraitRenderAge[]).map((key) => (
                  <Button
                    key={key}
                    size="sm"
                    variant={renderOptions.age === key ? "default" : "outline"}
                    className="h-7 text-[11px] px-2"
                    onClick={() => updateRenderOptions({ age: key })}
                  >
                    {AGE_DESCRIPTIONS[key].label}
                  </Button>
                ))}
              </div>
              <Input
                value={renderOptions.customAgeNote || ""}
                onChange={(e) => updateRenderOptions({ customAgeNote: e.target.value })}
                placeholder="Custom weathering (e.g., frostbite scars, ash-worn skin)..."
                className="h-8 text-xs"
              />
            </Card>
          </div>

          <Card className="p-3 border-border space-y-2">
            <Label className="text-[11px] uppercase tracking-wider text-muted-foreground block">
              Compiled Character Sheet + Pre-Render Prompt Spec (Style Locked)
            </Label>
            <pre className="text-[11px] leading-relaxed whitespace-pre-wrap rounded-md border border-border bg-muted/40 p-2.5 max-h-36 overflow-y-auto text-muted-foreground">
              {compiledSpec.prompt}
            </pre>
          </Card>

          {(portrait.renderHistory || []).length > 0 && (
            <Card className="p-3 border-border space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                Saved Campaign Renders ({portrait.renderHistory?.length})
              </Label>
              <div className="flex flex-wrap gap-1.5">
                {portrait.renderHistory?.map((item) => (
                  <Button
                    key={item.id}
                    size="sm"
                    variant={portrait.renderedPortraitId === item.id ? "default" : "outline"}
                    className="h-7 text-[11px]"
                    onClick={() => onChange({ ...portrait, renderedPortraitId: item.id })}
                  >
                    {item.promptSummary}
                  </Button>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
