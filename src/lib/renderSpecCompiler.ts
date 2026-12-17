import {
  CharacterSkill,
  CustomAbility,
  Equipment,
  PortraitBodyType,
  PortraitConfig,
  PortraitRenderAge,
  PortraitRenderExpression,
  PortraitRenderOptions,
  PortraitTint,
  Race,
  StandingStone,
} from "@/types/character";
import {
  BACKDROP_OPTIONS,
  CatalogCharacter,
  PortraitCatalog,
  TINT_PRESETS,
  buildUrlAnchorMap,
  cleanSlotDisplayLabel,
  getEffectiveTintGroup,
} from "./portraitCatalog";

export interface CharacterSheetRenderContext {
  name?: string;
  race?: Pick<Race, "id" | "name" | "abilityName">;
  standingStone?: Pick<StandingStone, "name" | "archetype">;
  skills?: CharacterSkill[];
  equipment?: Equipment[];
  customAbilities?: CustomAbility[];
}

export const DEFAULT_RENDER_OPTIONS: PortraitRenderOptions = {
  usePreRenderOnly: false,
  bodyType: "athletic",
  customBodyNote: "",
  expression: "stoic",
  customExpressionNote: "",
  age: "seasoned",
  customAgeNote: "",
};

export const BODY_TYPE_DESCRIPTIONS: Record<PortraitBodyType, { label: string; prompt: string }> = {
  lean: {
    label: "Lean / Slim",
    prompt: "thin slender narrow-shouldered build with sharper cheekbones, slim neck, and slender chest",
  },
  wiry: {
    label: "Wiry / Agile",
    prompt: "wiry sinewy agile build with gaunt sculpted cheeks, slim neck, and narrow athletic shoulders",
  },
  athletic: { label: "Athletic / Toned", prompt: "toned athletic balanced build" },
  muscular: {
    label: "Muscular / Heroic",
    prompt: "thick muscular heroic warrior build with widened jaw, thick neck/traps, and broad heavy shoulders",
  },
  broad: {
    label: "Broad / Brawny",
    prompt: "wide broad-chested brawny build with thick neck, square heavy jaw, and massive wide shoulders",
  },
  curvy: {
    label: "Curvy / Voluptuous",
    prompt: "curvy plush full-figured hourglass build with softer fuller cheeks, rounded jaw, and broad full chest",
  },
  stout: {
    label: "Stout / Stocky",
    prompt: "stout wide stocky build with fuller round face, thick short neck, and heavy broad shoulders",
  },
  heavy: {
    label: "Heavy / Plus-Sized",
    prompt: "noticeably fat plus-sized heavyset build with chubby round cheeks, soft double chin, thick heavy neck, wide hefty shoulders, and broad fat torso",
  },
  hulking: {
    label: "Hulking / Massive",
    prompt: "massive towering hulking juggernaut frame with thick heavy jaw, bull neck, and enormous wide torso and shoulders",
  },
};

export const EXPRESSION_DESCRIPTIONS: Record<PortraitRenderExpression, { label: string; prompt: string }> = {
  stoic: { label: "Stoic Resolve", prompt: "stoic calm gaze" },
  fierce: { label: "Fierce Battle Snarl", prompt: "fierce snarling battle scowl" },
  cold: { label: "Cold & Calculating", prompt: "cold sharp calculating gaze" },
  arcane: { label: "Arcane Focus", prompt: "intense mystic focus" },
  smirk: { label: "Roguish Smirk", prompt: "cocky roguish smirk" },
  warm: { label: "Warm / Kind", prompt: "warm kind gentle half-smile" },
  haunted: { label: "Haunted / Grim", prompt: "solemn weary grim gaze" },
  serene: { label: "Serene Meditative", prompt: "calm peaceful meditative expression" },
};

export const AGE_DESCRIPTIONS: Record<PortraitRenderAge, { label: string; prompt: string }> = {
  youthful: { label: "Youthful (Late Teens / Early 20s)", prompt: "youthful unlined early-20s face" },
  "young-adult": { label: "Young Adult (20s)", prompt: "young adult crisp mid-20s face" },
  seasoned: { label: "Seasoned Prime (30s–40s)", prompt: "mature 30s-40s weathered features" },
  veteran: { label: "Grizzled Veteran (40s–50s)", prompt: "grizzled creased 40s-50s veteran face" },
  elder: { label: "Elder / Ancient (60s+)", prompt: "deeply lined aged 60s+ elder face" },
};

