import { useEffect, useMemo, useRef, useState } from "react";
import {
  Equipment,
  Kit,
  PortraitBackdropStyle,
  PortraitBodyType,
  PortraitConfig,
  PortraitPaletteOptions,
  PortraitRenderAge,
  PortraitRenderExpression,
  PortraitRenderOptions,
  PortraitTint,
} from "@/types/character";
import {
  AGE_DESCRIPTIONS,
  BACKDROP_OPTIONS,
  BODY_TYPE_DESCRIPTIONS,
  CHARACTER_PALETTES,
  CatalogCharacter,
  CharacterColorPalette,
  DEFAULT_RENDER_OPTIONS,
  DEFAULT_TINT,
  EXPRESSION_DESCRIPTIONS,
  HARMONIZE_TEMP_PRESETS,
  HORN_ACCENT_PRESETS,
  PortraitCatalog,
  SlotOption,
  TINT_PRESETS,
  TintGroup,
  buildDefaultPortraitConfig,
  buildRandomizedPortraitConfig,
  collectSlotOptions,
  createDefaultTints,
  findPairedHairBackUrl,
  getDefaultEarOrderForRace,
  getDefaultPaletteOptionsForRace,
  getHeadgearClearSlots,
  loadPortraitCatalog,
  raceToCharacterId,
  randomizePortraitConfig,
} from "@/lib/portraitCatalog";
import {
  resolveCanonicalArmorUrl,
  resolveCanonicalShieldUrl,
  resolveCanonicalWeapon,
  syncPortraitWithEquipment,
} from "@/lib/canonicalGear";
import { CharacterPortraitCanvas } from "./CharacterPortraitCanvas";
import { renderCleanPreRenderDataUrl } from "@/lib/portraitRenderer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dices,
  Download,
  EyeOff,
  Palette,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Layers,
  Lock,
  RefreshCw,
  Wand2,
} from "lucide-react";

interface CommittedSliderProps {
  label: string;
  ariaLabel?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  onCommit: (next: number) => void;
}

function CommittedSlider({
  label,
  ariaLabel,
  min,
  max,
  step,
  value,
  unit = "",
  onCommit,
}: CommittedSliderProps) {
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    setDraft(value);
  }, [value]);
  return (
    <div>
      <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
        <span>{label}</span>
        <span>
          {draft}
          {unit}
        </span>
      </div>
      <Slider
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={step}
        value={[draft]}
        onValueChange={([v]) => setDraft(v)}
        onValueCommit={([v]) => onCommit(v)}
      />
    </div>
  );
}

interface DebouncedColorInputProps {
  ariaLabel: string;
  value: string;
  className?: string;
  delayMs?: number;
  onCommit: (hex: string) => void;
}

function DebouncedColorInput({
  ariaLabel,
  value,
  className,
  delayMs = 120,
  onCommit,
}: DebouncedColorInputProps) {
  const [draft, setDraft] = useState(value);
  const timerRef = useRef<number | null>(null);
  const onCommitRef = useRef(onCommit);
  onCommitRef.current = onCommit;

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <input
      type="color"
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => {
        const nextHex = e.target.value;
        setDraft(nextHex);
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          onCommitRef.current(nextHex);
        }, delayMs);
      }}
      className={className}
    />
  );
}

interface AppearanceStudioProps {
  value: PortraitConfig | undefined;
  raceId: string;
  onChange: (next: PortraitConfig) => void;
  allowSkeletonSwitch?: boolean;
  compactHeader?: boolean;
  starterMode?: boolean;
  selectedKit?: Kit | null;
  characterEquipment?: Equipment[];
  legacyAiRender?: boolean;
}

const SLOT_DISPLAY_ORDER: Record<string, number> = {
  // Hair & Beard: front hair first, then back hair, then facial hair
  "15_hair_front.png": 1,
  "02_hair_back.png": 2,
  "11_facial_hair.png": 3,
  // Eyes & Brows
  "08_eyes.png": 1,
  "09_eyebrows.png": 2,
  // Crowns & Ears
  "16_headgear_horns.png": 1,
  "12_earring_ears.png": 2,
  // Wardrobe
  "13_armor_torso.png": 1,
  "14_cloak_mantle.png": 2,
  "01b_weapon_back.png": 3,
  "01c_shield_back.png": 4,
  // Face & Body: facial features before body markings
  "05_nose.png": 1,
  "06_mouth.png": 2,
  "07_tusks_whiskers.png": 3,
  "04_body_markings.png": 4,
};

const BASE_TABS = [
  { id: "presets", label: "Presets" },
  { id: "Hair", label: "Hair & Beard" },
  { id: "Eyes & Brows", label: "Eyes" },
  { id: "Markings", label: "Scars & Paint" },
  { id: "Accessories", label: "Crowns & Ears" },
  { id: "Wardrobe", label: "Attire" },
  { id: "Face & Body", label: "Features" },
  { id: "physique", label: "Physique & Vibe" },
  { id: "colors", label: "Color Studio" },
];

const TINT_GROUP_LABELS: Array<{ key: Exclude<TintGroup, "none">; label: string }> = [
  { key: "skin", label: "Skin / Scales / Fur" },
  { key: "hair", label: "Hair / Brow / Beard" },
  { key: "eyes", label: "Eyes & Glow" },
  { key: "warpaint", label: "Warpaint / Scars / Tattoo" },
  { key: "gear", label: "Armor / Crowns" },
  { key: "cloak", label: "Cloak / Scarf / Amulet" },
];

