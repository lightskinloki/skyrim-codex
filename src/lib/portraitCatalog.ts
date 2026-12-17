import {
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
import { canonicalArmorUrl, syncPortraitWithEquipment } from "@/lib/canonicalGear";

export type TintGroup = "skin" | "hair" | "eyes" | "warpaint" | "gear" | "cloak" | "none";

export interface SlotMeta {
  label: string;
  category: string;
  tintGroup: TintGroup;
  canHide: boolean;
  anchorType: "eye" | "mouth" | "body";
}

export interface CharacterAnchor {
  eyeX: number;
  eyeY: number;
  mouthX: number;
  mouthY: number;
}

export interface CatalogVariant {
  id: string;
  label: string;
  archetype: string;
  isPreset?: boolean;
  isExpansionPack?: boolean;
  layers: Record<string, string>;
  slotLabels: Record<string, string>;
  clearSlots: string[];
}

export interface CatalogCharacter {
  id: string;
  raceId: string;
  raceName: string;
  gender: "female" | "male";
  displayName: string;
  compatibilityGroup: string;
  anchor: CharacterAnchor;
  earOverlayUrl?: string;
  baseTuckedUrl?: string;
  baseLayers: Record<string, string>;
  baseSlotLabels: Record<string, string>;
  variants: CatalogVariant[];
}

const ARGONIAN_UNDER_CREST_HEADGEAR = new Set<string>([
  "antlers.png",
  "bone_crown.png",
  "ice_crown.png",
  "laurel_wreath.png",
  "royal_diadem.png",
  "sapphire_circlet.png",
  "shaman_bones.png",
  "valkyrie_circlet.png",
  "winged_circlet.png",
]);

const KHAJIIT_FAR_WING_HEADGEAR = new Set<string>([
  "valkyrie_circlet.png",
  "winged_circlet.png",
  "antlers.png",
  "laurel_wreath.png",
]);

const POINTED_EAR_RACES = new Set<string>(["highelf", "woodelf", "darkelf", "orc"]);

const ARGONIAN_HORN_OVERLAY_FILES = new Map<string, string>([
  ["argonian_male_crest_f.png", "argonian_male_crest_horns.png"],
  ["argonian_male_ram_f.png", "argonian_male_ram_horns.png"],
  ["argonian_male_fins_f.png", "argonian_male_fins_horns.png"],
  ["argonian_male_feathers_f.png", "argonian_male_feathers_horns.png"],
  ["argonian_male_antler_f.png", "argonian_male_antler_horns.png"],
  ["argonian_female_crest_f.png", "argonian_female_crest_horns.png"],
  ["argonian_female_fins_f.png", "argonian_female_fins_horns.png"],
  ["argonian_female_feathers_f.png", "argonian_female_feathers_horns.png"],
  ["argonian_female_horns_f.png", "argonian_female_horns_horns.png"],
  ["argonian_female_beads_f.png", "argonian_female_beads_horns.png"],
]);

export const RACE_ADAPTED_EXTRA_ASSETS: string[] = [
  "/character-layers/shared_parts/headgear/horned_helm_beast.png",
  "/character-layers/shared_parts/headgear/horned_helm_beast_far.png",
  "/character-layers/shared_parts/headgear/dawnguard_helm_argonian.png",
  "/character-layers/shared_parts/headgear/ice_crown_argonian.png",
  "/character-layers/shared_parts/headgear/bone_crown_argonian.png",
  ...Array.from(ARGONIAN_HORN_OVERLAY_FILES.values()).map(
    (name) => `/character-layers/shared_parts/beast/${name}`
  ),
];

function headgearBasename(url?: string | null): string {
  return url ? url.split("/").pop()?.toLowerCase() || "" : "";
}

export function isArgonianUnderCrestHeadgear(url?: string | null): boolean {
  return ARGONIAN_UNDER_CREST_HEADGEAR.has(headgearBasename(url));
}

export function resolveRaceHeadgearAssetUrl(url: string, raceId?: string): string {
  const base = headgearBasename(url);
  if (base === "horned_helm.png" && (raceId === "argonian" || raceId === "khajiit")) {
    return "/character-layers/shared_parts/headgear/horned_helm_beast.png";
  }
  if (raceId === "argonian") {
    if (base === "dawnguard_helm.png") {
      return "/character-layers/shared_parts/headgear/dawnguard_helm_argonian.png";
    }
    if (base === "ice_crown.png") {
      return "/character-layers/shared_parts/headgear/ice_crown_argonian.png";
    }
    if (base === "bone_crown.png") {
      return "/character-layers/shared_parts/headgear/bone_crown_argonian.png";
    }
  }
  return url;
}

export function getRaceHeadgearFarOverlayUrl(url: string, raceId?: string): string | null {
  const base = headgearBasename(url);
  if (base === "horned_helm.png" && (raceId === "argonian" || raceId === "khajiit")) {
    return "/character-layers/shared_parts/headgear/horned_helm_beast_far.png";
  }
  return null;
}

export function getArgonianHornOverlayUrl(hairFrontUrl?: string | null): string | null {
  if (!hairFrontUrl) return null;
  const base = headgearBasename(hairFrontUrl);
  const overlayFile = ARGONIAN_HORN_OVERLAY_FILES.get(base);
  if (!overlayFile) return null;
  const slashIdx = hairFrontUrl.lastIndexOf("/");
  return slashIdx >= 0 ? `${hairFrontUrl.slice(0, slashIdx + 1)}${overlayFile}` : overlayFile;
}

export function isKhajiitFarWingHeadgear(url?: string | null): boolean {
  return KHAJIIT_FAR_WING_HEADGEAR.has(headgearBasename(url));
}

export function isPointedEarRace(raceId?: string): boolean {
  return Boolean(raceId && POINTED_EAR_RACES.has(raceId));
}

export function getHeadgearClearSlots(
  catalog: PortraitCatalog | null | undefined,
  headgearUrl: string | null | undefined,
  _raceId?: string
): string[] {
  if (!catalog || !headgearUrl) return [];
  for (const ch of catalog.characters) {
    const matched = ch.variants.find(
      (v) => v.layers["16_headgear_horns.png"] === headgearUrl && (v.clearSlots?.length || 0) > 0
    );
    if (matched) {
      return matched.clearSlots;
    }
  }
  return [];
}

export function findPairedHairBackUrl(
  catalog: PortraitCatalog | null | undefined,
  hairFrontUrl: string | null | undefined
): string | null {
  if (!catalog || !hairFrontUrl) return null;
  for (const ch of catalog.characters) {
    if (
      ch.baseLayers["15_hair_front.png"] === hairFrontUrl &&
      ch.baseLayers["02_hair_back.png"] &&
      !ch.baseLayers["02_hair_back.png"].includes("empty.png")
    ) {
      return ch.baseLayers["02_hair_back.png"];
    }
    const matched = ch.variants.find(
      (v) => v.layers["15_hair_front.png"] === hairFrontUrl && v.layers["02_hair_back.png"]
    );
    if (matched) {
      return matched.layers["02_hair_back.png"];
    }
  }
  const candidate = hairFrontUrl
    .replace(/_front\.png$/i, "_back.png")
    .replace(/_f\.png$/i, "_b.png");
  if (candidate !== hairFrontUrl) {
    for (const ch of catalog.characters) {
      if (
        ch.baseLayers["02_hair_back.png"] === candidate ||
        ch.variants.some((v) => v.layers["02_hair_back.png"] === candidate)
      ) {
        return candidate;
      }
    }
  }
  return null;
}

export interface PortraitCatalog {
  version: number;
  canvas: { width: number; height: number };
  layerOrder: string[];
  slots: Record<string, SlotMeta>;
  characters: CatalogCharacter[];
}

export interface SlotOption {
  url: string;
  label: string;
  sourceCharacterId: string;
  sourceDisplayName: string;
  sourceAnchor: CharacterAnchor;
  variantLabel?: string;
  isSameCharacter: boolean;
  isSameCompatGroup: boolean;
  isExpansionPack?: boolean;
}

export interface ColorPreset {
  name: string;
  swatch: string;
  tint: PortraitTint;
}

export const DEFAULT_TINT: PortraitTint = {
  hueRotate: 0,
  saturate: 100,
  brightness: 100,
};

export function createDefaultTints(): PortraitConfig["tints"] {
  return {
    skin: { ...DEFAULT_TINT },
    hair: { ...DEFAULT_TINT },
    eyes: { ...DEFAULT_TINT },
    warpaint: { ...DEFAULT_TINT },
    gear: { ...DEFAULT_TINT },
    cloak: { ...DEFAULT_TINT },
  };
}

export const TINT_PRESETS: Record<Exclude<TintGroup, "none">, ColorPreset[]> = {
  skin: [
    { name: "Natural", swatch: "#c99672", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Nordic Zinc (Fair)", swatch: "#dfb69a", tint: { hueRotate: 4, saturate: 82, brightness: 112 } },
    { name: "Imperial Tin (Olive)", swatch: "#b98a62", tint: { hueRotate: 2, saturate: 104, brightness: 94 } },
    { name: "Bosmer Bronze", swatch: "#946848", tint: { hueRotate: -2, saturate: 96, brightness: 82 } },
    { name: "Redguard Nickel (Deep)", swatch: "#6b422d", tint: { hueRotate: -6, saturate: 95, brightness: 68 } },
    { name: "Altmer Gold", swatch: "#d79f3e", tint: { hueRotate: 12, saturate: 132, brightness: 104 } },
    { name: "Dunmer Ash (Nigredo)", swatch: "#7f8694", tint: { hueRotate: 195, saturate: 28, brightness: 86 } },
    { name: "Orsimer Verdigris", swatch: "#6b7d42", tint: { hueRotate: 64, saturate: 96, brightness: 92 } },
    { name: "Vampire Pale", swatch: "#d6d9e0", tint: { hueRotate: -10, saturate: 35, brightness: 116 } },
    { name: "Shadowscale Cinnabar", swatch: "#4e2226", tint: { hueRotate: -28, saturate: 135, brightness: 64 } },
    { name: "Khajiit Charcoal", swatch: "#363940", tint: { hueRotate: 0, saturate: 24, brightness: 54 } },
    { name: "Khajiit Ash Silver", swatch: "#b8bec8", tint: { hueRotate: 190, saturate: 20, brightness: 112 } },
    { name: "Maormer Sea-Glass", swatch: "#9eb8c4", tint: { hueRotate: 165, saturate: 52, brightness: 104 } },
    { name: "Reachman Wind-Flush", swatch: "#b87c6c", tint: { hueRotate: -8, saturate: 118, brightness: 94 } },
  ],
  hair: [
    { name: "Natural", swatch: "#5e4534", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Silver-White", swatch: "#d8dde6", tint: { hueRotate: 0, saturate: 18, brightness: 142 } },
    { name: "Raven Black", swatch: "#1f232b", tint: { hueRotate: 0, saturate: 35, brightness: 54 } },
    { name: "Flame Copper", swatch: "#b84928", tint: { hueRotate: -18, saturate: 155, brightness: 106 } },
    { name: "Ashlander Auburn", swatch: "#7c3224", tint: { hueRotate: -22, saturate: 130, brightness: 84 } },
    { name: "Nordic Flaxen", swatch: "#c8a962", tint: { hueRotate: 18, saturate: 115, brightness: 120 } },
    { name: "Venetian Crimson", swatch: "#8b2632", tint: { hueRotate: -36, saturate: 145, brightness: 92 } },
    { name: "Forest Moss", swatch: "#386848", tint: { hueRotate: 105, saturate: 110, brightness: 88 } },
    { name: "Sovngarde Honey Gold", swatch: "#d6ae52", tint: { hueRotate: 22, saturate: 135, brightness: 126 } },
    { name: "Solitude Chestnut", swatch: "#6e3b24", tint: { hueRotate: -6, saturate: 120, brightness: 86 } },
    { name: "Silvermist Elder", swatch: "#b7c0ce", tint: { hueRotate: 195, saturate: 22, brightness: 128 } },
    { name: "Markarth Slate Grey", swatch: "#6d7480", tint: { hueRotate: 195, saturate: 18, brightness: 88 } },
    { name: "Sanguine Burgundy", swatch: "#6d1a2c", tint: { hueRotate: -44, saturate: 150, brightness: 78 } },
    { name: "Hircine Russet", swatch: "#9c431f", tint: { hueRotate: -12, saturate: 145, brightness: 96 } },
    { name: "Telvanni Indigo", swatch: "#3e3b7c", tint: { hueRotate: 195, saturate: 135, brightness: 88 } },
    { name: "Valenwood Briar", swatch: "#2d543e", tint: { hueRotate: 112, saturate: 118, brightness: 80 } },
  ],
  eyes: [
    { name: "Natural", swatch: "#d49b35", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Vampire Crimson", swatch: "#dc2626", tint: { hueRotate: -35, saturate: 175, brightness: 104 } },
    { name: "Nordic Ice Blue", swatch: "#38bdf8", tint: { hueRotate: 168, saturate: 160, brightness: 114 } },
    { name: "Hist Emerald", swatch: "#22c55e", tint: { hueRotate: 88, saturate: 155, brightness: 108 } },
    { name: "Aedric Gold", swatch: "#eab308", tint: { hueRotate: 16, saturate: 165, brightness: 115 } },
    { name: "Oblivion Violet", swatch: "#a855f7", tint: { hueRotate: -85, saturate: 165, brightness: 108 } },
    { name: "Moth-Blind White", swatch: "#e2e8f0", tint: { hueRotate: 0, saturate: 10, brightness: 138 } },
    { name: "Winterhold Teal", swatch: "#2dd4bf", tint: { hueRotate: 142, saturate: 160, brightness: 112 } },
    { name: "Solstice Copper", swatch: "#d97706", tint: { hueRotate: -8, saturate: 155, brightness: 104 } },
    { name: "Nocturnal Slate", swatch: "#475569", tint: { hueRotate: 0, saturate: 28, brightness: 76 } },
  ],
  warpaint: [
    { name: "Natural", swatch: "#c87f55", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Nordic Woad", swatch: "#3b82f6", tint: { hueRotate: 185, saturate: 150, brightness: 104 } },
    { name: "Redoran Ash-Red", swatch: "#b91c1c", tint: { hueRotate: -24, saturate: 165, brightness: 92 } },
    { name: "Bone White", swatch: "#e5e7eb", tint: { hueRotate: 0, saturate: 12, brightness: 142 } },
    { name: "Hist Viriditas", swatch: "#4ade80", tint: { hueRotate: 92, saturate: 165, brightness: 116 } },
    { name: "Shadowscale Ink", swatch: "#1e293b", tint: { hueRotate: 0, saturate: 25, brightness: 54 } },
    { name: "Auriel Sun-Gold", swatch: "#eab308", tint: { hueRotate: 22, saturate: 165, brightness: 118 } },
    { name: "Malacath Ochre", swatch: "#b45309", tint: { hueRotate: 6, saturate: 145, brightness: 96 } },
    { name: "Kyne Sky-Frost", swatch: "#7dd3fc", tint: { hueRotate: 170, saturate: 140, brightness: 126 } },
    { name: "Namira Violet", swatch: "#7e22ce", tint: { hueRotate: -88, saturate: 155, brightness: 90 } },
  ],
  gear: [
    { name: "Natural", swatch: "#94a3b8", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Volcanic Ebony", swatch: "#1e293b", tint: { hueRotate: 0, saturate: 45, brightness: 60 } },
    { name: "Altmer Moonstone Gold", swatch: "#eab308", tint: { hueRotate: 18, saturate: 145, brightness: 110 } },
    { name: "Malachite Glass", swatch: "#10b981", tint: { hueRotate: 120, saturate: 145, brightness: 105 } },
    { name: "Daedric Crimson", swatch: "#991b1b", tint: { hueRotate: -32, saturate: 160, brightness: 86 } },
    { name: "Fulgur Stalhrim", swatch: "#7dd3fc", tint: { hueRotate: 172, saturate: 150, brightness: 114 } },
    { name: "Dwemer Burnished Brass", swatch: "#b4823e", tint: { hueRotate: 26, saturate: 138, brightness: 102 } },
    { name: "Bonemold Ochre", swatch: "#cbb682", tint: { hueRotate: 20, saturate: 112, brightness: 116 } },
    { name: "Nordic Carved Silver", swatch: "#cbd5e1", tint: { hueRotate: 0, saturate: 25, brightness: 122 } },
    { name: "Silver-Hand Tarnish", swatch: "#64748b", tint: { hueRotate: 200, saturate: 32, brightness: 84 } },
  ],
  cloak: [
    { name: "Natural", swatch: "#64748b", tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
    { name: "Charcoal", swatch: "#1e293b", tint: { hueRotate: 0, saturate: 30, brightness: 62 } },
    { name: "Stormcloak Blue", swatch: "#2563eb", tint: { hueRotate: 175, saturate: 145, brightness: 98 } },
    { name: "Mythic Crimson", swatch: "#9f1239", tint: { hueRotate: -35, saturate: 150, brightness: 92 } },
    { name: "Valenwood Green", swatch: "#15803d", tint: { hueRotate: 95, saturate: 135, brightness: 92 } },
    { name: "Telvanni Violet", swatch: "#6d28d9", tint: { hueRotate: -85, saturate: 145, brightness: 96 } },
    { name: "Dawnguard Umber", swatch: "#78553a", tint: { hueRotate: -6, saturate: 115, brightness: 92 } },
    { name: "Colovian Burgundy", swatch: "#7f1d1d", tint: { hueRotate: -24, saturate: 148, brightness: 84 } },
    { name: "Cyrodiilic Gold", swatch: "#ca8a04", tint: { hueRotate: 24, saturate: 145, brightness: 110 } },
    { name: "Winterhold Frost", swatch: "#cbd5e1", tint: { hueRotate: 185, saturate: 24, brightness: 128 } },
  ],
};

export const BACKDROP_OPTIONS: Array<{ id: PortraitBackdropStyle; label: string; tintFilter: string }> = [
  { id: "rune", label: "Nordic Cyan", tintFilter: "none" },
  { id: "crimson", label: "Oblivion Blood", tintFilter: "hue-rotate(155deg) saturate(145%) brightness(95%)" },
  { id: "void", label: "Soul Cairn Violet", tintFilter: "hue-rotate(92deg) saturate(135%) brightness(92%)" },
  { id: "gold", label: "Aetherium Gold", tintFilter: "hue-rotate(-140deg) saturate(140%) brightness(105%)" },
  { id: "emerald", label: "Black Marsh Hist", tintFilter: "hue-rotate(-38deg) saturate(135%) brightness(98%)" },
  { id: "aurora", label: "Sovngarde Aurora", tintFilter: "hue-rotate(-72deg) saturate(155%) brightness(110%)" },
  { id: "autumn", label: "Rift Autumn Birch", tintFilter: "hue-rotate(-158deg) saturate(130%) brightness(94%)" },
  { id: "frost", label: "Winterhold Glacier", tintFilter: "hue-rotate(12deg) saturate(135%) brightness(122%)" },
  { id: "ash", label: "Morrowind Ash-Haze", tintFilter: "hue-rotate(188deg) saturate(42%) brightness(82%)" },
  { id: "midnight", label: "Coldharbour Midnight", tintFilter: "hue-rotate(38deg) saturate(125%) brightness(62%)" },
];

export interface CharacterColorPalette {
  id: string;
  name: string;
  description: string;
  swatches: [string, string, string, string];
  paletteOptions: PortraitPaletteOptions;
  backdropStyle?: PortraitBackdropStyle;
}

export const HARMONIZE_TEMP_PRESETS: Array<{ id: string; label: string; hex?: string }> = [
  { id: "auto", label: "Auto (Skin)" },
  { id: "torch", label: "Torch Warm", hex: "#8a603a" },
  { id: "moon", label: "Moon Cool", hex: "#3b5d82" },
  { id: "marsh", label: "Marsh Moss", hex: "#325e3c" },
  { id: "ash", label: "Ash Haze", hex: "#6b6472" },
  { id: "bloodmoon", label: "Bloodmoon", hex: "#6b2638" },
];

export const HORN_ACCENT_PRESETS: Array<{ id: string; label: string; hex?: string }> = [
  { id: "natural", label: "Natural" },
  { id: "bone", label: "Bone Ivory", hex: "#d8cdb6" },
  { id: "obsidian", label: "Obsidian", hex: "#323540" },
  { id: "gold", label: "Burnished Gold", hex: "#c89a44" },
  { id: "crimson", label: "Crimson", hex: "#a6262e" },
  { id: "bark", label: "Swamp Bark", hex: "#6b4f36" },
];

export const CHARACTER_PALETTES: CharacterColorPalette[] = [
  {
    id: "black-marsh-emerald",
    name: "Black Marsh Emerald",
    description: "Deep emerald scales with skin-matched frills, warm horn bone & forest leather.",
    swatches: ["#3a944a", "#b88d58", "#5c3b2a", "#284d34"],
    backdropStyle: "emerald",
    paletteOptions: {
      presetId: "black-marsh-emerald",
      matchHairToSkin: true,
      groupColors: { skin: "#3a944a", gear: "#5c3b2a", cloak: "#284d34" },
      hairAccentHex: "#b88d58",
      seamBlend: 75,
      paletteSmoothing: 40,
      harmonizeHex: "#2e5a3b",
    },
  },
  {
    id: "hist-sapphire-teal",
    name: "Hist Sapphire-Teal",
    description: "Aquatic river-teal skin and fins with pale bone horns and deep tidewater cloaks.",
    swatches: ["#2a7c82", "#d6ccb8", "#6b543a", "#1f4752"],
    backdropStyle: "rune",
    paletteOptions: {
      presetId: "hist-sapphire-teal",
      matchHairToSkin: true,
      groupColors: { skin: "#2a7c82", gear: "#6b543a", cloak: "#1f4752" },
      hairAccentHex: "#d6ccb8",
      seamBlend: 75,
      paletteSmoothing: 45,
      harmonizeHex: "#245763",
    },
  },
  {
    id: "shadowscale-obsidian",
    name: "Shadowscale Obsidian",
    description: "Dark charcoal scales with matched crests, crimson horn ridges & midnight gear.",
    swatches: ["#3a3f4a", "#9e242b", "#2d3038", "#6e1820"],
    backdropStyle: "crimson",
    paletteOptions: {
      presetId: "shadowscale-obsidian",
      matchHairToSkin: true,
      groupColors: { skin: "#3a3f4a", warpaint: "#c42b34", gear: "#2d3038", cloak: "#6e1820" },
      hairAccentHex: "#9e242b",
      seamBlend: 70,
      paletteSmoothing: 50,
      harmonizeHex: "#2e2228",
    },
  },
  {
    id: "sovngarde-shieldborn",
    name: "Sovngarde Shield-Born",
    description: "Warm northern complexion, flaxen warrior hair, brushed steel & fur mantle.",
    swatches: ["#d8a88c", "#cfa350", "#7e8a98", "#6b472e"],
    backdropStyle: "aurora",
    paletteOptions: {
      presetId: "sovngarde-shieldborn",
      matchHairToSkin: false,
      groupColors: { skin: "#d8a88c", hair: "#cfa350", gear: "#7e8a98", cloak: "#6b472e" },
      seamBlend: 35,
      paletteSmoothing: 35,
      harmonizeHex: "#7c6a52",
    },
  },
  {
    id: "imperial-ruby-gold",
    name: "Imperial Ruby & Gold",
    description: "Cyrodiilic olive skin, gilded filigree armor & imperial crimson drapery.",
    swatches: ["#be8f6c", "#4a2c1e", "#b08444", "#8c1d28"],
    backdropStyle: "gold",
    paletteOptions: {
      presetId: "imperial-ruby-gold",
      matchHairToSkin: false,
      groupColors: { skin: "#be8f6c", hair: "#4a2c1e", gear: "#b08444", cloak: "#8c1d28" },
      seamBlend: 35,
      paletteSmoothing: 40,
      harmonizeHex: "#6e4234",
    },
  },
  {
    id: "telvanni-ash-violet",
    name: "Telvanni Ash & Violet",
    description: "Morrowind ash-grey tone, obsidian locks, crimson ash paint & mystic violet plate.",
    swatches: ["#7b8494", "#a83232", "#4a3c6e", "#3e275c"],
    backdropStyle: "ash",
    paletteOptions: {
      presetId: "telvanni-ash-violet",
      matchHairToSkin: false,
      groupColors: { skin: "#7b8494", hair: "#242732", warpaint: "#a83232", gear: "#4a3c6e", cloak: "#3e275c" },
      seamBlend: 40,
      paletteSmoothing: 50,
      harmonizeHex: "#3e3552",
    },
  },
  {
    id: "summerset-auriel-gold",
    name: "Summerset Auriel Gold",
    description: "Golden Altmer skin, pale champagne hair, burnished gold trim & royal azure.",
    swatches: ["#cfa04e", "#e2cf96", "#c9a44c", "#465a7a"],
    backdropStyle: "gold",
    paletteOptions: {
      presetId: "summerset-auriel-gold",
      matchHairToSkin: false,
      groupColors: { skin: "#cfa04e", hair: "#e2cf96", gear: "#c9a44c", cloak: "#465a7a" },
      seamBlend: 35,
      paletteSmoothing: 40,
      harmonizeHex: "#8c7444",
    },
  },
  {
    id: "valenwood-moss-bark",
    name: "Valenwood Moss & Bark",
    description: "Woodland bronze tone, forest moss hair, bark leather & ranger evergreen.",
    swatches: ["#a67958", "#3c5e3a", "#5c432c", "#2d5738"],
    backdropStyle: "autumn",
    paletteOptions: {
      presetId: "valenwood-moss-bark",
      matchHairToSkin: false,
      groupColors: { skin: "#a67958", hair: "#3c5e3a", gear: "#5c432c", cloak: "#2d5738" },
      seamBlend: 45,
      paletteSmoothing: 45,
      harmonizeHex: "#3e5238",
    },
  },
  {
    id: "elsweyr-sun-sands",
    name: "Elsweyr Sun-Sands",
    description: "Warm tawny fur & matched mane with golden jewelry tones and desert azure cloth.",
    swatches: ["#c29258", "#d6a94e", "#705338", "#2e4d73"],
    backdropStyle: "gold",
    paletteOptions: {
      presetId: "elsweyr-sun-sands",
      matchHairToSkin: true,
      groupColors: { skin: "#c29258", gear: "#705338", cloak: "#2e4d73" },
      hairAccentHex: "#d6a94e",
      seamBlend: 70,
      paletteSmoothing: 40,
      harmonizeHex: "#7a5e3c",
    },
  },
  {
    id: "volkihar-bloodmoon",
    name: "Volkihar Bloodmoon",
    description: "Vampiric moon-pale skin, midnight hair, crimson eyes & dark castle velvets.",
    swatches: ["#cfd4de", "#dc2626", "#2f323d", "#7a1426"],
    backdropStyle: "crimson",
    paletteOptions: {
      presetId: "volkihar-bloodmoon",
      matchHairToSkin: false,
      groupColors: { skin: "#cfd4de", hair: "#24222c", eyes: "#dc2626", gear: "#2f323d", cloak: "#7a1426" },
      seamBlend: 40,
      paletteSmoothing: 55,
      harmonizeHex: "#3a2434",
    },
  },
  {
    id: "winterhold-frost-mage",
    name: "Winterhold Frost-Mage",
    description: "Glacial fair tone, silver hair, frost-cyan runes & cobalt Stalhrim trim.",
    swatches: ["#d2b6a8", "#38bdf8", "#3d6b94", "#27476e"],
    backdropStyle: "frost",
    paletteOptions: {
      presetId: "winterhold-frost-mage",
      matchHairToSkin: false,
      groupColors: { skin: "#d2b6a8", hair: "#cfd8e6", eyes: "#38bdf8", warpaint: "#38bdf8", gear: "#3d6b94", cloak: "#27476e" },
      seamBlend: 35,
      paletteSmoothing: 45,
      harmonizeHex: "#3b5f82",
    },
  },
  {
    id: "hammerfell-dune-bronze",
    name: "Hammerfell Dune-Bronze",
    description: "Deep Redguard bronze skin, dark braids, brass filigree & sun-bleached silk.",
    swatches: ["#6e4630", "#2b1d17", "#9c743c", "#c4ad7e"],
    backdropStyle: "autumn",
    paletteOptions: {
      presetId: "hammerfell-dune-bronze",
      matchHairToSkin: false,
      groupColors: { skin: "#6e4630", hair: "#2b1d17", gear: "#9c743c", cloak: "#c4ad7e" },
      seamBlend: 40,
      paletteSmoothing: 40,
      harmonizeHex: "#6e5438",
    },
  },
];

export function getDefaultPaletteOptionsForRace(raceOrCharId?: string): PortraitPaletteOptions {
  const slug = (raceOrCharId || "").replace(/_(female|male)$/, "").replace(/-/g, "").toLowerCase();
  if (slug === "argonian") {
    return {
      matchHairToSkin: false,
      syncBrowsAndBeardToHair: false,
      seamBlend: 25,
      paletteSmoothing: 20,
    };
  }
  if (slug === "khajiit") {
    return {
      matchHairToSkin: false,
      syncBrowsAndBeardToHair: false,
      seamBlend: 35,
      paletteSmoothing: 20,
    };
  }
  return {
    matchHairToSkin: false,
    syncBrowsAndBeardToHair: true,
    seamBlend: 30,
    paletteSmoothing: 20,
  };
}

const RACE_SLUG_MAP: Record<string, string> = {
  nord: "nord",
  breton: "breton",
  imperial: "imperial",
  redguard: "redguard",
  "high-elf": "highelf",
  "wood-elf": "woodelf",
  "dark-elf": "darkelf",
  orc: "orc",
  khajiit: "khajiit",
  argonian: "argonian",
};

let catalogPromise: Promise<PortraitCatalog> | null = null;
let cachedCatalog: PortraitCatalog | null = null;

export function getCachedPortraitCatalog(): PortraitCatalog | null {
  return cachedCatalog;
}

export async function loadPortraitCatalog(): Promise<PortraitCatalog> {
  if (cachedCatalog) return cachedCatalog;
  if (!catalogPromise) {
    catalogPromise = fetch("/character-layers/catalog.json")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load portrait catalog: ${res.status}`);
        return res.json();
      })
      .then((data: PortraitCatalog) => {
        cachedCatalog = data;
        return data;
      });
  }
  return catalogPromise;
}

export function raceToCharacterId(raceId: string, gender: "female" | "male" = "female"): string {
  const slug = RACE_SLUG_MAP[raceId] || "nord";
  return `${slug}_${gender}`;
}

const POINTED_OR_ANIMAL_EAR_RACES = new Set(["highelf", "woodelf", "darkelf", "orc", "khajiit"]);

/** Default ear stacking: pointed/animal ears sit in front of curtain hair, while round human ears tuck neatly beneath it. */
export function getDefaultEarOrderForRace(raceId?: string): "over" | "under" {
  return raceId && POINTED_OR_ANIMAL_EAR_RACES.has(raceId) ? "over" : "under";
}

export function buildDefaultPortraitConfig(
  charEntry: CatalogCharacter,
  variantId?: string
): PortraitConfig {
  const chosenVariant =
    variantId && variantId !== "base"
      ? charEntry.variants.find((v) => v.id === variantId)
      : undefined;

  const slots: Record<string, string | null> = {};
  for (const [k, url] of Object.entries(charEntry.baseLayers)) {
    if (k === "01_background.png" || k === "17_frame.png") continue;
    slots[k] = url;
  }

  if (chosenVariant) {
    for (const clearKey of chosenVariant.clearSlots || []) {
      slots[clearKey] = null;
    }
    for (const [k, url] of Object.entries(chosenVariant.layers)) {
      slots[k] = url;
    }
  }

  return {
    baseCharacterId: charEntry.id,
    presetVariantId: chosenVariant?.id || "base",
    slots,
    slotOffsets: {},
    tints: createDefaultTints(),
    unlockAllRaces: false,
    backdropStyle: "rune",
    earLayerOrder: getDefaultEarOrderForRace(charEntry.raceId),
    paletteOptions: getDefaultPaletteOptionsForRace(charEntry.id),
  };
}

export function buildUrlAnchorMap(
  catalog: PortraitCatalog
): Record<string, { char: CatalogCharacter; labels: Record<string, string> }> {
  const map: Record<string, { char: CatalogCharacter; labels: Record<string, string> }> = {};
  const register = (url: string | undefined, slotKey: string, label: string | undefined, char: CatalogCharacter) => {
    if (!url || url.includes("/shared/")) return;
    if (!map[url]) map[url] = { char, labels: {} };
    if (label) map[url].labels[slotKey] = label;
  };
  for (const ch of catalog.characters) {
    for (const [k, url] of Object.entries(ch.baseLayers)) {
      register(url, k, ch.baseSlotLabels?.[k], ch);
    }
    for (const v of ch.variants) {
      for (const [k, url] of Object.entries(v.layers)) {
        register(url, k, v.slotLabels?.[k], ch);
      }
    }
  }
  return map;
}

const BAKED_PIGMENT_WORDS_RE =
  /\b(espresso|auburn|chestnut|brunette|blonde|blond|ginger|rose-copper|copper-auburn|copper|raven|jet-black|midnight-black|midnight|ash-brown|ash-black|ash-blond|ash-blonde|ash-grey|ash-gray|salt-and-pepper|iron-grey|iron-gray|platinum|pearlescent|pearl-white|obsidian|ebony|sandy-brown|dark-brown|dark brown|light-brown|light brown|dark-auburn|black-brown|brown|black(?!\s+marsh)|dark(?!\s+(?:brotherhood|steel|iron))|crimson-copper|crimson-amber|crimson-red|crimson|bloodmoon|blood-crimson|blood-red|scarlet|ruby|garnet|burgundy|maroon|amber-gold|amber-orange|amber-brown|amber|solar-gold|molten gold|molten amber|fiery-amber|fiery|volcanic ember|golden-hazel|golden-white|golden-amber|golden-brown|golden-blonde|emerald-gold|emerald-cyan|emerald|eldritch green|fel emerald|forest-green|moss-green|sage-green|jade-green|jade|pale-green|olive-brown|olive|green|turquoise|teal-violet|teal|cerulean|cobalt|azure|sapphire|pale-cyan|arcane cyan|neon-cyan|bioluminescent cyan|cyan|ice-blue|steel-blue|grey-blue|gray-blue|pale-blue|pale-ice|dark blue|blue|indigo-purple|indigo|bioluminescent violet|nocturnal violet|royal violet|violet|amethyst|magenta|purple|pale-ochre|ochre|pale-jade|hazel-brown|hazel|(?<!-)grey|(?<!-)gray|white|tan|gold(?!(?:\s+|-)+(?:wire|cuff|cuffs|ring|rings|ringed|pin|pins|clasp|clasps|chain|chains|brooch|medallion|buckle|laurel|trim|trimmed|filigree|sunburst|eagle|coin|eye|drop|teardrop|bead|beads|beaded))|golden(?!(?:\s+|-)+(?:wire|cuff|cuffs|ring|rings|ringed|pin|pins|clasp|clasps|chain|chains|brooch|medallion|buckle|laurel|trim|trimmed|filigree|sunburst|eagle|coin|eye|drop|teardrop|bead|beads|beaded))|silver(?!(?:\s+|-)+(?:wire|cuff|cuffs|ring|rings|ringed|pin|pins|hairpin|clasp|clasps|chain|chains|brooch|medallion|buckle|hoop|hoops|stud|studs|beads|beaded|septum|brow|nose|filigree|drop|pendant)))\b/gi;

const COLOR_FLEXIBLE_SLOTS = new Set<string>([
  "02_hair_back.png",
  "08_eyes.png",
  "09_eyebrows.png",
  "11_facial_hair.png",
  "15_hair_front.png",
]);

export function cleanSlotDisplayLabel(
  slotKey: string,
  rawLabel: string,
  sourceChar?: CatalogCharacter
): string {
  const noNotes = rawLabel
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (slotKey === "12_earring_ears.png" && sourceChar) {
    const lower = noNotes.toLowerCase();
    const hasAnatomy = /\b(ear|ears|elven|bosmer|altmer|dunmer|orsimer|cat|lynx|human|half-elven)\b/.test(lower) &&
      (/\b(pointed|elven|bosmer|altmer|dunmer|orsimer|cat|lynx|human|half-elven)\b/.test(lower));
    if (!hasAnatomy && !/\bempty\b/i.test(lower)) {
      const race = sourceChar.raceId;
      const prefix =
        race === "high-elf" || race === "wood-elf" || race === "dark-elf"
          ? "Pointed Elven Ear — "
          : race === "breton"
          ? "Half-Elven Ear — "
          : race === "orc"
          ? "Pointed Orsimer Ear — "
          : race === "khajiit"
          ? "Lynx Cat Ear — "
          : "Human Ear — ";
      return `${prefix}${noNotes}`;
    }
  }

  if (!COLOR_FLEXIBLE_SLOTS.has(slotKey)) {
    return noNotes;
  }

  const stripped = noNotes
    .replace(BAKED_PIGMENT_WORDS_RE, "")
    .replace(/\s*&\s*(?=&|\s|$)/g, " ")
    .replace(/\s+[-–—]\s+/g, " ")
    .replace(/\s*\/\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,&\-–—/]+|[\s,&\-–—/]+$/g, "")
    .trim();

  return stripped || noNotes;
}

export function getEffectiveTintGroup(
  slotKey: string,
  rawLabel: string | undefined,
  defaultGroup: TintGroup
): TintGroup {
  if (!rawLabel || defaultGroup === "none") return defaultGroup;
  const lower = rawLabel.toLowerCase();

  // Never tint pure scars, freckles, piercings, or eyepatches with warpaint dyes
  if (slotKey === "10_face_markings.png" || slotKey === "04_body_markings.png") {
    const hasPaintOrTattoo =
      /\b(paint|warpaint|war-paint|tattoo|tattoos|woad|rune|runes|sigil|sigils|henna|hist|stripe|streak|streaks|lace|circuit|markings|ash|tear|chevron)\b/.test(
        lower
      );
    if (!hasPaintOrTattoo) return "none";
  }

  // Never tint biological antlers, horns, dorsal spines, skull horns, or leather hats with metal armor tints
  if (slotKey === "16_headgear_horns.png") {
    const isOrganicOrCloth =
      /\b(antler|antlers|horn|horns|spines|crest|skull|bone|leather|tricorne|plume|hood|headband|headwrap)\b/.test(
        lower
      );
    const isMetalWork = /\b(circlet|crown|diadem|tiara|helmet|helm|mask|monocle)\b/.test(lower);
    if (isOrganicOrCloth && !isMetalWork) return "none";
  }

  return defaultGroup;
}

export const SKIN_LOCKED_SLOTS = new Set<string>([
  "05_nose.png",
  "06_mouth.png",
  "07_tusks_whiskers.png",
  "08_eyes.png",
  "09_eyebrows.png",
  "12_earring_ears.png",
]);

const STARTER_GATED_SLOTS = new Set<string>([
  "13_armor_torso.png",
  "14_cloak_mantle.png",
  "16_headgear_horns.png",
]);

export function collectSlotOptions(
  catalog: PortraitCatalog,
  targetChar: CatalogCharacter,
  slotKey: string,
  unlockAllRaces = false,
  starterOnly = false
): SlotOption[] {
  const options: SlotOption[] = [];
  const seenUrls = new Set<string>();
  const requireSameChar = !unlockAllRaces && SKIN_LOCKED_SLOTS.has(slotKey);
  const blockExpansionEquipment = starterOnly && STARTER_GATED_SLOTS.has(slotKey);

  const chars = [...catalog.characters].sort((a, b) => {
    if (a.id === targetChar.id) return -1;
    if (b.id === targetChar.id) return 1;
    const aCompat = a.compatibilityGroup === targetChar.compatibilityGroup ? 0 : 1;
    const bCompat = b.compatibilityGroup === targetChar.compatibilityGroup ? 0 : 1;
    if (aCompat !== bCompat) return aCompat - bCompat;
    return a.displayName.localeCompare(b.displayName);
  });

  for (const ch of chars) {
    const isSameCharacter = ch.id === targetChar.id;
    const isSameCompatGroup = ch.compatibilityGroup === targetChar.compatibilityGroup;
    if (requireSameChar && !isSameCharacter) {
      continue;
    }
    if (!unlockAllRaces && !isSameCharacter && !isSameCompatGroup) {
      continue;
    }

    const baseUrl = ch.baseLayers[slotKey];
    if (baseUrl && !baseUrl.endsWith("/empty.png") && !seenUrls.has(baseUrl)) {
      seenUrls.add(baseUrl);
      const raw = ch.baseSlotLabels[slotKey] || `${ch.displayName} Base`;
      options.push({
        url: baseUrl,
        label: cleanSlotDisplayLabel(slotKey, raw, ch),
        sourceCharacterId: ch.id,
        sourceDisplayName: ch.displayName,
        sourceAnchor: ch.anchor,
        variantLabel: "Base Classic",
        isSameCharacter,
        isSameCompatGroup,
      });
    }

    for (const v of ch.variants) {
      if (blockExpansionEquipment && v.isExpansionPack) {
        continue;
      }
      const url = v.layers[slotKey];
      if (url && !url.endsWith("/empty.png") && !seenUrls.has(url)) {
        seenUrls.add(url);
        const raw = v.slotLabels?.[slotKey] || `${v.label} (${ch.displayName})`;
        options.push({
          url,
          label: cleanSlotDisplayLabel(slotKey, raw, ch),
          sourceCharacterId: ch.id,
          sourceDisplayName: ch.displayName,
          sourceAnchor: ch.anchor,
          variantLabel: v.label,
          isSameCharacter,
          isSameCompatGroup,
          isExpansionPack: v.isExpansionPack,
        });
      }
    }
  }

  return options;
}

export function computeAutoAlignmentOffset(
  targetChar: CatalogCharacter | undefined,
  sourceChar: CatalogCharacter | undefined,
  slotMeta: SlotMeta | undefined
): { dx: number; dy: number } {
  if (!targetChar || !sourceChar || targetChar.id === sourceChar.id || !slotMeta) {
    return { dx: 0, dy: 0 };
  }
  if (slotMeta.anchorType === "body") {
    // Bust shoulders/collars sit on the shared 764x1024 frame; never shift vertically by snout/mouth height
    return { dx: 0, dy: 0 };
  }
  if (slotMeta.anchorType === "mouth") {
    return {
      dx: targetChar.anchor.mouthX - sourceChar.anchor.mouthX,
      dy: targetChar.anchor.mouthY - sourceChar.anchor.mouthY,
    };
  }
  return {
    dx: targetChar.anchor.eyeX - sourceChar.anchor.eyeX,
    dy: targetChar.anchor.eyeY - sourceChar.anchor.eyeY,
  };
}

export function randomizePortraitConfig(
  catalog: PortraitCatalog,
  targetChar: CatalogCharacter,
  current: PortraitConfig,
  unlockAllRaces = false,
  starterOnly = false,
  selectedKit: Kit | null = null
): PortraitConfig {
  const nextSlots: Record<string, string | null> = { ...current.slots };
  const customizableKeys = Object.keys(catalog.slots);
  const pickOne = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const findSourceClearSlots = (opt: SlotOption | undefined): string[] => {
    if (!opt || !opt.variantLabel || opt.variantLabel === "Base Classic") return [];
    const srcChar = catalog.characters.find((c) => c.id === opt.sourceCharacterId);
    const srcVar = srcChar?.variants.find((v) => v.label === opt.variantLabel);
    return srcVar?.clearSlots || [];
  };

  const findPairedLayerUrl = (opt: SlotOption | undefined, slotKey: string): string | null => {
    if (!opt) return null;
    const srcChar = catalog.characters.find((c) => c.id === opt.sourceCharacterId);
    if (!srcChar) return null;
    if (!opt.variantLabel || opt.variantLabel === "Base Classic") {
      const u = srcChar.baseLayers[slotKey];
      return u && !u.endsWith("/empty.png") ? u : null;
    }
    const srcVar = srcChar.variants.find((v) => v.label === opt.variantLabel);
    const u = srcVar?.layers[slotKey];
    return u && !u.endsWith("/empty.png") ? u : null;
  };

  const getRandomizerOptions = (slotFile: string): SlotOption[] => {
    const all = collectSlotOptions(catalog, targetChar, slotFile, unlockAllRaces, starterOnly).filter(
      (o) => !o.url.endsWith("/empty.png")
    );
    if (unlockAllRaces) return all;
    const sameChar = all.filter((o) => o.isSameCharacter);
    return sameChar.length > 0 ? sameChar : all;
  };

  // 1. Skin-locked anatomical features always stay matched to the character's own skeleton/skin
  for (const slotKey of customizableKeys) {
    if (!SKIN_LOCKED_SLOTS.has(slotKey)) continue;
    const meta = catalog.slots[slotKey];
    const ownOpts = getRandomizerOptions(slotKey).filter((o) => o.isSameCharacter);
    if (ownOpts.length === 0) {
      if (meta.canHide) nextSlots[slotKey] = null;
      continue;
    }
    if (slotKey === "07_tusks_whiskers.png") {
      nextSlots[slotKey] = pickOne(ownOpts).url;
      continue;
    }
    if (slotKey === "12_earring_ears.png") {
      nextSlots[slotKey] = Math.random() < 0.45 ? pickOne(ownOpts).url : null;
      continue;
    }
    nextSlots[slotKey] = pickOne(ownOpts).url;
  }

  // 2. Match front & back hair strictly as a cohesive pair
  const hairFrontOpts = getRandomizerOptions("15_hair_front.png");
  if (hairFrontOpts.length > 0) {
    const pickedHair = pickOne(hairFrontOpts);
    nextSlots["15_hair_front.png"] = pickedHair.url;
    nextSlots["02_hair_back.png"] = findPairedHairBackUrl(catalog, pickedHair.url);
  } else {
    nextSlots["15_hair_front.png"] = null;
    nextSlots["02_hair_back.png"] = null;
  }

  // 3. Wardrobe & Weapons: locked to selectedKit (or Common Clothes) during starter creation
  if (starterOnly) {
    nextSlots["14_cloak_mantle.png"] = null;
    nextSlots["16_headgear_horns.png"] = null;
  } else {
    const torsoOpts = getRandomizerOptions("13_armor_torso.png");
    nextSlots["13_armor_torso.png"] = torsoOpts.length > 0 ? pickOne(torsoOpts).url : null;

    const cloakOpts = getRandomizerOptions("14_cloak_mantle.png");
    nextSlots["14_cloak_mantle.png"] =
      cloakOpts.length > 0 && Math.random() < 0.72 ? pickOne(cloakOpts).url : null;
  }

  const bodyMarkOpts = getRandomizerOptions("04_body_markings.png");
  nextSlots["04_body_markings.png"] =
    bodyMarkOpts.length > 0 && Math.random() < 0.35 ? pickOne(bodyMarkOpts).url : null;

  // 4. Optional facial markings, beard, and headgear (respecting clearSlots)
  const markOpts = getRandomizerOptions("10_face_markings.png");
  nextSlots["10_face_markings.png"] =
    markOpts.length > 0 && Math.random() < 0.45 ? pickOne(markOpts).url : null;

  const beardOpts = getRandomizerOptions("11_facial_hair.png");
  if (targetChar.gender === "female" && !unlockAllRaces) {
    nextSlots["11_facial_hair.png"] = null;
  } else {
    nextSlots["11_facial_hair.png"] = beardOpts.length > 0 && Math.random() < 0.75 ? pickOne(beardOpts).url : null;
  }

  if (!starterOnly) {
    const hgOpts = getRandomizerOptions("16_headgear_horns.png");
    if (hgOpts.length > 0 && Math.random() < 0.5) {
      const pickedHg = pickOne(hgOpts);
      nextSlots["16_headgear_horns.png"] = pickedHg.url;
      for (const clearKey of findSourceClearSlots(pickedHg)) {
        nextSlots[clearKey] = null;
      }
    } else {
      nextSlots["16_headgear_horns.png"] = null;
    }
  }

  const pickPreset = (group: Exclude<TintGroup, "none">): PortraitTint => {
    const list = TINT_PRESETS[group];
    const p = list[Math.floor(Math.random() * list.length)];
    return { ...p.tint };
  };

  const basePalette = current.paletteOptions ?? getDefaultPaletteOptionsForRace(targetChar.id);

  let result: PortraitConfig = {
    ...current,
    baseCharacterId: targetChar.id,
    presetVariantId: "custom",
    slots: nextSlots,
    tints: {
      skin: { ...DEFAULT_TINT },
      hair: pickPreset("hair"),
      eyes: pickPreset("eyes"),
      warpaint: pickPreset("warpaint"),
      gear: pickPreset("gear"),
      cloak: pickPreset("cloak"),
    },
    earLayerOrder: targetChar.earOverlayUrl ? getDefaultEarOrderForRace(targetChar.raceId) : "under",
    unlockAllRaces,
    paletteOptions: {
      ...basePalette,
      presetId: undefined,
      groupColors: {},
      hairAccentHex: undefined,
      harmonizeHex: undefined,
    },
  };

  if (starterOnly) {
    if (selectedKit) {
      result = syncPortraitWithEquipment(result, selectedKit.equipment);
      result.slots["14_cloak_mantle.png"] = null;
      result.slots["16_headgear_horns.png"] = null;
    } else {
      result.slots["13_armor_torso.png"] = canonicalArmorUrl("common_clothes", targetChar.gender);
      result.slots["01b_weapon_back.png"] = null;
      result.slots["01c_shield_back.png"] = null;
      result.weaponTint = undefined;
    }
  }

  return result;
}

export function buildRandomizedPortraitConfig(
  catalog: PortraitCatalog,
  charEntry: CatalogCharacter,
  options?: { unlockAllRaces?: boolean; starterMode?: boolean; selectedKit?: Kit | null }
): PortraitConfig {
  const base = buildDefaultPortraitConfig(charEntry);
  return randomizePortraitConfig(
    catalog,
    charEntry,
    base,
    Boolean(options?.unlockAllRaces),
    Boolean(options?.starterMode),
    options?.selectedKit ?? null
  );
}

export interface RaceStatureRig {
  torsoScaleX: number;
  torsoScaleY: number;
  headScaleX: number;
  headScaleY: number;
  neckOffsetY: number;
  verticalOffsetY: number;
}

export const RACE_STATURE_RIGS: Record<string, RaceStatureRig> = {
  nord: { torsoScaleX: 1.05, torsoScaleY: 1.01, headScaleX: 1.01, headScaleY: 1.00, neckOffsetY: -2, verticalOffsetY: -4 },
  imperial: { torsoScaleX: 1.00, torsoScaleY: 1.00, headScaleX: 1.00, headScaleY: 1.00, neckOffsetY: 0, verticalOffsetY: 0 },
  breton: { torsoScaleX: 0.96, torsoScaleY: 0.98, headScaleX: 0.98, headScaleY: 0.99, neckOffsetY: 2, verticalOffsetY: 10 },
  redguard: { torsoScaleX: 1.02, torsoScaleY: 1.01, headScaleX: 0.99, headScaleY: 1.01, neckOffsetY: -2, verticalOffsetY: -2 },
  highelf: { torsoScaleX: 0.95, torsoScaleY: 1.06, headScaleX: 0.94, headScaleY: 1.05, neckOffsetY: -8, verticalOffsetY: -12 },
  woodelf: { torsoScaleX: 0.92, torsoScaleY: 0.94, headScaleX: 0.96, headScaleY: 0.97, neckOffsetY: 4, verticalOffsetY: 18 },
  darkelf: { torsoScaleX: 0.96, torsoScaleY: 1.02, headScaleX: 0.96, headScaleY: 1.03, neckOffsetY: -4, verticalOffsetY: -2 },
  orc: { torsoScaleX: 1.12, torsoScaleY: 1.03, headScaleX: 1.07, headScaleY: 1.01, neckOffsetY: -4, verticalOffsetY: -8 },
  khajiit: { torsoScaleX: 0.97, torsoScaleY: 1.00, headScaleX: 1.00, headScaleY: 1.00, neckOffsetY: 0, verticalOffsetY: 4 },
  argonian: { torsoScaleX: 0.98, torsoScaleY: 1.02, headScaleX: 0.98, headScaleY: 1.02, neckOffsetY: -6, verticalOffsetY: 0 },
};

export function getRaceStatureRig(raceOrCharId?: string): RaceStatureRig {
  const key = (raceOrCharId || "nord").replace(/_(female|male)$/, "").replace(/-/g, "").toLowerCase();
  return RACE_STATURE_RIGS[key] || RACE_STATURE_RIGS.imperial;
}

export interface BodyBuildModifier {
  torsoScaleX: number;
  torsoScaleY: number;
  shoulderOffsetY: number;
  neckScaleX: number;
  jawScaleX: number;
}

export const BODY_BUILD_MODIFIERS: Record<string, BodyBuildModifier> = {
  lean: { torsoScaleX: 0.90, torsoScaleY: 1.02, shoulderOffsetY: 4, neckScaleX: 0.93, jawScaleX: 0.95 },
  wiry: { torsoScaleX: 0.93, torsoScaleY: 1.01, shoulderOffsetY: 3, neckScaleX: 0.95, jawScaleX: 0.96 },
  athletic: { torsoScaleX: 1.00, torsoScaleY: 1.00, shoulderOffsetY: 0, neckScaleX: 1.00, jawScaleX: 1.00 },
  muscular: { torsoScaleX: 1.10, torsoScaleY: 1.02, shoulderOffsetY: -4, neckScaleX: 1.06, jawScaleX: 1.04 },
  broad: { torsoScaleX: 1.14, torsoScaleY: 1.01, shoulderOffsetY: -4, neckScaleX: 1.08, jawScaleX: 1.06 },
  curvy: { torsoScaleX: 1.09, torsoScaleY: 1.00, shoulderOffsetY: 0, neckScaleX: 0.99, jawScaleX: 1.03 },
  stout: { torsoScaleX: 1.13, torsoScaleY: 0.96, shoulderOffsetY: 4, neckScaleX: 1.07, jawScaleX: 1.07 },
  heavy: { torsoScaleX: 1.20, torsoScaleY: 0.98, shoulderOffsetY: 2, neckScaleX: 1.11, jawScaleX: 1.10 },
  hulking: { torsoScaleX: 1.25, torsoScaleY: 1.04, shoulderOffsetY: -8, neckScaleX: 1.14, jawScaleX: 1.10 },
};

export function getBodyBuildModifier(bodyBuild?: string): BodyBuildModifier {
  return BODY_BUILD_MODIFIERS[bodyBuild || "athletic"] || BODY_BUILD_MODIFIERS.athletic;
}

/** Forward +Z camera depth ordering (-3 far background toward +5 foreground lens). */
export const SLOT_Z_DEPTH: Record<string, number> = {
  "01_background.png": -3,
  "01b_weapon_back.png": -2,
  "01c_shield_back.png": -1.6,
  "02_hair_back.png": -1,
  "03_body_head_base.png": 0,
  "04_body_markings.png": 1,
  "13_armor_torso.png": 1.5,
  "14_cloak_mantle.png": 1.8,
  "05_nose.png": 2,
  "06_mouth.png": 2,
  "08_eyes.png": 2,
  "09_eyebrows.png": 2,
  "10_face_markings.png": 2,
  "11_facial_hair.png": 3,
  "07_tusks_whiskers.png": 3.2,
  "15_hair_front.png": 3.5,
  "12_earring_ears.png": 3.7,
  "16_headgear_horns.png": 4,
  "17_frame.png": 5,
};

/** High-relief forward layers that render a 1px darkened relief back-slice along +Z. */
export const RELIEF_SLICE_SLOTS = new Set<string>([
  "13_armor_torso.png",
  "14_cloak_mantle.png",
  "11_facial_hair.png",
  "16_headgear_horns.png",
]);

export const DEFAULT_RENDER_OPTIONS: PortraitRenderOptions = {
  bodyType: "athletic",
  customBodyNote: "",
  expression: "stoic",
  customExpressionNote: "",
  age: "seasoned",
  customAgeNote: "",
};

export const BODY_TYPE_DESCRIPTIONS: Record<PortraitBodyType, { label: string; summary: string }> = {
  lean: { label: "Lean / Slim", summary: "Narrower shoulders, slender neck, and sharper cheekbones" },
  wiry: { label: "Wiry / Agile", summary: "Lean sculpted sinew and compact agile build" },
  athletic: { label: "Athletic / Toned", summary: "Balanced warrior proportions" },
  muscular: { label: "Muscular / Heroic", summary: "Broadened shoulders, thicker neck, and solid jaw" },
  broad: { label: "Broad / Brawny", summary: "Wide heavy shoulders and square jaw" },
  curvy: { label: "Curvy / Voluptuous", summary: "Full chest silhouette with softer contours" },
  stout: { label: "Stout / Stocky", summary: "Compact sturdy shoulders and full jaw" },
  heavy: { label: "Heavy / Plus-Sized", summary: "Heavyset broad frame with fuller neck and cheeks" },
  hulking: { label: "Hulking / Massive", summary: "Towering broad juggernaut build and thick jaw" },
};

export const EXPRESSION_DESCRIPTIONS: Record<PortraitRenderExpression, { label: string }> = {
  stoic: { label: "Stoic Resolve" },
  fierce: { label: "Fierce Battle Snarl" },
  cold: { label: "Cold & Calculating" },
  arcane: { label: "Arcane Focus" },
  smirk: { label: "Roguish Smirk" },
  warm: { label: "Warm / Kind" },
  haunted: { label: "Haunted / Grim" },
  serene: { label: "Serene Meditative" },
};

export const AGE_DESCRIPTIONS: Record<PortraitRenderAge, { label: string }> = {
  youthful: { label: "Youthful (Late Teens / Early 20s)" },
  "young-adult": { label: "Young Adult (20s)" },
  seasoned: { label: "Seasoned Prime (30s–40s)" },
  veteran: { label: "Grizzled Veteran (40s–50s)" },
  elder: { label: "Elder / Ancient (60s+)" },
};
