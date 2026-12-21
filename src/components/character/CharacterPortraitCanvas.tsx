import { useEffect, useMemo, useRef, useState } from "react";
import { PortraitConfig } from "@/types/character";
import {
  PortraitCatalog,
  buildUrlAnchorMap,
  getBodyBuildModifier,
  getRaceStatureRig,
  loadPortraitCatalog,
} from "@/lib/portraitCatalog";
import {
  FPS_15_STEP_MS,
  buildDrawTasks,
  drawPortraitFrame,
  getLoadedImageSync,
  loadImage,
  prepareDrawTaskSourcesAsync,
} from "@/lib/portraitRenderer";

let nextPortraitChannelId = 1;

interface CharacterPortraitCanvasProps {
  portrait?: PortraitConfig;
  bodyBuild?: string;
  animated?: boolean;
  fallbackRaceImage?: string;
  fallbackAlt?: string;
  className?: string;
  onCanvasElement?: (canvas: HTMLCanvasElement | null) => void;
}

export function CharacterPortraitCanvas({
  portrait,
  bodyBuild,
  animated = true,
  fallbackRaceImage,
  fallbackAlt = "Character portrait",
  className = "",
  onCanvasElement,
}: CharacterPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const channelIdRef = useRef<string>("");
  if (!channelIdRef.current) {
    channelIdRef.current = `portrait-canvas-${nextPortraitChannelId++}`;
  }
  const [catalog, setCatalog] = useState<PortraitCatalog | null>(null);
  const [renderedOk, setRenderedOk] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadPortraitCatalog()
      .then((c) => {
        if (mounted) setCatalog(c);
      })
      .catch(() => {
        if (mounted) setRenderedOk(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const urlAnchorMap = useMemo(() => (catalog ? buildUrlAnchorMap(catalog) : {}), [catalog]);
  const resolvedBuild = bodyBuild || portrait?.renderOptions?.bodyType || "athletic";

  useEffect(() => {
    onCanvasElement?.(canvasRef.current);
  }, [onCanvasElement, renderedOk]);

  useEffect(() => {
    if (!portrait || !catalog || !canvasRef.current) return;
    let cancelled = false;
    let rafId: number | null = null;

    const targetChar = catalog.characters.find((c) => c.id === portrait.baseCharacterId);
    const drawTasks = buildDrawTasks(portrait, catalog, urlAnchorMap, targetChar, true);
    const raceRig = getRaceStatureRig(targetChar?.raceId || portrait.baseCharacterId);
    const buildMod = getBodyBuildModifier(resolvedBuild);

    const paintAndAnimate = (
      rawImages: Array<HTMLImageElement | null>,
      tuckedImg: HTMLImageElement | null
    ) => {
      if (cancelled || !canvasRef.current) return;

      prepareDrawTaskSourcesAsync(
        drawTasks,
        rawImages,
        portrait,
        targetChar,
        tuckedImg,
        { channelId: channelIdRef.current }
      ).then(({ preparedTasks, preparedImages, superseded }) => {
        if (cancelled || superseded || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const { width, height } = catalog.canvas;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        drawPortraitFrame(ctx, width, height, preparedTasks, preparedImages, raceRig, buildMod, targetChar, 0, animated);
        setRenderedOk(true);

        if (!animated) return;

        let startTime = performance.now();
        let lastDrawnFrame = 0;

        const tick = (now: number) => {
          if (cancelled || !canvasRef.current) return;
          const nextFrame = Math.floor((now - startTime) / FPS_15_STEP_MS);
          if (nextFrame > lastDrawnFrame) {
            lastDrawnFrame = nextFrame;
            drawPortraitFrame(
              ctx,
              width,
              height,
              preparedTasks,
              preparedImages,
              raceRig,
              buildMod,
              targetChar,
              nextFrame,
              true
            );
          }
          rafId = window.requestAnimationFrame(tick);
        };

        startTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      });
    };

    const tuckedUrl = targetChar?.baseTuckedUrl ?? null;
    const syncImages = drawTasks.map((t) => getLoadedImageSync(t.url));
    const syncTucked = tuckedUrl ? getLoadedImageSync(tuckedUrl) : null;
    if (syncImages.every(Boolean) && (!tuckedUrl || syncTucked)) {
      paintAndAnimate(syncImages, syncTucked);
    } else {
      Promise.all([
        Promise.all(drawTasks.map((t) => loadImage(t.url))),
        tuckedUrl ? loadImage(tuckedUrl) : Promise.resolve(null),
      ]).then(([rawImages, tuckedImg]) => paintAndAnimate(rawImages, tuckedImg));
    }

    return () => {
      cancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [portrait, resolvedBuild, animated, catalog, urlAnchorMap]);

  if (!portrait) {
    if (fallbackRaceImage) {
      return (
        <div className={`relative overflow-hidden bg-muted ${className}`}>
          <img
            src={`/images/races/${fallbackRaceImage}`}
            alt={fallbackAlt}
            className="w-full h-full object-cover"
          />
        </div>
      );
    }
    return null;
  }

  return (
    <div className={`relative overflow-hidden bg-[#0c1d24] ${className}`}>
      <canvas
        ref={canvasRef}
        width={764}
        height={1024}
        className="w-full h-full object-contain block"
        style={{ imageRendering: "pixelated" }}
      />
      {!renderedOk && fallbackRaceImage && (
        <img
          src={`/images/races/${fallbackRaceImage}`}
          alt={fallbackAlt}
          className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
        />
      )}
    </div>
  );
}
