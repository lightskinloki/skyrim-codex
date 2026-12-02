import { Equipment, Kit, PortraitConfig, PortraitTint } from "@/types/character";

export type CanonicalArmorTier = "starter" | "clothing" | "light" | "heavy";

export interface CanonicalArmorEntry {
  slug: string;
  label: string;
  tier: CanonicalArmorTier;
}

export interface CanonicalShieldEntry {
  slug: string;
  label: string;
}

export type CanonicalWeaponClass =
  | "greatsword"
  | "battleaxe"
  | "warhammer"
  | "crossbow"
  | "bow"
  | "staff"
  | "curved_blade"
  | "daedric_blade"
  | "dragonbone_blade"
  | "war_axe"
  | "sword"
  | "mace"
  | "dagger";

export interface ResolvedCanonicalWeapon {
  weaponClass: CanonicalWeaponClass;
  label: string;
  url: string;
  tint: PortraitTint;
  isTwoHanded: boolean;
}

export const CANONICAL_ARMOR_CATALOG: Record<string, CanonicalArmorEntry> = {
  // Starter Gear (also in officialEquipment)
  "common clothes": { slug: "common_clothes", label: "Common Clothes", tier: "starter" },
  "apprentice robes": { slug: "apprentice_robes", label: "Apprentice Robes", tier: "starter" },
  "hide armor": { slug: "hide_armor", label: "Hide Armor", tier: "starter" },
  "leather armor": { slug: "leather_armor", label: "Leather Armor", tier: "starter" },
  "steel armor": { slug: "steel_armor", label: "Steel Armor", tier: "starter" },

  // Remaining Clothing & Robes
  "tavern clothes": { slug: "tavern_clothes", label: "Tavern Clothes", tier: "clothing" },
  "fine clothes": { slug: "fine_clothes", label: "Fine Clothes", tier: "clothing" },
  "blacksmith's apron": { slug: "blacksmiths_apron", label: "Blacksmith's Apron", tier: "clothing" },
  "novice robes": { slug: "novice_robes", label: "Novice Robes", tier: "clothing" },
  "adept robes": { slug: "adept_robes", label: "Adept Robes", tier: "clothing" },
  "expert robes": { slug: "expert_robes", label: "Expert Robes", tier: "clothing" },
  "master robes": { slug: "master_robes", label: "Master Robes", tier: "clothing" },

  // Light Armors
  "fur armor": { slug: "fur_armor", label: "Fur Armor", tier: "light" },
  "studded armor": { slug: "studded_armor", label: "Studded Armor", tier: "light" },
  "elven armor": { slug: "elven_armor", label: "Elven Armor", tier: "light" },
  "chitin armor": { slug: "chitin_armor", label: "Chitin Armor", tier: "light" },
  "scaled armor": { slug: "scaled_armor", label: "Scaled Armor", tier: "light" },
  "glass armor": { slug: "glass_armor", label: "Glass Armor", tier: "light" },
  "stalhrim armor (light)": { slug: "stalhrim_armor_light", label: "Stalhrim Armor (Light)", tier: "light" },
  "dragonscale armor": { slug: "dragonscale_armor", label: "Dragonscale Armor", tier: "light" },

  // Heavy Armors
  "iron armor": { slug: "iron_armor", label: "Iron Armor", tier: "heavy" },
  "banded iron armor": { slug: "banded_iron_armor", label: "Banded Iron Armor", tier: "heavy" },
  "imperial armor": { slug: "imperial_armor", label: "Imperial Armor", tier: "heavy" },
  "bonemold armor": { slug: "bonemold_armor", label: "Bonemold Armor", tier: "heavy" },
  "steel plate armor": { slug: "steel_plate_armor", label: "Steel Plate Armor", tier: "heavy" },
  "dwarven armor": { slug: "dwarven_armor", label: "Dwarven Armor", tier: "heavy" },
  "orcish armor": { slug: "orcish_armor", label: "Orcish Armor", tier: "heavy" },
  "ebony armor": { slug: "ebony_armor", label: "Ebony Armor", tier: "heavy" },
  "stalhrim armor (heavy)": { slug: "stalhrim_armor_heavy", label: "Stalhrim Armor (Heavy)", tier: "heavy" },
  "dragonplate armor": { slug: "dragonplate_armor", label: "Dragonplate Armor", tier: "heavy" },
  "daedric armor": { slug: "daedric_armor", label: "Daedric Armor", tier: "heavy" },
};