export function AppearanceStudio({
  value,
  raceId,
  onChange,
  allowSkeletonSwitch = false,
  compactHeader = false,
  starterMode = false,
  selectedKit = null,
  characterEquipment,
  legacyAiRender = false,
}: AppearanceStudioProps) {
  const [catalog, setCatalog] = useState<PortraitCatalog | null>(null);
  const [activeTab, setActiveTab] = useState("presets");
  const [slotSearch, setSlotSearch] = useState<Record<string, string>>({});
  const [isAnimated, setIsAnimated] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const renderOptions: PortraitRenderOptions = {
    ...DEFAULT_RENDER_OPTIONS,
    ...(value?.renderOptions || {}),
  };

  const tabsList = useMemo(
    () =>
      BASE_TABS.map((t) =>
        t.id === "physique"
          ? { ...t, label: legacyAiRender ? "Physique & Vibe" : "Physique" }
          : t
      ),
    [legacyAiRender]
  );

  useEffect(() => {
    let mounted = true;
    loadPortraitCatalog().then((c) => {
      if (mounted) setCatalog(c);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const activeChar: CatalogCharacter | undefined = useMemo(() => {
    if (!catalog) return undefined;
    const requestedId = value?.baseCharacterId || raceToCharacterId(raceId, "female");
    return (
      catalog.characters.find((c) => c.id === requestedId) ||
      catalog.characters.find((c) => c.raceId === raceId) ||
      catalog.characters[0]
    );
  }, [catalog, value?.baseCharacterId, raceId]);

  useEffect(() => {
    if (!catalog || !activeChar) return;
    if (!value) {
      let initial = buildRandomizedPortraitConfig(catalog, activeChar, {
        unlockAllRaces: false,
        starterMode: Boolean(starterMode),
        selectedKit: selectedKit ?? null,
      });
      if (!starterMode && characterEquipment) {
        initial = syncPortraitWithEquipment(initial, characterEquipment);
      }
      onChange(initial);
    }
  }, [catalog, activeChar, value, starterMode, selectedKit, characterEquipment, onChange]);

  if (!catalog || !activeChar || !value) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Loading Tamriel Character Studio...
      </div>
    );
  }

  const unlockAllRaces = Boolean(value.unlockAllRaces);

  const enforceGearConstraints = (cfg: PortraitConfig): PortraitConfig => {
    let next = cfg;
    if (starterMode) {
      if (selectedKit) {
        next = syncPortraitWithEquipment(next, selectedKit.equipment);
      }
      next = {
        ...next,
        slots: {
          ...next.slots,
          "14_cloak_mantle.png": null,
          "16_headgear_horns.png": null,
        },
      };
    } else if (characterEquipment && next.autoSyncEquipment !== false) {
      next = syncPortraitWithEquipment(next, characterEquipment);
    }
    return next;
  };

  const preserveStylingOnSwitch = (fresh: PortraitConfig): PortraitConfig => {
    const sharedSlots = [
      "16_headgear_horns.png",
      "14_cloak_mantle.png",
      "10_face_markings.png",
      "04_body_markings.png",
      "01b_weapon_back.png",
      "01c_shield_back.png",
    ] as const;
    const nextSlots = { ...fresh.slots };
    for (const key of sharedSlots) {
      if (value.slots && Object.prototype.hasOwnProperty.call(value.slots, key)) {
        nextSlots[key] = value.slots[key];
      }
    }
    return enforceGearConstraints({
      ...fresh,
      slots: nextSlots,
      tints: value.tints,
      paletteOptions: value.paletteOptions,
      backdropStyle: value.backdropStyle,
      renderOptions: value.renderOptions,
      earLayerOrder: value.earLayerOrder,
      autoSyncEquipment: value.autoSyncEquipment,
      unlockAllRaces: value.unlockAllRaces,
      offhandWeaponUrl: value.offhandWeaponUrl,
      weaponTint: value.weaponTint,
      offhandWeaponTint: value.offhandWeaponTint,
    });
  };

  const handleGenderSwitch = (gender: "female" | "male") => {
    const nextChar =
      catalog.characters.find(
        (c) => c.raceId === activeChar.raceId && c.gender === gender
      ) || catalog.characters.find((c) => c.gender === gender);
    if (!nextChar || nextChar.id === activeChar.id) return;
    const fresh = buildRandomizedPortraitConfig(catalog, nextChar, {
      unlockAllRaces,
      starterMode: Boolean(starterMode),
      selectedKit: selectedKit ?? null,
    });
    onChange(preserveStylingOnSwitch(fresh));
  };

  const handleSkeletonSwitch = (charId: string) => {
    const nextChar = catalog.characters.find((c) => c.id === charId);
    if (!nextChar) return;
    const fresh = buildRandomizedPortraitConfig(catalog, nextChar, {
      unlockAllRaces,
      starterMode: Boolean(starterMode),
      selectedKit: selectedKit ?? null,
    });
    onChange(preserveStylingOnSwitch(fresh));
  };

  const handleApplyVariant = (variantId: string) => {
    const fresh = buildDefaultPortraitConfig(activeChar, variantId);
    const defaultEarOrder = getDefaultEarOrderForRace(activeChar.raceId);
    onChange(
      enforceGearConstraints({
        ...fresh,
        tints: value.tints || createDefaultTints(),
        unlockAllRaces: value.unlockAllRaces,
        backdropStyle: value.backdropStyle || "rune",
        earLayerOrder: activeChar.earOverlayUrl ? (value.earLayerOrder || defaultEarOrder) : "under",
        autoSyncEquipment: value.autoSyncEquipment,
        renderOptions: value.renderOptions,
        paletteOptions: value.paletteOptions ?? getDefaultPaletteOptionsForRace(activeChar.id),
      })
    );
  };

  const handleResetToBase = () => {
    const fresh = buildDefaultPortraitConfig(activeChar, "base");
    const defaultEarOrder = getDefaultEarOrderForRace(activeChar.raceId);
    onChange(
      enforceGearConstraints({
        ...fresh,
        earLayerOrder: activeChar.earOverlayUrl ? (value.earLayerOrder || defaultEarOrder) : "under",
        autoSyncEquipment: value.autoSyncEquipment,
        renderOptions: value.renderOptions,
      })
    );
  };

  const handleSlotSelect = (slotKey: string, url: string | null, optionLabel?: string) => {
    const nextSlots: Record<string, string | null> = {
      ...value.slots,
      [slotKey]: url,
    };

    // Always keep 02_hair_back paired when changing 15_hair_front so front/back silhouettes match seamlessly
    if (slotKey === "15_hair_front.png") {
      nextSlots["02_hair_back.png"] = url ? findPairedHairBackUrl(catalog, url) : null;
    }

    // If equipping headgear that carries clearSlots (e.g. horned_helm), clear conflicting hair/beard/earrings;
    // conversely, equipping a conflicting hair/beard/earring slot unequips the full-enclosure headgear.
    if (slotKey === "16_headgear_horns.png" && url) {
      for (const clearKey of getHeadgearClearSlots(catalog, url, activeChar.raceId)) {
        nextSlots[clearKey] = null;
      }
    } else if (url && nextSlots["16_headgear_horns.png"]) {
      const activeClearSlots = getHeadgearClearSlots(
        catalog,
        nextSlots["16_headgear_horns.png"],
        activeChar.raceId
      );
      if (activeClearSlots.includes(slotKey)) {
        nextSlots["16_headgear_horns.png"] = null;
      }
    }

    let nextWeaponTint = value.weaponTint;
    if (slotKey === "01b_weapon_back.png") {
      if (!url) {
        nextWeaponTint = undefined;
      } else if (optionLabel) {
        nextWeaponTint = resolveCanonicalWeapon(optionLabel)?.tint;
      }
    }

    onChange({
      ...value,
      presetVariantId: "custom",
      slots: nextSlots,
      weaponTint: nextWeaponTint,
    });
  };

  const handleNudgeSlot = (slotKey: string, dxDelta: number, dyDelta: number, reset = false) => {
    const currentOffset = value.slotOffsets?.[slotKey] || { dx: 0, dy: 0 };
    const nextOffset = reset
      ? { dx: 0, dy: 0 }
      : {
          dx: Math.max(-40, Math.min(40, currentOffset.dx + dxDelta)),
          dy: Math.max(-40, Math.min(40, currentOffset.dy + dyDelta)),
        };
    onChange({
      ...value,
      slotOffsets: {
        ...(value.slotOffsets || {}),
        [slotKey]: nextOffset,
        ...(slotKey === "15_hair_front.png" ? { "02_hair_back.png": nextOffset } : {}),
      },
    });
  };

  const activePaletteOpts: PortraitPaletteOptions =
    value.paletteOptions ?? getDefaultPaletteOptionsForRace(activeChar.id);

  const handleTintChange = (group: Exclude<TintGroup, "none">, patch: Partial<PortraitTint>) => {
    const current = value.tints?.[group] || { ...DEFAULT_TINT };
    const prevGroupColors = activePaletteOpts.groupColors;
    const shouldClearSkinMatch = group === "hair" && Boolean(activePaletteOpts.matchHairToSkin);
    let nextPaletteOpts = value.paletteOptions;
    if ((prevGroupColors && prevGroupColors[group]) || shouldClearSkinMatch) {
      const nextGroupColors = { ...(prevGroupColors || {}) };
      delete nextGroupColors[group];
      nextPaletteOpts = {
        ...activePaletteOpts,
        presetId: undefined,
        groupColors: nextGroupColors,
        ...(shouldClearSkinMatch ? { matchHairToSkin: false } : {}),
      };
    }
    onChange({
      ...value,
      tints: {
        ...value.tints,
        [group]: { ...current, ...patch },
      },
      paletteOptions: nextPaletteOpts,
    });
  };

  const updatePaletteOptions = (patch: Partial<PortraitPaletteOptions>) => {
    const current = activePaletteOpts;
    const hasManualKey =
      "matchHairToSkin" in patch ||
      "groupColors" in patch ||
      "hairAccentHex" in patch ||
      "seamBlend" in patch ||
      "paletteSmoothing" in patch ||
      "harmonizeHex" in patch;
    onChange({
      ...value,
      paletteOptions: {
        ...current,
        ...patch,
        presetId: "presetId" in patch ? patch.presetId : hasManualKey ? undefined : current.presetId,
      },
    });
  };

  const handleGroupColorChange = (group: Exclude<TintGroup, "none">, hex: string | null) => {
    const nextGroupColors = { ...(activePaletteOpts.groupColors || {}) };
    const nextTints = { ...(value.tints || createDefaultTints()) };
    const shouldClearSkinMatch = group === "hair" && Boolean(hex) && Boolean(activePaletteOpts.matchHairToSkin);
    if (hex) {
      nextGroupColors[group] = hex;
      nextTints[group] = { ...DEFAULT_TINT };
    } else {
      delete nextGroupColors[group];
    }
    onChange({
      ...value,
      tints: nextTints,
      paletteOptions: {
        ...activePaletteOpts,
        presetId: undefined,
        groupColors: nextGroupColors,
        ...(shouldClearSkinMatch ? { matchHairToSkin: false } : {}),
      },
    });
  };

  const handleResetGroupTint = (group: Exclude<TintGroup, "none">) => {
    const nextGroupColors = { ...(activePaletteOpts.groupColors || {}) };
    delete nextGroupColors[group];
    onChange({
      ...value,
      tints: {
        ...(value.tints || createDefaultTints()),
        [group]: { ...DEFAULT_TINT },
      },
      paletteOptions: {
        ...activePaletteOpts,
        presetId: undefined,
        groupColors: nextGroupColors,
      },
    });
  };

  const applyCharacterPalette = (palette: CharacterColorPalette) => {
    const nextTints = createDefaultTints();
    const nextGroupColors = { ...(palette.paletteOptions.groupColors || {}) };
    if (palette.paletteOptions.matchHairToSkin) {
      delete nextGroupColors.hair;
    }
    onChange({
      ...value,
      tints: nextTints,
      backdropStyle: palette.backdropStyle || value.backdropStyle,
      paletteOptions: {
        ...palette.paletteOptions,
        presetId: palette.id,
        groupColors: nextGroupColors,
      },
    });
  };

  const clearPaletteOverride = () => {
    onChange({
      ...value,
      tints: createDefaultTints(),
      paletteOptions: getDefaultPaletteOptionsForRace(activeChar.id),
    });
  };

  const handleBackdropChange = (backdropStyle: PortraitBackdropStyle) => {
    onChange({ ...value, backdropStyle });
  };

  const handleRandomizeAll = () => {
    onChange(
      randomizePortraitConfig(
        catalog,
        activeChar,
        value,
        unlockAllRaces,
        starterMode,
        selectedKit ?? null
      )
    );
  };

  const handleDownloadPng = async () => {
    const link = document.createElement("a");
    link.download = `${activeChar.id}_portrait.png`;
    try {
      link.href = await renderCleanPreRenderDataUrl(value, catalog, {
        includeFrame: true,
        bodyBuild: renderOptions.bodyType,
      });
      link.click();
      return;
    } catch {
      const canvas = canvasRef.current;
      if (!canvas) return;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  const updateRenderOptions = (patch: Partial<PortraitRenderOptions>) => {
    onChange({
      ...value,
      renderOptions: {
        ...renderOptions,
        ...patch,
      },
    });
  };

  const slotsForCategory = (category: string) =>
    Object.entries(catalog.slots)
      .filter(([slotKey, meta]) => meta.category === category && slotKey !== "02_hair_back.png")
      .sort(([aKey], [bKey]) => (SLOT_DISPLAY_ORDER[aKey] ?? 99) - (SLOT_DISPLAY_ORDER[bKey] ?? 99));

  const sameRaceVariants = activeChar.variants.filter((v) => {
    if (v.isPreset === false) return false;
    if (starterMode && v.isExpansionPack) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      {!compactHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
          <div>
            <h3 className="text-xl font-cinzel text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Appearance Studio &amp; Face Sculptor
            </h3>
            <p className="text-xs text-muted-foreground">
              Mix hairstyles, scars, glowing eyes, circlets &amp; Skyrim guild armors across compatible rigs, then tune unlimited HSL pigments.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-md border border-border overflow-hidden">
              <Button
                size="sm"
                variant={activeChar.gender === "female" ? "default" : "ghost"}
                className="rounded-none h-8 text-xs px-3"
                onClick={() => handleGenderSwitch("female")}
              >
                Female
              </Button>
              <Button
                size="sm"
                variant={activeChar.gender === "male" ? "default" : "ghost"}
                className="rounded-none h-8 text-xs px-3"
                onClick={() => handleGenderSwitch("male")}
              >
                Male
              </Button>
            </div>
            {allowSkeletonSwitch && (
              <select
                value={activeChar.id}
                onChange={(e) => handleSkeletonSwitch(e.target.value)}
                className="h-8 px-2 rounded-md border border-border bg-card text-xs text-foreground"
              >
                {catalog.characters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.displayName}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5 items-start">
        {/* Left Live Canvas Dock */}
        <Card className="p-3 bg-card/80 border-primary/30 space-y-2.5 lg:sticky lg:top-0">
          <div className="aspect-[764/1024] w-full rounded-md overflow-hidden border border-border shadow-lg bg-[#0c1d24]">
            <CharacterPortraitCanvas
              portrait={value}
              bodyBuild={renderOptions.bodyType}
              animated={isAnimated}
              onCanvasElement={(c) => {
                canvasRef.current = c;
              }}
              className="w-full h-full"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsAnimated((prev) => !prev)}
            className={`w-full flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-full border text-[11px] font-medium transition-colors ${
              isAnimated
                ? "border-primary/50 bg-primary/15 text-primary hover:bg-primary/25"
                : "border-border bg-muted/30 text-muted-foreground hover:text-foreground"
            }`}
          >
            {isAnimated ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            15 FPS Idle Animation: {isAnimated ? "On" : "Paused"}
          </button>

          {activeChar.earOverlayUrl && (
            <div className="flex items-center justify-between gap-1.5 rounded-full border border-border bg-muted/30 p-1">
              <span className="text-[11px] text-muted-foreground pl-2">Ears:</span>
              <div className="grid grid-cols-2 gap-1 flex-1">
                <button
                  type="button"
                  onClick={() => onChange({ ...value, earLayerOrder: "over" })}
                  className={`py-1 px-2 rounded-full text-[11px] font-medium transition-colors ${
                    (value.earLayerOrder || "over") === "over"
                      ? "bg-primary/20 text-primary border border-primary/50"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Over Hair
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ ...value, earLayerOrder: "under" })}
                  className={`py-1 px-2 rounded-full text-[11px] font-medium transition-colors ${
                    value.earLayerOrder === "under"
                      ? "bg-primary/20 text-primary border border-primary/50"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Under Hair
                </button>
              </div>
            </div>
          )}

          {!starterMode && characterEquipment && (
            <div className="rounded-md border border-border px-2.5 py-2 bg-muted/30 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="pr-2">
                  <div className="text-xs font-medium flex items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 text-primary" />
                    Auto-sync Equipped Gear
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Update armor, weapon &amp; shield from sheet
                  </div>
                </div>
                <Switch
                  checked={value.autoSyncEquipment !== false}
                  onCheckedChange={(checked) => {
                    const next = { ...value, autoSyncEquipment: checked };
                    onChange(checked ? syncPortraitWithEquipment(next, characterEquipment) : next);
                  }}
                />
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full h-7 text-[11px]"
                onClick={() => onChange(syncPortraitWithEquipment(value, characterEquipment))}
              >
                <RefreshCw className="w-3 h-3 mr-1.5" />
                Sync from Equipped Gear
              </Button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button
              size="sm"
              variant="default"
              className="text-xs h-8"
              onClick={handleRandomizeAll}
            >
              <Dices className="w-3.5 h-3.5 mr-1.5" />
              Randomize
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-xs h-8"
              onClick={handleResetToBase}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Base Look
            </Button>
          </div>

          <div className="flex items-center justify-between rounded-md border border-border px-2.5 py-2 bg-muted/30">
            <div className="pr-2">
              <div className="text-xs font-medium flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-primary" />
                Cross-Race Mix
              </div>
              <div className="text-[11px] text-muted-foreground">
                Alchemical Epigenetics — cross-bloodline traits
              </div>
            </div>
            <Switch
              checked={unlockAllRaces}
              onCheckedChange={(checked) =>
                onChange({ ...value, unlockAllRaces: checked })
              }
            />
          </div>

          <div>
            <Label className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5 block">
              Rune Aura Backdrop
            </Label>
            <div className="flex flex-wrap gap-1.5">
              {BACKDROP_OPTIONS.map((bg) => (
                <Button
                  key={bg.id}
                  size="sm"
                  variant={(value.backdropStyle || "rune") === bg.id ? "default" : "outline"}
                  className="h-6 text-[11px] px-2"
                  onClick={() => handleBackdropChange(bg.id)}
                >
                  {bg.label}
                </Button>
              ))}
            </div>
          </div>

          <Button
            size="sm"
            variant="secondary"
            className="w-full h-8 text-xs"
            onClick={handleDownloadPng}
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export Portrait PNG
          </Button>
        </Card>

        {/* Right Modular Slot & Pigment Studio */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted/40 p-1 justify-start">
            {tabsList.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="text-xs py-1.5 px-2.5">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* PRESETS TAB */}
          <TabsContent value="presets" className="mt-3 space-y-4">
            {starterMode && (
              <div className="flex items-start gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-muted-foreground">
                <Lock className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-foreground">Starter Kit Gating:</strong>{" "}
                  {selectedKit
                    ? `Only attire and weapons from ${selectedKit.name} can be equipped during creation. Cloaks, headgear, and additional gear unlock in play via the Character Sheet & Riften Face Sculptor.`
                    : "Choose a Starting Kit in Step 4 to equip its attire and weapons. Endgame gear & headgear unlock post-creation via the Riften Face Sculptor."}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-cinzel font-semibold text-primary">
                {starterMode ? "Starter Look Loadouts" : "Archetype Loadouts"} ({activeChar.displayName})
              </h4>
              <Badge variant="outline" className="text-xs">
                {sameRaceVariants.length + 1} Loadouts
              </Badge>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Card
                onClick={handleResetToBase}
                className={`p-3 cursor-pointer transition-all hover:border-primary ${
                  value.presetVariantId === "base" ? "ring-2 ring-primary bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{activeChar.raceName} Classic</span>
                  <Badge variant="secondary" className="text-[10px]">Base</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Iconic starter gear &amp; clean heritage features.
                </p>
              </Card>

              {sameRaceVariants.map((variant) => (
                <Card
                  key={variant.id}
                  onClick={() => handleApplyVariant(variant.id)}
                  className={`p-3 cursor-pointer transition-all hover:border-primary ${
                    value.presetVariantId === variant.id ? "ring-2 ring-primary bg-primary/5" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm truncate">{variant.label}</span>
                    <Badge
                      variant={variant.isExpansionPack ? "default" : "secondary"}
                      className="text-[10px] flex-shrink-0"
                    >
                      {variant.isExpansionPack ? "Pack" : variant.archetype}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Object.keys(variant.layers).length} modular parts ready to remix
                  </p>
                </Card>
              ))}
            </div>

            {allowSkeletonSwitch && (
              <div className="pt-2 border-t border-border">
                <Label className="text-xs text-muted-foreground mb-2 block">
                  Gender Toggle for Current Heritage
                </Label>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={activeChar.gender === "female" ? "default" : "outline"}
                    onClick={() => handleGenderSwitch("female")}
                  >
                    Female
                  </Button>
                  <Button
                    size="sm"
                    variant={activeChar.gender === "male" ? "default" : "outline"}
                    onClick={() => handleGenderSwitch("male")}
                  >
                    Male
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          {/* LAYER SLOT TABS */}
          {["Hair", "Eyes & Brows", "Markings", "Accessories", "Wardrobe", "Face & Body"].map(
            (category) => (
              <TabsContent key={category} value={category} className="mt-3">
                <ScrollArea className="h-[460px] pr-3">
                  <div className="space-y-5">
                    {category === "Hair" && (
                      <Card className="p-3 bg-primary/5 border-primary/30 space-y-2.5">
                        {activeChar.raceId !== "argonian" && activeChar.raceId !== "khajiit" && (
                          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/50">
                            <div className="pr-2">
                              <div className="text-xs font-semibold text-primary">
                                Sync Brows &amp; Beard to Hair
                              </div>
                              <div className="text-[11px] text-muted-foreground">
                                Automatically matches eyebrows and beard to your selected hairstyle &amp; tint.
                              </div>
                            </div>
                            <Switch
                              aria-label="Sync Brows & Beard to Hair"
                              checked={activePaletteOpts.syncBrowsAndBeardToHair ?? true}
                              onCheckedChange={(checked) =>
                                updatePaletteOptions({ syncBrowsAndBeardToHair: checked })
                              }
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <div className="pr-2">
                            <div className="text-xs font-semibold text-primary flex items-center gap-1.5">
                              <Wand2 className="w-3.5 h-3.5" />
                              Match Frills / Hair to Skin
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {activeChar.raceId === "argonian" || activeChar.raceId === "khajiit"
                                ? "Auto-remaps frills, fins & mane webbing to live skin/scales while keeping horns natural."
                                : "Remaps hair & brow tone to live skin complexion while preserving warm trims."}
                            </div>
                          </div>
                          <Switch
                            aria-label="Match Frills / Hair to Skin"
                            checked={Boolean(activePaletteOpts.matchHairToSkin)}
                            onCheckedChange={(checked) =>
                              updatePaletteOptions({
                                matchHairToSkin: checked,
                                seamBlend: checked
                                  ? Math.max(activePaletteOpts.seamBlend ?? 0, activeChar.raceId === "argonian" ? 30 : 40)
                                  : activePaletteOpts.seamBlend,
                              })
                            }
                          />
                        </div>
                        <CommittedSlider
                          label="Root Seam Blend (grows into skin)"
                          ariaLabel="Root Seam Blend"
                          min={0}
                          max={100}
                          step={5}
                          unit="%"
                          value={activePaletteOpts.seamBlend ?? 0}
                          onCommit={(v) => updatePaletteOptions({ seamBlend: v })}
                        />
                      </Card>
                    )}
                    {slotsForCategory(category).map(([slotKey, meta]) => {
                      let isLockedStarterSlot = false;
                      let lockNotice = "";
                      let options: SlotOption[] = [];

                      if (
                        starterMode &&
                        (slotKey === "14_cloak_mantle.png" || slotKey === "16_headgear_horns.png")
                      ) {
                        isLockedStarterSlot = true;
                        lockNotice =
                          "Locked during starter creation — earn cloaks & headgear in play or customize later in the Riften Face Sculptor.";
                      } else if (starterMode && selectedKit && slotKey === "13_armor_torso.png") {
                        const seen = new Set<string>();
                        for (const eq of selectedKit.equipment) {
                          if (eq.type !== "armor") continue;
                          const url = resolveCanonicalArmorUrl(eq.name, activeChar.gender);
                          if (url && !seen.has(url)) {
                            seen.add(url);
                            options.push({
                              url,
                              label: eq.name,
                              sourceCharacterId: activeChar.id,
                              sourceDisplayName: activeChar.displayName,
                              sourceAnchor: activeChar.anchor,
                              isSameCharacter: true,
                              isSameCompatGroup: true,
                            });
                          }
                        }
                      } else if (starterMode && selectedKit && slotKey === "01b_weapon_back.png") {
                        const seen = new Set<string>();
                        for (const eq of selectedKit.equipment) {
                          if (eq.type !== "weapon") continue;
                          const res = resolveCanonicalWeapon(eq.name);
                          if (res && !seen.has(`${res.url}|${eq.name}`)) {
                            seen.add(`${res.url}|${eq.name}`);
                            options.push({
                              url: res.url,
                              label: eq.name,
                              sourceCharacterId: activeChar.id,
                              sourceDisplayName: activeChar.displayName,
                              sourceAnchor: activeChar.anchor,
                              isSameCharacter: true,
                              isSameCompatGroup: true,
                            });
                          }
                        }
                      } else if (starterMode && selectedKit && slotKey === "01c_shield_back.png") {
                        const seen = new Set<string>();
                        for (const eq of selectedKit.equipment) {
                          if (eq.type !== "shield") continue;
                          const url = resolveCanonicalShieldUrl(eq.name);
                          if (url && !seen.has(url)) {
                            seen.add(url);
                            options.push({
                              url,
                              label: eq.name,
                              sourceCharacterId: activeChar.id,
                              sourceDisplayName: activeChar.displayName,
                              sourceAnchor: activeChar.anchor,
                              isSameCharacter: true,
                              isSameCompatGroup: true,
                            });
                          }
                        }
                        if (options.length === 0) {
                          isLockedStarterSlot = true;
                          lockNotice = `${selectedKit.name} does not start with a shield — equip shields after creation.`;
                        }
                      } else {
                        options = collectSlotOptions(
                          catalog,
                          activeChar,
                          slotKey,
                          unlockAllRaces,
                          starterMode
                        );
                      }

                      const currentUrl = value.slots?.[slotKey] ?? null;
                      const currentOffset = value.slotOffsets?.[slotKey] || { dx: 0, dy: 0 };
                      const searchQuery = (slotSearch[slotKey] || "").trim().toLowerCase();
                      const filteredOptions = searchQuery
                        ? options.filter((opt) => opt.label.toLowerCase().includes(searchQuery))
                        : options;
                      const unifiedCardTitle =
                        slotKey === "15_hair_front.png"
                          ? activeChar.raceId === "argonian"
                            ? "Horns & Crest"
                            : activeChar.raceId === "khajiit"
                            ? "Mane & Hairstyle"
                            : "Hairstyle"
                          : meta.label;

                      return (
                        <Card key={slotKey} className="p-3 bg-card/60 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-cinzel font-semibold text-sm text-primary">
                                  {unifiedCardTitle}
                                </span>
                                {(isLockedStarterSlot || options.length > 0) && (
                                  <Badge variant="outline" className="text-[10px]">
                                    {isLockedStarterSlot
                                      ? "Kit Locked"
                                      : `${options.length} ${options.length === 1 ? "option" : "options"}`}
                                  </Badge>
                                )}
                              </div>
                              {slotKey === "15_hair_front.png" && (
                                <p className="text-[11px] text-muted-foreground">
                                  Front &amp; back locks stay automatically paired.
                                </p>
                              )}
                            </div>
                            {!isLockedStarterSlot && (
                              <div className="flex items-center gap-1">
                                {currentUrl && (
                                  <div className="flex items-center gap-0.5 mr-2 bg-muted/40 rounded px-1 py-0.5">
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-5 w-5 p-0"
                                      title="Nudge Left"
                                      onClick={() => handleNudgeSlot(slotKey, -2, 0)}
                                    >
                                      <ArrowLeft className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-5 w-5 p-0"
                                      title="Nudge Up"
                                      onClick={() => handleNudgeSlot(slotKey, 0, -2)}
                                    >
                                      <ArrowUp className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-5 w-5 p-0"
                                      title="Nudge Down"
                                      onClick={() => handleNudgeSlot(slotKey, 0, 2)}
                                    >
                                      <ArrowDown className="w-3 h-3" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-5 w-5 p-0"
                                      title="Nudge Right"
                                      onClick={() => handleNudgeSlot(slotKey, 2, 0)}
                                    >
                                      <ArrowRight className="w-3 h-3" />
                                    </Button>
                                    {(currentOffset.dx !== 0 || currentOffset.dy !== 0) && (
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-5 px-1 text-[10px]"
                                        onClick={() => handleNudgeSlot(slotKey, 0, 0, true)}
                                      >
                                        {currentOffset.dx},{currentOffset.dy}
                                      </Button>
                                    )}
                                  </div>
                                )}

                                {meta.canHide && options.length > 0 && (
                                  <Button
                                    size="sm"
                                    variant={currentUrl === null ? "default" : "outline"}
                                    className="h-6 text-[11px] px-2"
                                    onClick={() => handleSlotSelect(slotKey, null)}
                                  >
                                    <EyeOff className="w-3 h-3 mr-1" />
                                    None
                                  </Button>
                                )}
                              </div>
                            )}
                          </div>

                          {isLockedStarterSlot ? (
                            <div className="flex items-center gap-2 rounded-md border border-border/60 bg-muted/20 px-3 py-2 text-xs text-muted-foreground">
                              <Lock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                              <span>{lockNotice}</span>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {options.length > 8 && (
                                <div className="flex items-center gap-1.5">
                                  <Input
                                    value={slotSearch[slotKey] || ""}
                                    onChange={(e) =>
                                      setSlotSearch((prev) => ({
                                        ...prev,
                                        [slotKey]: e.target.value,
                                      }))
                                    }
                                    placeholder={`Filter ${options.length} ${unifiedCardTitle.toLowerCase()}...`}
                                    className="h-7 text-xs bg-background/60"
                                  />
                                  {searchQuery && (
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="ghost"
                                      className="h-7 px-2 text-[11px]"
                                      onClick={() =>
                                        setSlotSearch((prev) => ({ ...prev, [slotKey]: "" }))
                                      }
                                    >
                                      Clear
                                    </Button>
                                  )}
                                </div>
                              )}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {filteredOptions.map((opt) => {
                                const resolvedWpn =
                                  slotKey === "01b_weapon_back.png"
                                    ? resolveCanonicalWeapon(opt.label)
                                    : null;
                                const isSelected =
                                  currentUrl === opt.url &&
                                  (!resolvedWpn ||
                                    !value.weaponTint ||
                                    resolvedWpn.tint.hueRotate === value.weaponTint.hueRotate);
                                return (
                                  <button
                                    key={`${opt.url}|${opt.label}`}
                                    type="button"
                                    onClick={() => handleSlotSelect(slotKey, opt.url, opt.label)}
                                    className={`text-left px-2.5 py-2 rounded-md border text-xs transition-all flex items-center justify-between gap-2 ${
                                      isSelected
                                        ? "border-primary bg-primary/15 text-foreground font-medium"
                                        : "border-border/70 bg-muted/20 hover:bg-muted/50 text-muted-foreground"
                                    }`}
                                  >
                                    <span className="truncate">{opt.label}</span>
                                    <Badge
                                      variant="outline"
                                      className="text-[10px] px-1.5 py-0 flex-shrink-0"
                                    >
                                      {opt.isSameCharacter
                                        ? opt.isExpansionPack
                                          ? "Pack"
                                          : starterMode &&
                                              (slotKey === "13_armor_torso.png" ||
                                                slotKey === "01b_weapon_back.png")
                                            ? "Kit"
                                            : "Race"
                                        : opt.sourceDisplayName.split(" ")[0]}
                                    </Badge>
                                  </button>
                                );
                              })}
                                {filteredOptions.length === 0 && (
                                  <p className="col-span-full text-xs text-muted-foreground py-2 text-center">
                                    {options.length === 0
                                      ? "Not available for this race."
                                      : `No styles matching \u201c${slotSearch[slotKey]}\u201d`}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                </ScrollArea>
              </TabsContent>
            )
          )}

          {/* PHYSIQUE & VIBE TAB */}
          <TabsContent value="physique" className="mt-3">
            <ScrollArea className="h-[460px] pr-3">
              <div className="space-y-4">
                <Card className="p-3 border-border space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                    Body Type / Physique
                  </Label>
                  <p className="text-[11px] text-muted-foreground">
                    Scales your character&apos;s live torso width, shoulder mass, neck thickness, and jawline directly on the portrait canvas.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(BODY_TYPE_DESCRIPTIONS) as PortraitBodyType[]).map((key) => (
                      <Button
                        key={key}
                        size="sm"
                        variant={renderOptions.bodyType === key ? "default" : "outline"}
                        className="h-7 text-xs px-2.5"
                        onClick={() => updateRenderOptions({ bodyType: key })}
                      >
                        {BODY_TYPE_DESCRIPTIONS[key].label}
                      </Button>
                    ))}
                  </div>
                  {legacyAiRender && (
                    <Input
                      value={renderOptions.customBodyNote || ""}
                      onChange={(e) => updateRenderOptions({ customBodyNote: e.target.value })}
                      placeholder="Optional physique details (e.g., towering, stout, narrow shoulders)..."
                      className="h-8 text-xs"
                    />
                  )}
                </Card>

                {legacyAiRender && (
                  <>
                    <Card className="p-3 border-border space-y-2">
                      <Label className="text-xs font-semibold uppercase tracking-wider text-primary block">
                        Facial Expression &amp; Demeanor
                      </Label>
                      <div className="flex flex-wrap gap-1.5">
                        {(Object.keys(EXPRESSION_DESCRIPTIONS) as PortraitRenderExpression[]).map((key) => (
                          <Button
                            key={key}
                            size="sm"
                            variant={renderOptions.expression === key ? "default" : "outline"}
                            className="h-7 text-xs px-2.5"
                            onClick={() => updateRenderOptions({ expression: key })}
                          >
                            {EXPRESSION_DESCRIPTIONS[key].label}
                          </Button>
                        ))}
                      </div>
                      <Input
                        value={renderOptions.customExpressionNote || ""}
                        onChange={(e) => updateRenderOptions({ customExpressionNote: e.target.value })}
                        placeholder="Optional expression detail (e.g., clenched jaw, sly grin, fierce focus)..."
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
                            className="h-7 text-xs px-2.5"
                            onClick={() => updateRenderOptions({ age: key })}
                          >
                            {AGE_DESCRIPTIONS[key].label}
                          </Button>
                        ))}
                      </div>
                      <Input
                        value={renderOptions.customAgeNote || ""}
                        onChange={(e) => updateRenderOptions({ customAgeNote: e.target.value })}
                        placeholder="Optional weathering details (e.g., frostbite scars, ash-worn skin)..."
                        className="h-8 text-xs"
                      />
                    </Card>
                  </>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* COLOR STUDIO TAB */}
          <TabsContent value="colors" className="mt-3">
            <ScrollArea className="h-[460px] pr-3">
              <div className="space-y-4">
                {/* Palette Harmonizer & Smoothing Card */}
                <Card className="p-3 bg-primary/5 border-primary/30 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-cinzel font-semibold text-sm text-primary flex items-center gap-1.5">
                        <Wand2 className="w-4 h-4" />
                        Skin-Match &amp; Palette Smoothing
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        Harmonize frills, crests, manes &amp; mismatched gear seams into one cohesive artwork palette.
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 text-xs px-2"
                      onClick={clearPaletteOverride}
                    >
                      Reset Defaults
                    </Button>
                  </div>

                  {activeChar.raceId !== "argonian" && activeChar.raceId !== "khajiit" && (
                    <div className="flex items-center justify-between rounded-md border border-border/70 px-2.5 py-2 bg-background/40">
                      <div className="pr-2">
                        <div className="text-xs font-medium">Sync Brows &amp; Beard to Hair</div>
                        <div className="text-[11px] text-muted-foreground">
                          Keeps eyebrows and beard color automatically synced to active hair pigment
                        </div>
                      </div>
                      <Switch
                        aria-label="Color Studio Sync Brows & Beard to Hair"
                        checked={activePaletteOpts.syncBrowsAndBeardToHair ?? true}
                        onCheckedChange={(checked) =>
                          updatePaletteOptions({ syncBrowsAndBeardToHair: checked })
                        }
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between rounded-md border border-border/70 px-2.5 py-2 bg-background/40">
                    <div className="pr-2">
                      <div className="text-xs font-medium">Match Frills / Mane to Skin</div>
                      <div className="text-[11px] text-muted-foreground">
                        Matches dorsal fins, gill frills, or fur to live face color (horns/beads untouched)
                      </div>
                    </div>
                    <Switch
                      aria-label="Color Studio Match Frills to Skin"
                      checked={Boolean(activePaletteOpts.matchHairToSkin)}
                      onCheckedChange={(checked) =>
                        updatePaletteOptions({
                          matchHairToSkin: checked,
                          seamBlend: checked
                            ? Math.max(activePaletteOpts.seamBlend ?? 0, activeChar.raceId === "argonian" ? 30 : 40)
                            : activePaletteOpts.seamBlend,
                        })
                      }
                    />
                  </div>

                  {activePaletteOpts.matchHairToSkin && (
                    <div className="space-y-1.5 rounded-md border border-border/60 p-2 bg-background/30">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-muted-foreground">
                          Horn / Bone / Trim Accent
                        </span>
                        <div className="flex items-center gap-1.5">
                          <DebouncedColorInput
                            ariaLabel="Horn Accent Color Picker"
                            value={activePaletteOpts.hairAccentHex || "#b88d58"}
                            onCommit={(hex) => updatePaletteOptions({ hairAccentHex: hex })}
                            className="h-6 w-8 rounded border border-border bg-transparent cursor-pointer p-0"
                          />
                          {activePaletteOpts.hairAccentHex && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 text-[10px] px-1.5"
                              onClick={() => updatePaletteOptions({ hairAccentHex: undefined })}
                            >
                              Natural
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {HORN_ACCENT_PRESETS.map((preset) => {
                          const isSelected =
                            (preset.hex || undefined) === (activePaletteOpts.hairAccentHex || undefined);
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => updatePaletteOptions({ hairAccentHex: preset.hex })}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] transition-colors ${
                                isSelected
                                  ? "border-primary bg-primary/15 text-foreground font-medium"
                                  : "border-border bg-muted/30 hover:border-primary text-muted-foreground"
                              }`}
                            >
                              {preset.hex && (
                                <span
                                  className="w-2.5 h-2.5 rounded-full border border-white/30"
                                  style={{ backgroundColor: preset.hex }}
                                />
                              )}
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <CommittedSlider
                      label="Root Seam Blending"
                      ariaLabel="Root Seam Blending"
                      min={0}
                      max={100}
                      step={5}
                      unit="%"
                      value={activePaletteOpts.seamBlend ?? 0}
                      onCommit={(v) => updatePaletteOptions({ seamBlend: v })}
                    />
                    <CommittedSlider
                      label="Palette Smoothing"
                      ariaLabel="Palette Smoothing"
                      min={0}
                      max={100}
                      step={5}
                      unit="%"
                      value={activePaletteOpts.paletteSmoothing ?? 0}
                      onCommit={(v) => updatePaletteOptions({ paletteSmoothing: v })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        Ambient Light Harmonizer
                      </span>
                      <DebouncedColorInput
                        ariaLabel="Ambient Harmonize Color Picker"
                        value={activePaletteOpts.harmonizeHex || "#3b5d82"}
                        onCommit={(hex) => updatePaletteOptions({ harmonizeHex: hex })}
                        className="h-5 w-7 rounded border border-border bg-transparent cursor-pointer p-0"
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {HARMONIZE_TEMP_PRESETS.map((preset) => {
                        const isSelected =
                          (preset.hex || undefined) === (activePaletteOpts.harmonizeHex || undefined);
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => updatePaletteOptions({ harmonizeHex: preset.hex })}
                            className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] transition-colors ${
                              isSelected
                                ? "border-primary bg-primary/15 text-foreground font-medium"
                                : "border-border bg-muted/30 hover:border-primary text-muted-foreground"
                            }`}
                          >
                            {preset.hex && (
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-white/30"
                                style={{ backgroundColor: preset.hex }}
                              />
                            )}
                            {preset.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </Card>

                {/* Whole-Character Color Palettes */}
                <Card className="p-3 bg-card/60 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h4 className="font-cinzel font-semibold text-sm text-primary">
                        Whole-Character Color Palettes
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        1-click Tamrielic palettes across skin, frills/hair, armor, cloaks &amp; lighting.
                      </p>
                    </div>
                    {activePaletteOpts.presetId && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 text-xs px-2"
                        onClick={clearPaletteOverride}
                      >
                        Clear Palette
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {CHARACTER_PALETTES.map((palette) => {
                      const isActive = activePaletteOpts.presetId === palette.id;
                      return (
                        <button
                          key={palette.id}
                          type="button"
                          onClick={() => applyCharacterPalette(palette)}
                          title={palette.description}
                          className={`text-left px-2.5 py-2 rounded-md border text-xs transition-all flex items-center justify-between gap-2 ${
                            isActive
                              ? "border-primary bg-primary/15 text-foreground font-medium"
                              : "border-border/70 bg-muted/20 hover:bg-muted/50 text-muted-foreground"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate text-foreground font-medium text-xs">
                              {palette.name}
                            </div>
                            <div className="truncate text-[10px] text-muted-foreground">
                              {palette.paletteOptions.matchHairToSkin ? "Matches frills/mane to skin" : "Harmonized multi-tone"}
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 flex-shrink-0">
                            {palette.swatches.map((hex, sIdx) => (
                              <span
                                key={`${palette.id}-sw-${sIdx}`}
                                className="w-3 h-3 rounded-full border border-white/30"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </Card>

                {/* Per-Group Pigment & Direct Hex Color Pickers */}
                {TINT_GROUP_LABELS.map(({ key, label }) => {
                  const tint = value.tints?.[key] || DEFAULT_TINT;
                  const presets = TINT_PRESETS[key];
                  const customHex = activePaletteOpts.groupColors?.[key];
                  return (
                    <Card key={key} className="p-3 bg-card/60 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-cinzel font-semibold text-sm text-primary flex items-center gap-1.5">
                          <Palette className="w-4 h-4" />
                          {label}
                          {key === "hair" && activePaletteOpts.matchHairToSkin && (
                            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                              Matched to Skin
                            </Badge>
                          )}
                          {customHex && (
                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 font-mono">
                              {customHex.toUpperCase()}
                            </Badge>
                          )}
                        </h4>
                        <div className="flex items-center gap-1.5">
                          <label className="flex items-center gap-1 text-[11px] text-muted-foreground cursor-pointer">
                            <span>Color:</span>
                            <DebouncedColorInput
                              ariaLabel={`${label} Color Picker`}
                              value={customHex || presets[0]?.swatch || "#888888"}
                              onCommit={(hex) => handleGroupColorChange(key, hex)}
                              className="h-6 w-8 rounded border border-border bg-transparent cursor-pointer p-0"
                            />
                          </label>
                          {customHex && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 text-xs px-1.5"
                              onClick={() => handleGroupColorChange(key, null)}
                            >
                              Clear Hex
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 text-xs px-2"
                            onClick={() => handleResetGroupTint(key)}
                          >
                            Reset
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {presets.map((preset) => (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => {
                              if (key === "hair") {
                                const isNatural =
                                  preset.tint.hueRotate === 0 &&
                                  preset.tint.saturate === 100 &&
                                  preset.tint.brightness === 100;
                                if (isNatural) {
                                  handleResetGroupTint("hair");
                                } else {
                                  handleGroupColorChange("hair", preset.swatch);
                                }
                                return;
                              }
                              handleTintChange(key, preset.tint);
                            }}
                            className="flex items-center gap-1.5 px-2 py-1 rounded-full border border-border bg-muted/30 hover:border-primary text-[11px]"
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-white/30"
                              style={{ backgroundColor: preset.swatch }}
                            />
                            {preset.name}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <CommittedSlider
                          label="Hue"
                          min={-180}
                          max={180}
                          step={2}
                          unit="°"
                          value={tint.hueRotate}
                          onCommit={(v) => handleTintChange(key, { hueRotate: v })}
                        />
                        <CommittedSlider
                          label="Saturation"
                          min={0}
                          max={200}
                          step={5}
                          unit="%"
                          value={tint.saturate}
                          onCommit={(v) => handleTintChange(key, { saturate: v })}
                        />
                        <CommittedSlider
                          label="Brightness"
                          min={45}
                          max={155}
                          step={5}
                          unit="%"
                          value={tint.brightness}
                          onCommit={(v) => handleTintChange(key, { brightness: v })}
                        />
                      </div>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