const RACE_DEFAULT_SKIN: Record<string, string> = {
  breton: "warm fair peach skin",
  nord: "fair pale ivory skin",
  imperial: "warm olive-tan skin",
  redguard: "rich deep umber skin",
  "high-elf": "warm golden Altmer skin",
  "dark-elf": "cool ash-gray Dunmer skin",
  "wood-elf": "warm earthy tan skin",
  orc: "olive-green Orsimer skin",
  khajiit: "patterned feline fur",
  argonian: "detailed reptilian scales",
};

const SKIN_PRESET_WORDS: Record<string, string> = {
  "Nordic Zinc (Fair)": "fair ivory skin",
  "Imperial Tin (Olive)": "warm olive-tan skin",
  "Bosmer Bronze": "warm bronzed tan skin",
  "Redguard Nickel (Deep)": "rich deep umber skin",
  "Altmer Gold": "golden Altmer skin",
  "Dunmer Ash (Nigredo)": "ash-gray Dunmer skin",
  "Orsimer Verdigris": "olive-green Orsimer skin",
  "Vampire Pale": "vampiric pale skin",
  "Shadowscale Cinnabar": "dark crimson-cinnabar reptilian scales",
  "Khajiit Charcoal": "charcoal-dark feline fur",
  "Khajiit Ash Silver": "ash-silver feline fur",
  "Maormer Sea-Glass": "pale sea-glass skin",
  "Reachman Wind-Flush": "wind-flushed ruddy skin",
  // Legacy preset names retained for backwards compatibility
  "Fair Nordic": "fair ivory skin",
  "Sun-Bronzed": "sun-bronzed tan skin",
  "Deep Umber": "deep umber skin",
  "Ash Dunmer": "ash-gray Dunmer skin",
  "Orsimer Jade": "olive-jade Orsimer skin",
};

const CLOTH_PIGMENT_STRIP_RE =
  /\b(espresso|auburn|chestnut|brunette|blonde|blond|ginger|rose-copper|copper-auburn|copper|raven|jet-black|midnight-black|midnight|ash-brown|ash-black|ash-blond|ash-blonde|ash-grey|ash-gray|salt-and-pepper|iron-grey|iron-gray|platinum|pearlescent|pearl-white|ivory|obsidian|ebony|sandy-brown|dark-brown|dark brown|light-brown|light brown|dark-auburn|black-brown|brown|black|dark(?!\s+(?:brotherhood|steel|iron))|crimson-copper|crimson-amber|crimson-red|crimson|bloodmoon|blood-crimson|blood-red|scarlet|ruby|garnet|burgundy|maroon|amber-gold|amber-orange|amber-brown|amber|solar-gold|molten gold|molten amber|fiery-amber|fiery|volcanic ember|golden-hazel|golden-white|golden-amber|golden-brown|golden-blonde|emerald-gold|emerald-cyan|emerald|malachite|eldritch green|fel emerald|forest-green|moss-green|sage-green|jade-green|jade|pale-green|olive-brown|olive|green|turquoise|teal-violet|teal|cerulean|cobalt|azure|sapphire|pale-cyan|arcane cyan|neon-cyan|bioluminescent cyan|cyan|ice-blue|steel-blue|grey-blue|gray-blue|pale-blue|pale-ice|dark blue|blue|indigo-purple|indigo|bioluminescent violet|nocturnal violet|royal violet|violet|amethyst|magenta|purple|pale-ochre|ochre|pale-gold|pale-jade|cream-sand|cream|hazel-brown|hazel|grey|gray|white|tan)\b/gi;

function describeSkinTint(tint?: PortraitTint, skinHex?: string): string | null {
  if (skinHex) {
    const swatchPreset = TINT_PRESETS.skin.find(
      (p) => p.swatch.toLowerCase() === skinHex.toLowerCase()
    );
    if (swatchPreset) {
      if (swatchPreset.name !== "Natural") {
        return SKIN_PRESET_WORDS[swatchPreset.name] || swatchPreset.name.toLowerCase();
      }
    } else {
      return "custom skin tone matching reference";
    }
  }
  if (!tint) return null;
  if (tint.hueRotate === 0 && tint.saturate === 100 && tint.brightness === 100) return null;
  const preset = TINT_PRESETS.skin.find(
    (p) =>
      p.tint.hueRotate === tint.hueRotate &&
      p.tint.saturate === tint.saturate &&
      p.tint.brightness === tint.brightness
  );
  if (preset) {
    if (preset.name === "Natural") return null;
    return SKIN_PRESET_WORDS[preset.name] || preset.name.toLowerCase();
  }
  return "custom skin tone matching reference";
}