export const CANONICAL_SHIELD_CATALOG: Record<string, CanonicalShieldEntry> = {
  "hide shield": { slug: "hide_shield", label: "Hide Shield" },
  "iron shield": { slug: "iron_shield", label: "Iron Shield" },
  "steel shield": { slug: "steel_shield", label: "Steel Shield" },
  "elven shield": { slug: "elven_shield", label: "Elven Shield" },
  "dwarven shield": { slug: "dwarven_shield", label: "Dwarven Shield" },
  "orcish shield": { slug: "orcish_shield", label: "Orcish Shield" },
  "ebony shield": { slug: "ebony_shield", label: "Ebony Shield" },
  "daedric shield": { slug: "daedric_shield", label: "Daedric Shield" },
  "dragon shield": { slug: "dragon_shield", label: "Dragon Shield" },
};

export const CANONICAL_WEAPON_CLASSES: Array<{
  weaponClass: CanonicalWeaponClass;
  label: string;
  isTwoHanded: boolean;
  patterns: RegExp[];
}> = [
  { weaponClass: "greatsword", label: "Greatsword", isTwoHanded: true, patterns: [/\bgreatsword\b/, /\bclaymore\b/] },
  { weaponClass: "battleaxe", label: "Battleaxe", isTwoHanded: true, patterns: [/\bbattle[\s-]?axe\b/, /\bgreataxe\b/] },
  { weaponClass: "warhammer", label: "Warhammer", isTwoHanded: true, patterns: [/\bwar[\s-]?hammer\b/, /\bmaul\b/] },
  { weaponClass: "crossbow", label: "Crossbow", isTwoHanded: true, patterns: [/\bcrossbow\b/] },
  { weaponClass: "bow", label: "Bow & Quiver", isTwoHanded: true, patterns: [/\bbow\b/, /\bquiver\b/] },
  { weaponClass: "staff", label: "Arcane Staff", isTwoHanded: true, patterns: [/\bstaff\b/, /\bstaves\b/, /\bconduit\b/] },
  {
    weaponClass: "curved_blade",
    label: "Curved Blade",
    isTwoHanded: false,
    patterns: [
      /\bblades\s+sword\b/,
      /\belsweyr\s+saber\b/,
      /\balik'?r\s+scimitar\b/,
      /\bimga\s+longblade\b/,
      /\bscimitar\b/,
      /\bkatana\b/,
      /\bsab(?:er|re)\b/,
      /\blongblade\b/,
    ],
  },
  { weaponClass: "war_axe", label: "War Axe", isTwoHanded: false, patterns: [/\bwar[\s-]?axe\b/, /\baxe\b/, /\bhatchet\b/] },
  { weaponClass: "dagger", label: "Dagger", isTwoHanded: false, patterns: [/\bdagger\b/, /\bdirk\b/, /\bshiv\b/, /\bknife\b/] },
  { weaponClass: "mace", label: "Mace", isTwoHanded: false, patterns: [/\bmace\b/, /\bmorningstar\b/, /\bclub\b/] },
  { weaponClass: "sword", label: "Sword", isTwoHanded: false, patterns: [/\bsword\b/] },
];

export const MATERIAL_TINTS: Array<{ keyword: RegExp; tint: PortraitTint }> = [
  { keyword: /\bdaedric\b/, tint: { hueRotate: -32, saturate: 165, brightness: 62 } },
  { keyword: /\bdragonbone\b|\bdragon\b/, tint: { hueRotate: 28, saturate: 75, brightness: 122 } },
  { keyword: /\bebony\b/, tint: { hueRotate: 0, saturate: 30, brightness: 54 } },
  { keyword: /\bglass\b|\bmalachite\b/, tint: { hueRotate: 125, saturate: 175, brightness: 104 } },
  { keyword: /\belven\b/, tint: { hueRotate: 26, saturate: 185, brightness: 112 } },
  { keyword: /\bdwarven\b|\bdwemer\b/, tint: { hueRotate: 14, saturate: 165, brightness: 94 } },
  { keyword: /\borcish\b/, tint: { hueRotate: 82, saturate: 120, brightness: 78 } },
  { keyword: /\bfalmer\b/, tint: { hueRotate: 145, saturate: 75, brightness: 86 } },
  { keyword: /\bancient nord\b/, tint: { hueRotate: 190, saturate: 45, brightness: 82 } },
  { keyword: /\bforsworn\b/, tint: { hueRotate: 12, saturate: 95, brightness: 82 } },
  { keyword: /\bimga\b/, tint: { hueRotate: 18, saturate: 130, brightness: 90 } },
  { keyword: /\balik'?r\b/, tint: { hueRotate: 6, saturate: 112, brightness: 104 } },
  { keyword: /\belsweyr\b/, tint: { hueRotate: 24, saturate: 128, brightness: 106 } },
  { keyword: /\bblades\b/, tint: { hueRotate: 0, saturate: 88, brightness: 96 } },
  { keyword: /\biron\b/, tint: { hueRotate: 0, saturate: 40, brightness: 74 } },
  { keyword: /\bwood\b|\blong\b|\bhunting\b/, tint: { hueRotate: 10, saturate: 95, brightness: 92 } },
  { keyword: /\bimperial\b/, tint: { hueRotate: 0, saturate: 105, brightness: 106 } },
  { keyword: /\bsteel\b|\bsilver\b/, tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
];

export function canonicalArmorUrl(slug: string, gender: "female" | "male"): string {
  return `/character-layers/shared_parts/canonical_armor/${gender}_${slug}.png`;
}

export function canonicalWeaponUrl(weaponClass: CanonicalWeaponClass): string {
  return `/character-layers/shared_parts/canonical_weapons/${weaponClass}.png`;
}

export function canonicalShieldUrl(slug: string): string {
  return `/character-layers/shared_parts/canonical_shields/${slug}.png`;
}

export function resolveCanonicalArmorEntry(itemName: string): CanonicalArmorEntry | null {
  const norm = itemName.trim().toLowerCase();
  if (!norm) return null;

  const exact = CANONICAL_ARMOR_CATALOG[norm];
  if (exact) return exact;

  // Ordered fuzzy keywords so "Steel Plate Armor" matches before "Steel Armor", etc.
  const fuzzyOrder: Array<[RegExp, string]> = [
    [/steel plate/, "steel plate armor"],
    [/banded iron/, "banded iron armor"],
    [/stalhrim.*light/, "stalhrim armor (light)"],
    [/stalhrim.*heavy/, "stalhrim armor (heavy)"],
    [/stalhrim/, "stalhrim armor (heavy)"],
    [/dragonscale/, "dragonscale armor"],
    [/dragonplate|dragonbone/, "dragonplate armor"],
    [/blacksmith|apron/, "blacksmith's apron"],
    [/arch[- ]?mage/, "master robes"],
    [/necromancer|warlock|psijic|mythic dawn/, "expert robes"],
    [/master.*robe/, "master robes"],
    [/expert.*robe/, "expert robes"],
    [/adept.*robe/, "adept robes"],
    [/apprentice.*robe/, "apprentice robes"],
    [/novice.*robe/, "novice robes"],
    [/robe/, "adept robes"],
    [/vampire|court wizard/, "fine clothes"],
    [/nightingale|thieves'? guild|shrouded|dark brotherhood|morag tong/, "leather armor"],
    [/dawnguard/, "steel armor"],
    [/ancient nord|draugr|nordic carved|nordic armor/, "steel plate armor"],
    [/wolf armor|companions?/, "steel armor"],
    [/stormcloak|hold guard|guard'?s armor/, "studded armor"],
    [/tavern/, "tavern clothes"],
    [/fine.*cloth|noble/, "fine clothes"],
    [/common.*cloth|shirt|tunic|clothes/, "common clothes"],
    [/daedric/, "daedric armor"],
    [/ebony/, "ebony armor"],
    [/orcish/, "orcish armor"],
    [/dwarven|dwemer/, "dwarven armor"],
    [/bonemold/, "bonemold armor"],
    [/imperial|legion/, "imperial armor"],
    [/steel/, "steel armor"],
    [/iron/, "iron armor"],
    [/glass/, "glass armor"],
    [/scaled/, "scaled armor"],
    [/chitin/, "chitin armor"],
    [/elven/, "elven armor"],
    [/studded/, "studded armor"],
    [/leather/, "leather armor"],
    [/hide/, "hide armor"],
    [/fur/, "fur armor"],
  ];

  for (const [re, key] of fuzzyOrder) {
    if (re.test(norm)) {
      return CANONICAL_ARMOR_CATALOG[key] || null;
    }
  }
  return null;
}

export function resolveCanonicalArmorUrl(
  itemName: string,
  gender: "female" | "male" = "female"
): string | null {
  const entry = resolveCanonicalArmorEntry(itemName);
  return entry ? canonicalArmorUrl(entry.slug, gender) : null;
}

export function resolveCanonicalShieldUrl(itemName: string): string | null {
  const norm = itemName.trim().toLowerCase();
  if (!norm) return null;

  const exact = CANONICAL_SHIELD_CATALOG[norm];
  if (exact) return canonicalShieldUrl(exact.slug);

  const fuzzy: Array<[RegExp, string]> = [
    [/daedric/, "daedric shield"],
    [/dragon/, "dragon shield"],
    [/ebony/, "ebony shield"],
    [/orcish/, "orcish shield"],
    [/dwarven|dwemer/, "dwarven shield"],
    [/elven/, "elven shield"],
    [/steel/, "steel shield"],
    [/iron/, "iron shield"],
    [/hide|fur|leather|wood/, "hide shield"],
  ];
  for (const [re, key] of fuzzy) {
    if (re.test(norm)) {
      return canonicalShieldUrl(CANONICAL_SHIELD_CATALOG[key].slug);
    }
  }
  return null;
}

interface ArtifactWeaponAlias {
  pattern: RegExp;
  weaponClass: CanonicalWeaponClass;
  isTwoHanded: boolean;
  tint: PortraitTint;
}

const ARTIFACT_WEAPON_ALIASES: ArtifactWeaponAlias[] = [
  { pattern: /\bumbra\b/, weaponClass: "greatsword", isTwoHanded: true, tint: { hueRotate: 255, saturate: 85, brightness: 68 } },
  { pattern: /\bwuuthrad\b/, weaponClass: "battleaxe", isTwoHanded: true, tint: { hueRotate: 0, saturate: 30, brightness: 86 } },
  { pattern: /\b(mehrunes'?\s+razor|dagon'?s\s+razor)\b/, weaponClass: "dagger", isTwoHanded: false, tint: { hueRotate: 0, saturate: 35, brightness: 85 } },
  { pattern: /\bdawnbreaker\b/, weaponClass: "sword", isTwoHanded: false, tint: { hueRotate: 28, saturate: 150, brightness: 118 } },
  { pattern: /\bchillrend\b/, weaponClass: "sword", isTwoHanded: false, tint: { hueRotate: 145, saturate: 135, brightness: 112 } },
  { pattern: /\bwabbajack\b/, weaponClass: "staff", isTwoHanded: true, tint: { hueRotate: 0, saturate: 100, brightness: 100 } },
  { pattern: /\bvolendrung\b/, weaponClass: "warhammer", isTwoHanded: true, tint: { hueRotate: 32, saturate: 130, brightness: 96 } },
  { pattern: /\bzephyr\b/, weaponClass: "bow", isTwoHanded: true, tint: { hueRotate: 32, saturate: 135, brightness: 105 } },
  { pattern: /\balchemical\s+blade\b/, weaponClass: "curved_blade", isTwoHanded: false, tint: { hueRotate: 65, saturate: 130, brightness: 105 } },
  { pattern: /\bbloodskal(\s+blade)?\b/, weaponClass: "greatsword", isTwoHanded: true, tint: { hueRotate: 342, saturate: 120, brightness: 88 } },
  { pattern: /\bebony\s+blade\b/, weaponClass: "curved_blade", isTwoHanded: true, tint: { hueRotate: 0, saturate: 25, brightness: 58 } },
];

export function isTwoHandedWeaponName(itemName: string): boolean {
  const norm = itemName.trim().toLowerCase();
  const artifact = ARTIFACT_WEAPON_ALIASES.find((a) => a.pattern.test(norm));
  if (artifact) {
    return artifact.isTwoHanded;
  }
  for (const spec of CANONICAL_WEAPON_CLASSES) {
    if (spec.patterns.some((re) => re.test(norm))) {
      return spec.isTwoHanded;
    }
  }
  return false;
}

export function resolveCanonicalWeapon(itemName: string): ResolvedCanonicalWeapon | null {
  const norm = itemName.trim().toLowerCase();
  if (!norm) return null;

  const artifact = ARTIFACT_WEAPON_ALIASES.find((a) => a.pattern.test(norm));
  if (artifact) {
    return {
      weaponClass: artifact.weaponClass,
      label: itemName.trim(),
      url: canonicalWeaponUrl(artifact.weaponClass),
      tint: { ...artifact.tint },
      isTwoHanded: artifact.isTwoHanded,
    };
  }

  let matchedClass: (typeof CANONICAL_WEAPON_CLASSES)[number] | undefined;
  for (const spec of CANONICAL_WEAPON_CLASSES) {
    if (spec.patterns.some((re) => re.test(norm))) {
      matchedClass = spec;
      break;
    }
  }
  if (!matchedClass) return null;

  // Bespoke silhouettes for Daedric & Dragonbone blades (preserving 1H vs 2H hand rules)
  if (
    /\bdaedric\b/.test(norm) &&
    (matchedClass.weaponClass === "greatsword" ||
      matchedClass.weaponClass === "sword" ||
      matchedClass.weaponClass === "dagger")
  ) {
    return {
      weaponClass: "daedric_blade",
      label: itemName.trim(),
      url: canonicalWeaponUrl("daedric_blade"),
      tint: { hueRotate: 0, saturate: 100, brightness: 100 },
      isTwoHanded: matchedClass.isTwoHanded,
    };
  }

  if (
    /\bdragonbone\b/.test(norm) &&
    (matchedClass.weaponClass === "greatsword" ||
      matchedClass.weaponClass === "sword" ||
      matchedClass.weaponClass === "dagger")
  ) {
    return {
      weaponClass: "dragonbone_blade",
      label: itemName.trim(),
      url: canonicalWeaponUrl("dragonbone_blade"),
      tint: { hueRotate: 0, saturate: 100, brightness: 100 },
      isTwoHanded: matchedClass.isTwoHanded,
    };
  }

  if (matchedClass.weaponClass === "staff") {
    return {
      weaponClass: "staff",
      label: itemName.trim(),
      url: canonicalWeaponUrl("staff"),
      tint: { hueRotate: 0, saturate: 100, brightness: 100 },
      isTwoHanded: true,
    };
  }

  let tint: PortraitTint = { hueRotate: 0, saturate: 100, brightness: 100 };
  for (const m of MATERIAL_TINTS) {
    if (m.keyword.test(norm)) {
      tint = { ...m.tint };
      break;
    }
  }

  return {
    weaponClass: matchedClass.weaponClass,
    label: itemName.trim(),
    url: canonicalWeaponUrl(matchedClass.weaponClass),
    tint,
    isTwoHanded: matchedClass.isTwoHanded,
  };
}

export function normalizeEquipmentEquippedState(equipment: Equipment[]): Equipment[] {
  const hasExplicit = equipment.some((item) => typeof item.equipped === "boolean");
  if (hasExplicit) {
    return equipment;
  }

  let armedArmor = false;
  let weaponHandsUsed = 0;
  let shieldEquipped = false;

  return equipment.map((item) => {
    if (item.id === "khajiit-claws") {
      return { ...item, equipped: true };
    }
    if (item.type === "armor") {
      if (!armedArmor) {
        armedArmor = true;
        return { ...item, equipped: true };
      }
      return { ...item, equipped: false };
    }
    if (item.type === "weapon") {
      const twoHanded = isTwoHandedWeaponName(item.name);
      if (twoHanded) {
        if (weaponHandsUsed === 0 && !shieldEquipped) {
          weaponHandsUsed = 2;
          return { ...item, equipped: true };
        }
        return { ...item, equipped: false };
      }
      if (weaponHandsUsed === 0) {
        weaponHandsUsed = 1;
        return { ...item, equipped: true };
      }
      return { ...item, equipped: false };
    }
    if (item.type === "shield") {
      if (!shieldEquipped && weaponHandsUsed < 2) {
        shieldEquipped = true;
        return { ...item, equipped: true };
      }
      return { ...item, equipped: false };
    }
    return { ...item, equipped: false };
  });
}

export function toggleEquipItem(
  equipment: Equipment[],
  itemId: string
): { nextEquipment: Equipment[]; actionNote: string; equippedNow: boolean } {
  const normalized = normalizeEquipmentEquippedState(equipment);
  const target = normalized.find((e) => e.id === itemId);
  if (!target) {
    return { nextEquipment: normalized, actionNote: "", equippedNow: false };
  }

  const nextEquippedState = !target.equipped;

  // Unequipping
  if (!nextEquippedState) {
    const next = normalized.map((e) => (e.id === itemId ? { ...e, equipped: false } : e));
    const actionNote =
      target.type === "armor"
        ? `Removed ${target.name} — doffing armor takes time in combat (not a free action).`
        : target.type === "shield"
        ? `Stowed ${target.name} — swapping a shield in combat costs a Minor Action.`
        : `Sheathed ${target.name} — swapping weapons in combat costs a Minor Action.`;
    return { nextEquipment: next, actionNote, equippedNow: false };
  }

  // Equipping: apply Skyrim slot rules cleanly
  let next = [...normalized];

  if (target.type === "armor") {
    next = next.map((e) =>
      e.type === "armor" ? { ...e, equipped: e.id === itemId } : e
    );
    return {
      nextEquipment: next,
      actionNote: `Equipped ${target.name} — changing armor during combat is not free.`,
      equippedNow: true,
    };
  }

  if (target.type === "shield") {
    // Unequip all other shields and any 2H weapon; keep at most one 1H weapon
    let kept1H = false;
    next = next.map((e) => {
      if (e.id === itemId) return { ...e, equipped: true };
      if (e.type === "shield") return { ...e, equipped: false };
      if (e.type === "weapon" && e.equipped) {
        if (isTwoHandedWeaponName(e.name) || kept1H) {
          return { ...e, equipped: false };
        }
        kept1H = true;
      }
      return e;
    });
    return {
      nextEquipment: next,
      actionNote: `Equipped ${target.name} — equipping/swapping a shield in combat costs a Minor Action.`,
      equippedNow: true,
    };
  }

  // Equipping a weapon
  const targetTwoHanded = isTwoHandedWeaponName(target.name);
  if (targetTwoHanded) {
    next = next.map((e) => {
      if (e.id === itemId) return { ...e, equipped: true };
      if (e.type === "weapon" || e.type === "shield") {
        return { ...e, equipped: false };
      }
      return e;
    });
  } else {
    // 1H weapon: unequip any 2H weapon; allow (1H + Shield) OR up to (2x 1H without Shield)
    const currentlyEquipped1H = next.filter(
      (e) => e.id !== itemId && e.id !== "khajiit-claws" && e.type === "weapon" && e.equipped && !isTwoHandedWeaponName(e.name)
    );
    const hasEquippedShield = next.some((e) => e.type === "shield" && e.equipped);

    let keep1HCount = 0;
    const dropShieldForDualWield = currentlyEquipped1H.length >= 1 && hasEquippedShield;
    next = next.map((e) => {
      if (e.id === itemId) return { ...e, equipped: true };
      if (e.type === "weapon") {
        if (!e.equipped || isTwoHandedWeaponName(e.name)) {
          return { ...e, equipped: false };
        }
        if (keep1HCount < 1) {
          keep1HCount++;
          return e;
        }
        return { ...e, equipped: false };
      }
      if (e.type === "shield" && dropShieldForDualWield) {
        return { ...e, equipped: false };
      }
      return e;
    });
  }

  return {
    nextEquipment: next,
    actionNote: `Equipped ${target.name} — swapping weapons in combat costs a Minor Action, not a free action.`,
    equippedNow: true,
  };
}

export function getKitAllowedGearUrls(kit: Kit | null | undefined, gender: "female" | "male") {
  const armorUrls = new Set<string>();
  const weaponUrls = new Set<string>();
  const shieldUrls = new Set<string>();
  let defaultArmorUrl: string | null = null;
  let defaultWeapon: { url: string; tint: PortraitTint } | null = null;
  let defaultShieldUrl: string | null = null;

  if (!kit) {
    return { armorUrls, weaponUrls, shieldUrls, defaultArmorUrl, defaultWeapon, defaultShieldUrl };
  }

  const normalized = normalizeEquipmentEquippedState(kit.equipment);
  for (const item of normalized) {
    if (item.type === "armor") {
      const url = resolveCanonicalArmorUrl(item.name, gender);
      if (url) {
        armorUrls.add(url);
        if (item.equipped || !defaultArmorUrl) defaultArmorUrl = url;
      }
    } else if (item.type === "weapon") {
      const res = resolveCanonicalWeapon(item.name);
      if (res) {
        weaponUrls.add(res.url);
        if (item.equipped || !defaultWeapon) {
          defaultWeapon = { url: res.url, tint: res.tint };
        }
      }
    } else if (item.type === "shield") {
      const url = resolveCanonicalShieldUrl(item.name);
      if (url) {
        shieldUrls.add(url);
        if (item.equipped || !defaultShieldUrl) defaultShieldUrl = url;
      }
    }
  }

  return { armorUrls, weaponUrls, shieldUrls, defaultArmorUrl, defaultWeapon, defaultShieldUrl };
}

function inferFallbackArmorUrl(item: Equipment, gender: "female" | "male"): string {
  const dr = item.dr ?? 0;
  if (dr <= 0) return canonicalArmorUrl("common_clothes", gender);
  if (dr <= 2) return canonicalArmorUrl("leather_armor", gender);
  return canonicalArmorUrl("steel_armor", gender);
}

const STALE_LEGACY_ASSET_RE =
  /\/character-layers\/(?:shared_parts\/armor\/|(?:[^/]+\/)?variants\/(?!eyes_))/i;

export function isLegacyPurgedPortraitUrl(url: string | null | undefined): boolean {
  return Boolean(url && STALE_LEGACY_ASSET_RE.test(url));
}

export function syncPortraitWithEquipment(
  portrait: PortraitConfig,
  equipment: Equipment[]
): PortraitConfig {
  const gender: "female" | "male" = portrait.baseCharacterId.endsWith("_male") ? "male" : "female";
  const normalized = normalizeEquipmentEquippedState(equipment);

  const equippedArmor = normalized.find((e) => e.type === "armor" && e.equipped);
  const equippedWeapons = normalized.filter(
    (e) => e.id !== "khajiit-claws" && e.type === "weapon" && e.equipped
  );
  const primaryWeapon = equippedWeapons[0];
  const secondaryWeapon = equippedWeapons[1];
  const equippedShield = normalized.find((e) => e.type === "shield" && e.equipped);

  const defaultClothesUrl = canonicalArmorUrl("common_clothes", gender);
  const nextArmorUrl = equippedArmor
    ? resolveCanonicalArmorUrl(equippedArmor.name, gender) ||
      inferFallbackArmorUrl(equippedArmor, gender) ||
      defaultClothesUrl
    : defaultClothesUrl;

  const resolvedWeapon = primaryWeapon ? resolveCanonicalWeapon(primaryWeapon.name) : null;
  const resolvedOffhand =
    !equippedShield &&
    primaryWeapon &&
    secondaryWeapon &&
    !isTwoHandedWeaponName(primaryWeapon.name) &&
    !isTwoHandedWeaponName(secondaryWeapon.name)
      ? resolveCanonicalWeapon(secondaryWeapon.name)
      : null;
  const nextShieldUrl = equippedShield ? resolveCanonicalShieldUrl(equippedShield.name) : null;

  return {
    ...portrait,
    slots: {
      ...portrait.slots,
      "13_armor_torso.png": nextArmorUrl,
      "01b_weapon_back.png": resolvedWeapon?.url ?? null,
      "01c_shield_back.png": nextShieldUrl,
    },
    weaponTint: resolvedWeapon?.tint,
    offhandWeaponUrl: resolvedOffhand?.url ?? null,
    offhandWeaponTint: resolvedOffhand?.tint,
  };
}

export function migratePortraitConfig(
  portrait: PortraitConfig,
  equipment: Equipment[] = []
): PortraitConfig {
  const gender: "female" | "male" = portrait.baseCharacterId.endsWith("_male") ? "male" : "female";
  const normalized = normalizeEquipmentEquippedState(equipment);
  const equippedArmor = normalized.find((e) => e.type === "armor" && e.equipped);
  const equippedWeapons = normalized.filter(
    (e) => e.id !== "khajiit-claws" && e.type === "weapon" && e.equipped
  );
  const primaryWeapon = equippedWeapons[0];
  const secondaryWeapon = equippedWeapons[1];
  const equippedShield = normalized.find((e) => e.type === "shield" && e.equipped);
  const defaultClothesUrl = canonicalArmorUrl("common_clothes", gender);

  let changed = false;
  const nextSlots: Record<string, string | null> = { ...portrait.slots };

  const currentArmor = nextSlots["13_armor_torso.png"];
  if (
    !currentArmor ||
    !currentArmor.startsWith("/character-layers/shared_parts/canonical_armor/") ||
    isLegacyPurgedPortraitUrl(currentArmor)
  ) {
    nextSlots["13_armor_torso.png"] = equippedArmor
      ? resolveCanonicalArmorUrl(equippedArmor.name, gender) ||
        inferFallbackArmorUrl(equippedArmor, gender) ||
        defaultClothesUrl
      : defaultClothesUrl;
    changed = true;
  }

  for (const [slotKey, slotVal] of Object.entries(nextSlots)) {
    if (slotKey === "13_armor_torso.png") continue;
    if (slotKey === "01b_weapon_back.png") {
      if (
        slotVal &&
        (!slotVal.startsWith("/character-layers/shared_parts/canonical_weapons/") ||
          isLegacyPurgedPortraitUrl(slotVal))
      ) {
        nextSlots[slotKey] = primaryWeapon ? resolveCanonicalWeapon(primaryWeapon.name)?.url ?? null : null;
        changed = true;
      }
      continue;
    }
    if (slotKey === "01c_shield_back.png") {
      if (
        slotVal &&
        (!slotVal.startsWith("/character-layers/shared_parts/canonical_shields/") ||
          isLegacyPurgedPortraitUrl(slotVal))
      ) {
        nextSlots[slotKey] = equippedShield ? resolveCanonicalShieldUrl(equippedShield.name) : null;
        changed = true;
      }
      continue;
    }
    if (slotKey === "15_hair_front.png" || slotKey === "02_hair_back.png") {
      // Preserve stale hair keys so portraitRenderer can recover the full matched pair cleanly
      continue;
    }
    if (isLegacyPurgedPortraitUrl(slotVal)) {
      nextSlots[slotKey] = null;
      changed = true;
    }
  }

  let offhandWeaponUrl = portrait.offhandWeaponUrl;
  let offhandWeaponTint = portrait.offhandWeaponTint;
  if (offhandWeaponUrl === undefined && portrait.autoSyncEquipment !== false && secondaryWeapon && !equippedShield) {
    if (primaryWeapon && !isTwoHandedWeaponName(primaryWeapon.name) && !isTwoHandedWeaponName(secondaryWeapon.name)) {
      const offResolved = resolveCanonicalWeapon(secondaryWeapon.name);
      if (offResolved) {
        offhandWeaponUrl = offResolved.url;
        offhandWeaponTint = offResolved.tint;
        changed = true;
      }
    }
  }

  if (!changed) {
    return portrait;
  }

  return {
    ...portrait,
    slots: nextSlots,
    offhandWeaponUrl,
    offhandWeaponTint,
  };
}