function resolveSlotEntry(
  catalog: PortraitCatalog,
  urlAnchorMap: Record<string, { char: CatalogCharacter; labels: Record<string, string> }>,
  slotKey: string,
  url: string | null
): { label: string; sourceChar?: CatalogCharacter } | null {
  if (!url || url.endsWith("/empty.png")) return null;
  const mapped = urlAnchorMap[url];
  if (mapped?.labels[slotKey]) {
    return { label: mapped.labels[slotKey], sourceChar: mapped.char };
  }
  for (const ch of catalog.characters) {
    if (ch.baseLayers[slotKey] === url) {
      return { label: ch.baseSlotLabels?.[slotKey] || ch.displayName, sourceChar: ch };
    }
    for (const v of ch.variants) {
      if (v.layers[slotKey] === url) {
        return { label: v.slotLabels?.[slotKey] || v.label, sourceChar: ch };
      }
    }
  }
  const stem = url
    .split("/")
    .pop()
    ?.replace(/\.png$/i, "")
    .replace(/^(female|male)_/i, "")
    .replace(/[_-]+/g, " ")
    .trim();
  return stem ? { label: stem } : null;
}

function shouldSkipSlotLabel(rawLabel: string): boolean {
  const lower = rawLabel.toLowerCase();
  return (
    /\bempty\b/.test(lower) ||
    lower === "clean unscarred complexion" ||
    lower === "clean-shaven jawline"
  );
}

function formatStructuralFeature(
  slotKey: string,
  rawLabel: string,
  sourceChar: CatalogCharacter | undefined,
  defaultGroup: "skin" | "hair" | "eyes" | "warpaint" | "gear" | "cloak" | "none",
  tints: PortraitConfig["tints"] | undefined,
  paletteOptions?: PortraitConfig["paletteOptions"]
): string {
  const cleaned = cleanSlotDisplayLabel(slotKey, rawLabel, sourceChar);
  const lower = cleaned.toLowerCase();

  if (slotKey === "08_eyes.png") {
    if (lower.includes("heterochromia")) {
      return `${lower.replace(/\bheterochromia\b/g, "heterochromia/differently colored")} matching the image`;
    }
    if (lower.includes("&")) {
      return `${lower} matching the image`;
    }
    return lower;
  }

  const effectiveGroup = getEffectiveTintGroup(slotKey, rawLabel, defaultGroup);
  const activeTint = effectiveGroup !== "none" ? tints?.[effectiveGroup] : undefined;
  const hasGroupColorOverride =
    effectiveGroup !== "none" && Boolean(paletteOptions?.groupColors?.[effectiveGroup]);
  const hasTintOverride =
    hasGroupColorOverride ||
    (activeTint &&
      (activeTint.hueRotate !== 0 || activeTint.saturate !== 100 || activeTint.brightness !== 100));

  if (hasTintOverride && (effectiveGroup === "cloak" || effectiveGroup === "gear" || effectiveGroup === "warpaint")) {
    const noHue = cleaned
      .replace(CLOTH_PIGMENT_STRIP_RE, "")
      .replace(/\s*&\s*(?=&|\s|$)/g, " ")
      .replace(/\s+[-–—]\s+/g, " ")
      .replace(/\s{2,}/g, " ")
      .replace(/^[\s,&\-–—/]+|[\s,&\-–—/]+$/g, "")
      .trim()
      .toLowerCase();
    return noHue || lower;
  }

  return lower;
}

export function compileRenderPrompt(params: {
  portrait: PortraitConfig;
  catalog: PortraitCatalog;
  sheet?: CharacterSheetRenderContext;
}): { prompt: string; summary: string } {
  const { portrait, catalog, sheet } = params;
  const opts: PortraitRenderOptions = {
    ...DEFAULT_RENDER_OPTIONS,
    ...(portrait.renderOptions || {}),
  };

  const urlAnchorMap = buildUrlAnchorMap(catalog);
  const baseChar = catalog.characters.find((c) => c.id === portrait.baseCharacterId);
  const genderWord = baseChar?.gender === "male" ? "male" : "female";
  const raceName = sheet?.race?.name || baseChar?.raceName || "Nord";

  const featureOrder = [
    "16_headgear_horns.png",
    "15_hair_front.png",
    "02_hair_back.png",
    "09_eyebrows.png",
    "08_eyes.png",
    "10_face_markings.png",
    "11_facial_hair.png",
    "12_earring_ears.png",
    "13_armor_torso.png",
    "14_cloak_mantle.png",
    "04_body_markings.png",
  ];

  const equipment = sheet?.equipment || [];
  const weapons = equipment.filter((e) => e.type === "weapon");
  const shields = equipment.filter((e) => e.type === "shield");
  const armors = equipment.filter((e) => e.type === "armor");

  const visualFeatures: string[] = [];
  for (const key of featureOrder) {
    const entry = resolveSlotEntry(catalog, urlAnchorMap, key, portrait.slots?.[key] ?? null);
    if (!entry || shouldSkipSlotLabel(entry.label)) continue;
    const defaultGroup = catalog.slots?.[key]?.tintGroup || "none";
    visualFeatures.push(
      formatStructuralFeature(
        key,
        entry.label,
        entry.sourceChar,
        defaultGroup,
        portrait.tints,
        portrait.paletteOptions
      )
    );
  }

  const skills = sheet?.skills || [];
  const MAGIC_SCHOOL_IDS = ["destruction", "conjuration", "restoration", "alteration", "illusion"];
  const COMBAT_SKILL_IDS = ["one-handed", "two-handed", "archery"];

  const magicSchools = skills
    .filter((s) => MAGIC_SCHOOL_IDS.includes(s.skillId.toLowerCase()))
    .map((s) => s.skillId.toLowerCase());
  const hasAdeptMagic = skills.some(
    (s) => s.rank === "Adept" && MAGIC_SCHOOL_IDS.includes(s.skillId.toLowerCase())
  );
  const hasCombatSkill = skills.some((s) => COMBAT_SKILL_IDS.includes(s.skillId.toLowerCase()));
  const isMageStone = sheet?.standingStone?.archetype?.toLowerCase() === "magic";
  const isMagicFocused =
    magicSchools.length > 0 && (hasAdeptMagic || (isMageStone && !hasCombatSkill));
  const onlyMinorBackupDagger =
    weapons.length > 0 && weapons.every((w) => /\bdagger\b/i.test(w.name));

  const equippedList: string[] = [];
  if (armors.length > 0 && !portrait.slots?.["13_armor_torso.png"]) {
    equippedList.push(armors.map((a) => a.name).join(", "));
  }
  const omitWeaponsForSpellcasting =
    isMagicFocused && (weapons.length === 0 || onlyMinorBackupDagger);
  if (!omitWeaponsForSpellcasting) {
    for (const w of weapons) {
      equippedList.push(
        w.enchantment ? `${w.name} (${w.enchantment.name} glow)` : w.name
      );
    }
  }
  for (const s of shields) {
    equippedList.push(s.name);
  }

  let equippedLine = "";
  if (omitWeaponsForSpellcasting || (weapons.length === 0 && magicSchools.length > 0)) {
    const schoolList = magicSchools.slice(0, 2).join("/");
    const armorOrShield = equippedList.length > 0 ? `, also wearing/holding ${equippedList.join(", ")}` : "";
    equippedLine = `Equipped: casting ${schoolList} magic with active spell energy in hand (no weapon equipped${armorOrShield}).`;
  } else if (equippedList.length > 0) {
    equippedLine = `Equipped: wielding ${equippedList.join(", ")}.`;
  }

  const physiqueText = [
    (BODY_TYPE_DESCRIPTIONS[opts.bodyType] || BODY_TYPE_DESCRIPTIONS.athletic).prompt,
    opts.customBodyNote?.trim() || null,
  ]
    .filter(Boolean)
    .join(", ");

  const expressionText = [
    (EXPRESSION_DESCRIPTIONS[opts.expression] || EXPRESSION_DESCRIPTIONS.stoic).prompt,
    opts.customExpressionNote?.trim() || null,
  ]
    .filter(Boolean)
    .join(", ");

  const ageText = [
    (AGE_DESCRIPTIONS[opts.age] || AGE_DESCRIPTIONS.seasoned).prompt,
    opts.customAgeNote?.trim() || null,
  ]
    .filter(Boolean)
    .join(", ");

  const targetSkinTone =
    describeSkinTint(portrait.tints?.skin, portrait.paletteOptions?.groupColors?.skin) ||
    RACE_DEFAULT_SKIN[baseChar?.raceId || ""] ||
    "consistent natural skin";

  const backdrop = BACKDROP_OPTIONS.find((b) => b.id === (portrait.backdropStyle || "rune"));
  const backdropVisuals: Record<string, string> = {
    rune: "full-bleed dark-navy background, glowing cyan rune circle, warm orange embers",
    crimson: "full-bleed deep dark-crimson background, glowing blood-red rune circle, fiery embers",
    void: "full-bleed deep dark-violet background, glowing violet-magenta rune circle, bright green embers",
    gold: "full-bleed deep dark-slate bronze background, glowing warm golden rune circle, golden embers",
    emerald: "full-bleed deep dark-teal background, glowing emerald-green rune circle, cyan-amber embers",
    aurora: "full-bleed night-sky background, glowing emerald-cyan Sovngarde aurora rune circle, luminous embers",
    autumn: "full-bleed warm dusk background, glowing amber-orange Riften autumn rune circle, falling embers",
    frost: "full-bleed icy glacier-blue background, glowing pale frost rune circle, crystalline ice embers",
    ash: "full-bleed muted volcanic ash-grey background, subdued pale-gold Morrowind rune circle, dim embers",
    midnight: "full-bleed abyssal indigo-black background, dim cold sapphire Coldharbour rune circle, faint sparks",
  };
  const backdropText =
    backdropVisuals[backdrop?.id || "rune"] ||
    `full-bleed background, glowing ${backdrop?.label || "Nordic Cyan"} rune circle and embers`;

  const physiqueOverride =
    opts.bodyType !== "athletic" || Boolean(opts.customBodyNote?.trim())
      ? `Reshape the slim reference face, cheeks, chin, neck, shoulders, and torso into the ${BODY_TYPE_DESCRIPTIONS[opts.bodyType]?.label.split(" / ")[0].toLowerCase() || opts.bodyType} build.`
      : "";

  const prompt = [
    `Finalize the construction and do the final render and unification of the attached rough layered kitbash collage as a ${physiqueText} ${genderWord} ${raceName} in a cohesive, polished dark-fantasy 32-bit pixel art portrait. Fix any visual glitches and errors from kitbashing as well as extraneous masking artifacts. The final product must be a cohesive PFP of the subject. It is a 3/4 bust headshot.`,
    `Subject: ${raceName} from Skyrim. ${physiqueOverride ? `${physiqueOverride} ` : ""}Continuous ${targetSkinTone} across face, neck, chest, and arms, ${ageText}, ${expressionText}.`,
    visualFeatures.length > 0 ? `Appearance & Outfit: ${visualFeatures.join(", ")}.` : "",
    equippedLine,
    magicSchools.length > 0 ? `Magic flourish: strong ${magicSchools.slice(0, 2).join("/")} energy.` : "",
    `Colors & Style: keep exact hair, eyebrow, eye coloring, warpaint, cloak, and garment colors from the reference image as you construct and finalize the profile picture; hand-crafted 32-bit RPG pixel art, crisp 1px dark ink outlines, sculpted cel shading, dithering, upper-left key light, seamless hair roots, sculpted lips, natural clothing drape.`,
    `Composition & Backdrop: centered 3:4 bust portrait with generous headroom, ${backdropText}, keep exact backdrop void, halo, and ember colors from the image, no border.`,
    `Cleanup Note: Provided image is a multi-race kitbashed pre-render reference with assembly errors—repair seams, skin mismatches, clipped hair/ears, and layer artifacts into one clean, unified portrait.`,
  ]
    .filter(Boolean)
    .join("\n");

  const summary = `${raceName} ${genderWord} • ${BODY_TYPE_DESCRIPTIONS[opts.bodyType]?.label || opts.bodyType} • ${EXPRESSION_DESCRIPTIONS[opts.expression]?.label || opts.expression}`;
  return { prompt, summary };
}
