// Checks for the creator's data and its artwork contract.
// Run: npm run test:creator
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';
import { skills } from '@/data/skills';
import { kits, STANDARD_ADVENTURERS_PACK, mergeWithStandardAdventurersPack } from '@/data/kits';
import { officialEquipment } from '@/data/equipment';
import { kitArtPath, skillArtPath } from '@/characters/creatorArt';
import {
  canonicalArmorUrl,
  isTwoHandedWeaponName,
  migratePortraitConfig,
  resolveCanonicalArmorUrl,
  resolveCanonicalShieldUrl,
  resolveCanonicalWeapon,
  syncPortraitWithEquipment,
  toggleEquipItem,
} from '@/lib/canonicalGear';
import {
  BACKDROP_OPTIONS,
  CHARACTER_PALETTES,
  RACE_ADAPTED_EXTRA_ASSETS,
  RELIEF_SLICE_SLOTS,
  SLOT_Z_DEPTH,
  TINT_PRESETS,
  buildDefaultPortraitConfig,
  buildUrlAnchorMap,
  cleanSlotDisplayLabel,
  findPairedHairBackUrl,
  getArgonianHornOverlayUrl,
  getBodyBuildModifier,
  getDefaultEarOrderForRace,
  getDefaultPaletteOptionsForRace,
  getHeadgearClearSlots,
  getRaceHeadgearFarOverlayUrl,
  getRaceStatureRig,
  randomizePortraitConfig,
  resolveRaceHeadgearAssetUrl,
  type PortraitCatalog,
} from '@/lib/portraitCatalog';
import { compileRenderPrompt } from '@/lib/renderSpecCompiler';
import {
  applyPaletteSmoothingToPixels,
  applyRootSeamBlend,
  buildClosedEyelidPixels,
  clipFaceMarkingsToEarlessMask,
  clipPixelsToAlphaMask,
  hexToRgb,
  hslToRgb,
  remapPixelsToColor,
  rgbToHsl,
  sampleHairRampFromPixels,
  sampleSkinRampFromPixels,
  splitEarRootAndTipPixels,
  splitKhajiitEarPixels,
  splitKhajiitFarHeadgearPixels,
} from '@/lib/portraitPalette';
import { buildDrawTasks } from '@/lib/portraitRenderer';
import {
  calculateMaxFP,
  calculateMaxHP,
  calculateTotalDR,
  getCharacterTier,
  getEquippedArmorResourceBonuses,
  getKhajiitClawDamage,
} from '@/utils/characterCalculations';
import { characterStorage } from '@/utils/characterStorage';
import { races } from '@/data/races';
import { standingStones } from '@/data/standingStones';
import { Character, Equipment, PortraitConfig } from '@/types/character';

let passed = 0;
const failures: string[] = [];

function check(label: string, condition: boolean, detail = '') {
  if (condition) passed++;
  else failures.push(`${label}${detail ? ` — ${detail}` : ''}`);
}

// --- the six kits ---------------------------------------------------------
{
  check('six starting kits', kits.length === 6, `${kits.length} kits`);

  const ids = new Set(kits.map((k) => k.id));
  check('kit ids are unique', ids.size === kits.length);

  const house = kits.filter((k) => k.house);
  check('three printed kits', kits.length - house.length === 3, `${house.length} house kits`);
  check('three house kits', house.length === 3, `${house.length} house kits`);

  for (const kit of kits) {
    check(`${kit.id} is named`, kit.name.length > 4);
    check(`${kit.id} says what it is for`, kit.description.length > 30);
    check(`${kit.id} has a weapon`, kit.equipment.some((e) => e.type === 'weapon'));
    check(`${kit.id} has armour`, kit.equipment.some((e) => e.type === 'armor' || e.type === 'shield'));
    check(`${kit.id} starts with gold`, kit.gold > 0, `${kit.gold}`);
    check(`${kit.id} has a pack`, kit.items.length > 0);

    for (const item of kit.equipment) {
      const official = officialEquipment.find((e) => e.name === item.name);
      check(`${kit.id} / ${item.name} is printed gear`, Boolean(official));
      if (!official) continue;
      // A kit has three wearable slots; the table also has `clothing`, and a
      // robe is worn in the armour slot. That is a mapping, not a mismatch.
      const matchesType = official.type === item.type || (official.type === 'clothing' && item.type === 'armor');
      check(`${kit.id} / ${item.name} type matches the table`, matchesType, `${item.type} vs ${official.type}`);
      check(
        `${kit.id} / ${item.name} numbers match the table`,
        official.damage === item.damage && official.dr === item.dr,
        `kit ${item.damage ?? `DR ${item.dr}`} vs table ${official.damage ?? `DR ${official.dr}`}`,
      );
    }
  }
}

// --- the artwork contract -------------------------------------------------
{
  const skillPaths = skills.map((s) => skillArtPath(s.id));
  const kitPaths = kits.map((k) => kitArtPath(k.id));

  check('one skill plate per skill', new Set(skillPaths).size === skills.length);
  check('one kit plate per kit', new Set(kitPaths).size === kits.length);
  check(
    'skill and kit filenames do not collide',
    new Set([...skillPaths, ...kitPaths]).size === skillPaths.length + kitPaths.length,
  );

  for (const path of [...skillPaths, ...kitPaths]) {
    check(`${path} is a jpg under images/`, /^\/images\/(skills|kits)\/[a-z-]+\.jpg$/.test(path), path);
  }

  // The ids in the brief and the ids in the data have to be the same list.
  const documented = new Set([...skillPaths, ...kitPaths]);
  check('nineteen plates in total', documented.size === 19, `${documented.size}`);

  // All thirteen skill plates are painted and shipped, and both the creator
  // and the character sheet bake the path in — so a rename has to fail here
  // rather than show up as an empty frame on a screen. The kits are still
  // being drawn, so they are deliberately not checked for existence.
  for (const path of skillPaths) {
    check(`${path} exists on disk`, existsSync(join(process.cwd(), 'public', path)), path);
  }
}

// --- canonical gear PNG coverage & equip rules -----------------------------
{
  const armorsAndClothing = officialEquipment.filter(
    (e) => e.type === 'armor' || e.type === 'clothing',
  );
  const shields = officialEquipment.filter((e) => e.type === 'shield');
  const weapons = officialEquipment.filter((e) => e.type === 'weapon');

  check('31 official armors & clothing entries', armorsAndClothing.length === 31, `${armorsAndClothing.length}`);
  check('9 official shield entries', shields.length === 9, `${shields.length}`);
  check('79 official weapon entries (incl. 4 Curved Blades)', weapons.length === 79, `${weapons.length}`);

  const curvedBlades = ['Blades Sword', 'Elsweyr Saber', "Alik'r Scimitar", 'Imga Longblade'];
  for (const name of curvedBlades) {
    const res = resolveCanonicalWeapon(name);
    check(
      `curved blade ${name} resolves to curved_blade (1H)`,
      res?.weaponClass === 'curved_blade' && res?.isTwoHanded === false,
      res ? `${res.weaponClass} (2H=${res.isTwoHanded})` : 'null',
    );
  }

  const dsword = resolveCanonicalWeapon('Daedric Sword');
  check('Daedric Sword resolves to daedric_blade (1H)', dsword?.weaponClass === 'daedric_blade' && !dsword?.isTwoHanded);
  const dgs = resolveCanonicalWeapon('Daedric Greatsword');
  check('Daedric Greatsword resolves to daedric_blade (2H)', dgs?.weaponClass === 'daedric_blade' && dgs?.isTwoHanded === true);
  const drs = resolveCanonicalWeapon('Dragonbone Sword');
  check('Dragonbone Sword resolves to dragonbone_blade (1H)', drs?.weaponClass === 'dragonbone_blade' && !drs?.isTwoHanded);
  const stf = resolveCanonicalWeapon('Staff of Fireballs');
  check('Staff of Fireballs resolves to staff (2H)', stf?.weaponClass === 'staff' && stf?.isTwoHanded === true);
  if (stf) {
    const stfDisk = join(process.cwd(), 'public', stf.url.replace(/^\//, ''));
    check('canonical weapon staff.png PNG exists', existsSync(stfDisk), stf.url);
  }

  for (const mandatory of ['Backpack', 'Bedroll', 'Waterskin', 'Tinderbox', 'Torch', 'Rations (Days)']) {
    check(
      `STANDARD_ADVENTURERS_PACK contains ${mandatory}`,
      STANDARD_ADVENTURERS_PACK.some((i) => i.name === mandatory),
    );
  }
  const mergedMage = mergeWithStandardAdventurersPack(kits.find((k) => k.id === 'mage')?.items || []);
  check('mergeWithStandardAdventurersPack includes Potion of Minor Magicka + 6 pack items', mergedMage.length === 7, `${mergedMage.length}`);

  const catalogRaw = readFileSync(join(process.cwd(), 'public/character-layers/catalog.json'), 'utf-8');
  const catalogJson = JSON.parse(catalogRaw);
  const expectedHeadgears = [
    { file: 'dragon_priest_mask.png', clearsBeard: true },
    { file: 'mage_hood.png', clearsBeard: false },
    { file: 'mythic_dawn_hood.png', clearsBeard: false },
    { file: 'imperial_helm.png', clearsBeard: false },
  ];
  for (const hg of expectedHeadgears) {
    const disk = join(process.cwd(), 'public/character-layers/shared_parts/headgear', hg.file);
    check(`headgear ${hg.file} exists on disk`, existsSync(disk), disk);
    const allVars = (catalogJson.characters || []).flatMap((c: { variants?: unknown[] }) => c.variants || []);
    const matched = allVars.find((v: { layers?: Record<string, string> }) => v.layers?.['16_headgear_horns.png']?.endsWith(hg.file));
    check(
      `headgear ${hg.file} registered in catalog.json with clearSlots`,
      Boolean(matched && Array.isArray(matched.clearSlots) && matched.clearSlots.includes('15_hair_front.png') && matched.clearSlots.includes('02_hair_back.png') && (!hg.clearsBeard || matched.clearSlots.includes('11_facial_hair.png'))),
    );
  }

  const studioSrc = readFileSync(join(process.cwd(), 'src/components/character/AppearanceStudio.tsx'), 'utf-8');
  const catalogSrc = readFileSync(join(process.cwd(), 'src/lib/portraitCatalog.ts'), 'utf-8');
  const allTintNames = Object.values(TINT_PRESETS).flat().map((p) => p.name);
  for (const banned of ['Fel Emerald', 'Paladin', 'Valkyrie', 'Cyberpunk', 'Corsair', 'Hist-Guard', 'Hist-Speaker']) {
    check(`no "${banned}" in catalog.json`, !catalogRaw.includes(banned));
    check(`no "${banned}" in AppearanceStudio.tsx`, !studioSrc.includes(banned));
    check(`no "${banned}" in portraitCatalog.ts`, !catalogSrc.includes(banned));
    check(`no "${banned}" in TINT_PRESETS`, !allTintNames.some((n) => n.includes(banned)));
  }

  for (const item of armorsAndClothing) {
    for (const gender of ['female', 'male'] as const) {
      const url = resolveCanonicalArmorUrl(item.name, gender);
      check(`canonical armor ${item.name} (${gender}) resolves`, Boolean(url));
      if (url) {
        const diskPath = join(process.cwd(), 'public', url.replace(/^\//, ''));
        check(`canonical armor ${item.name} (${gender}) PNG exists`, existsSync(diskPath), url);
      }
    }
  }

  for (const item of shields) {
    const url = resolveCanonicalShieldUrl(item.name);
    check(`canonical shield ${item.name} resolves`, Boolean(url));
    if (url) {
      const diskPath = join(process.cwd(), 'public', url.replace(/^\//, ''));
      check(`canonical shield ${item.name} PNG exists`, existsSync(diskPath), url);
    }
  }

  for (const item of weapons) {
    const res = resolveCanonicalWeapon(item.name);
    check(`canonical weapon ${item.name} resolves`, Boolean(res));
    if (res) {
      const diskPath = join(process.cwd(), 'public', res.url.replace(/^\//, ''));
      check(`canonical weapon ${item.name} (${res.weaponClass}) PNG exists`, existsSync(diskPath), res.url);
    }
  }

  const warriorStone = standingStones[0];
  const carriedTwoArmors: Equipment[] = [
    { id: 'steel', name: 'Steel Armor', type: 'armor', dr: 3, equipped: true },
    { id: 'daedric', name: 'Daedric Armor', type: 'armor', dr: 6, equipped: false },
  ];
  check(
    'calculateTotalDR counts only equipped armor',
    calculateTotalDR(carriedTwoArmors, warriorStone) === 3,
    `${calculateTotalDR(carriedTwoArmors, warriorStone)}`,
  );

  const equipSwap = toggleEquipItem(carriedTwoArmors, 'daedric');
  check('toggleEquipItem swaps active armor cleanly', equipSwap.equippedNow && !equipSwap.nextEquipment[0].equipped && equipSwap.nextEquipment[1].equipped);
  check(
    'calculateTotalDR updates after armor swap',
    calculateTotalDR(equipSwap.nextEquipment, warriorStone) === 6,
    `${calculateTotalDR(equipSwap.nextEquipment, warriorStone)}`,
  );

  const twoHandVsShield: Equipment[] = [
    { id: 'sw', name: 'Steel Sword', type: 'weapon', damage: 6, equipped: true },
    { id: 'sh', name: 'Steel Shield', type: 'shield', dr: 2, equipped: true },
    { id: 'gs', name: 'Steel Greatsword', type: 'weapon', damage: 9, equipped: false },
  ];
  const after2H = toggleEquipItem(twoHandVsShield, 'gs').nextEquipment;
  check(
    'equipping 2H weapon unequips 1H weapon and shield',
    after2H.find((e) => e.id === 'gs')?.equipped === true &&
      after2H.find((e) => e.id === 'sw')?.equipped === false &&
      after2H.find((e) => e.id === 'sh')?.equipped === false,
  );

  // --- Player's Guide tier ladder & characterStorage parity ----------------
  const tierCases: Array<[number, string]> = [
    [0, 'Novice'],
    [2, 'Novice'],
    [3, 'Apprentice'],
    [5, 'Apprentice'],
    [6, 'Adept'],
    [8, 'Adept'],
    [9, 'Expert'],
    [14, 'Expert'],
    [15, 'Master'],
    [24, 'Master'],
    [25, 'Mythic'],
  ];
  for (const [ap, expected] of tierCases) {
    check(`getCharacterTier(${ap}) === ${expected}`, getCharacterTier(ap) === expected, getCharacterTier(ap));
    check(
      `characterStorage.getCharacterTier(${ap}) matches calculations`,
      characterStorage.getCharacterTier(ap) === expected,
      characterStorage.getCharacterTier(ap),
    );
  }
  check('Khajiit claws at 25 AP (Mythic) === 6', getKhajiitClawDamage(25) === 6);

  // --- Equipped armor Max HP / Max FP bonuses -----------------------------
  const nordRace = races.find((r) => r.id === 'nord') ?? races[0];
  const mageStone = standingStones.find((s) => s.id === 'mage') ?? standingStones[0];
  const stats = warriorStone.baseStats;
  const baseHP = calculateMaxHP(stats, warriorStone, nordRace, []);
  const baseFP = calculateMaxFP(stats, warriorStone, nordRace, []);
  const mageBaseFP = calculateMaxFP(mageStone.baseStats, mageStone, nordRace, []);

  const noviceRobes: Equipment[] = [
    { id: 'nr', name: 'Novice Robes', type: 'armor', dr: 0, description: 'Magicka Font: +2 to your maximum FP', equipped: true },
  ];
  check('Novice Robes gives +2 FP without double-counting', getEquippedArmorResourceBonuses(noviceRobes).fp === 2);
  check(
    'calculateMaxFP adds +2 for equipped Novice Robes (standard stone)',
    calculateMaxFP(stats, warriorStone, nordRace, [], { equipment: noviceRobes } as Character) === baseFP + 2,
  );
  check(
    'calculateMaxFP adds +2 for equipped Novice Robes (Mage stone)',
    calculateMaxFP(mageStone.baseStats, mageStone, nordRace, [], { equipment: noviceRobes } as Character) === mageBaseFP + 2,
  );

  const studdedPlusEnch: Equipment[] = [
    {
      id: 'st',
      name: 'Studded Armor',
      type: 'armor',
      dr: 1,
      description: 'Reinforced: +1 max HP',
      enchantment: { name: 'Fortify Health', description: '+2 max HP', charges: 1, maxCharges: 1, chargeCost: 1 },
      equipped: true,
    },
    { id: 'el', name: 'Elven Armor', type: 'armor', dr: 2, description: 'Moon-Blessed: +1 max FP', equipped: false },
  ];
  check(
    'calculateMaxHP adds equipped Studded + enchantment (+3 HP) and ignores stowed Elven Armor',
    calculateMaxHP(stats, warriorStone, nordRace, [], { equipment: studdedPlusEnch } as Character) === baseHP + 3,
  );
  check(
    'calculateMaxFP ignores stowed Elven Armor',
    calculateMaxFP(stats, warriorStone, nordRace, [], { equipment: studdedPlusEnch } as Character) === baseFP,
  );

  // --- Common clothes fallback, dual-wield offhand, & legacy migration ----
  const basePortrait: PortraitConfig = {
    baseCharacterId: 'redguard_male',
    slots: { '13_armor_torso.png': canonicalArmorUrl('leather_armor', 'male') },
    tints: {
      skin: { hueRotate: 0, saturate: 100, brightness: 100 },
      hair: { hueRotate: 0, saturate: 100, brightness: 100 },
      eyes: { hueRotate: 0, saturate: 100, brightness: 100 },
      warpaint: { hueRotate: 0, saturate: 100, brightness: 100 },
      gear: { hueRotate: 0, saturate: 100, brightness: 100 },
      cloak: { hueRotate: 0, saturate: 100, brightness: 100 },
    },
  };
  const noArmorSynced = syncPortraitWithEquipment(basePortrait, []);
  check(
    'unequipped all armor defaults portrait torso to common_clothes (not null)',
    noArmorSynced.slots['13_armor_torso.png'] === canonicalArmorUrl('common_clothes', 'male'),
    String(noArmorSynced.slots['13_armor_torso.png']),
  );

  const stalePortrait: PortraitConfig = {
    ...basePortrait,
    slots: {
      '13_armor_torso.png': '/character-layers/shared_parts/armor/mage_robes.png',
      '01b_weapon_back.png': '/character-layers/variants/pack_1/sword.png',
    },
  };
  const migrated = migratePortraitConfig(stalePortrait, []);
  check(
    'migratePortraitConfig heals purged legacy armor URL to common_clothes',
    migrated.slots['13_armor_torso.png'] === canonicalArmorUrl('common_clothes', 'male'),
  );
  check(
    'migratePortraitConfig clears dead /variants/pack_ weapon URL when no weapon equipped',
    migrated.slots['01b_weapon_back.png'] === null,
  );

  const perCharLegacyPortrait: PortraitConfig = {
    ...basePortrait,
    baseCharacterId: 'nord_female',
    slots: {
      '13_armor_torso.png': '/character-layers/nord_female/variants/imperial_legion/13_armor_torso.png',
      '15_hair_front.png': '/character-layers/nord_female/variants/imperial_legion/15_hair_front.png',
      '02_hair_back.png': '/character-layers/nord_female/variants/imperial_legion/02_hair_back.png',
      '08_eyes.png': '/character-layers/nord_female/variants/eyes_aedric_gold/08_eyes.png',
    },
  };
  const migratedNord = migratePortraitConfig(perCharLegacyPortrait, [
    { id: 'steel', name: 'Steel Armor', type: 'armor', dr: 3, equipped: true },
  ]);
  check(
    'migratePortraitConfig heals per-character legacy variant armor path to equipped Steel Armor',
    migratedNord.slots['13_armor_torso.png'] === canonicalArmorUrl('steel_armor', 'female'),
    String(migratedNord.slots['13_armor_torso.png']),
  );
  check(
    'migratePortraitConfig preserves valid eyes_* variant URL',
    migratedNord.slots['08_eyes.png'] === '/character-layers/nord_female/variants/eyes_aedric_gold/08_eyes.png',
  );
  check(
    'migratePortraitConfig preserves stale hair keys for paired portraitRenderer recovery',
    migratedNord.slots['15_hair_front.png'] === '/character-layers/nord_female/variants/imperial_legion/15_hair_front.png' &&
      migratedNord.slots['02_hair_back.png'] === '/character-layers/nord_female/variants/imperial_legion/02_hair_back.png',
  );

  const dualWieldGear: Equipment[] = [
    { id: 'scim', name: "Alik'r Scimitar", type: 'weapon', damage: 6, equipped: true },
    { id: 'dag', name: 'Steel Dagger', type: 'weapon', damage: 5, equipped: true },
  ];
  const dualSynced = syncPortraitWithEquipment(basePortrait, dualWieldGear);
  check(
    'dual-wielding two 1H weapons sets offhandWeaponUrl to dagger.png',
    Boolean(dualSynced.offhandWeaponUrl?.endsWith('/dagger.png')),
    String(dualSynced.offhandWeaponUrl),
  );

  // --- Lore artifacts & faction armor aliases -----------------------------
  const artifactCases: Array<[string, string, boolean]> = [
    ['Umbra', 'greatsword', true],
    ['Wuuthrad', 'battleaxe', true],
    ["Mehrunes' Razor", 'dagger', false],
    ['Dawnbreaker', 'sword', false],
    ['Chillrend', 'sword', false],
    ['Wabbajack', 'staff', true],
    ['Volendrung', 'warhammer', true],
    ['Zephyr', 'bow', true],
    ['Alchemical Blade', 'curved_blade', false],
    ['Bloodskal Blade', 'greatsword', true],
    ['Ebony Blade', 'curved_blade', true],
  ];
  for (const [name, expectedClass, expected2H] of artifactCases) {
    const resolved = resolveCanonicalWeapon(name);
    check(
      `artifact ${name} resolves to ${expectedClass}`,
      resolved?.weaponClass === expectedClass &&
        resolved?.isTwoHanded === expected2H &&
        isTwoHandedWeaponName(name) === expected2H,
    );
  }

  for (const armorName of [
    'Nightingale Armor',
    'Shrouded Armor',
    'Thieves Guild Armor',
    'Royal Vampire Armor',
    'Dawnguard Heavy Armor',
    'Ancient Nord Armor',
    'Wolf Armor',
    'Stormcloak Cuirass',
    'Archmage Robes',
  ]) {
    check(`faction armor alias "${armorName}" resolves`, Boolean(resolveCanonicalArmorUrl(armorName, 'male')));
  }

  // --- Catalog tucked bases & headgear clearSlots -----------------------
  const parsedCatalog = JSON.parse(catalogRaw) as PortraitCatalog;
  for (const ch of parsedCatalog.characters) {
    if (ch.earOverlayUrl) {
      check(`${ch.id} has baseTuckedUrl`, Boolean(ch.baseTuckedUrl));
      if (ch.baseTuckedUrl) {
        const diskPath = join(process.cwd(), 'public', ch.baseTuckedUrl.replace(/^\//, ''));
        check(`${ch.id} baseTuckedUrl PNG exists`, existsSync(diskPath), ch.baseTuckedUrl);
      }
    }
  }
  const fullHgKeys = [
    'horned_helm',
    'imperial_helm',
    'mage_hood',
    'mythic_dawn_hood',
    'dragon_priest_mask',
    'thieves_hood',
    'shrouded_cowl',
    'nightingale_hood',
    'dawnguard_helm',
  ];
  for (const key of fullHgKeys) {
    const found = parsedCatalog.characters
      .flatMap((c) => c.variants)
      .find((v) => v.layers['16_headgear_horns.png']?.includes(key));
    check(
      `headgear "${key}" includes 12_earring_ears.png in clearSlots`,
      Boolean(found && found.clearSlots.includes('12_earring_ears.png')),
    );
  }
  for (const key of ['dragon_priest_mask', 'shrouded_cowl', 'nightingale_hood']) {
    const found = parsedCatalog.characters
      .flatMap((c) => c.variants)
      .find((v) => v.layers['16_headgear_horns.png']?.includes(`${key}.png`));
    check(
      `masked headgear "${key}" includes 11_facial_hair.png in clearSlots`,
      Boolean(found && found.clearSlots.includes('11_facial_hair.png')),
    );
  }
  for (const openKey of ['eyepatch', 'laurel_wreath']) {
    const found = parsedCatalog.characters
      .flatMap((c) => c.variants)
      .find((v) => v.layers['16_headgear_horns.png']?.includes(`${openKey}.png`));
    check(
      `open accessory "${openKey}" preserves hair & ears (empty clearSlots)`,
      Boolean(found && found.clearSlots.length === 0),
    );
  }

  // --- Appearance expansion option counts -------------------------------
  const uniqueSlotUrls = (charId: string, slotKey: string) => {
    const ch = parsedCatalog.characters.find((c) => c.id === charId);
    const urls = new Set<string>();
    if (!ch) return urls;
    const baseUrl = ch.baseLayers[slotKey];
    if (baseUrl && !baseUrl.endsWith('/empty.png')) urls.add(baseUrl);
    for (const v of ch.variants) {
      const u = v.layers[slotKey];
      if (u && !u.endsWith('/empty.png')) urls.add(u);
    }
    return urls;
  };

  check('nord_female has >= 16 hair styles', uniqueSlotUrls('nord_female', '15_hair_front.png').size >= 16);
  check('nord_male has >= 16 hair styles', uniqueSlotUrls('nord_male', '15_hair_front.png').size >= 16);
  for (const beastId of ['khajiit_female', 'khajiit_male', 'argonian_female', 'argonian_male']) {
    check(`${beastId} has >= 6 unique manes/crests`, uniqueSlotUrls(beastId, '15_hair_front.png').size >= 6);
  }
  check('nord_male has >= 12 beards', uniqueSlotUrls('nord_male', '11_facial_hair.png').size >= 12);
  check('nord_female has >= 6 eyebrows', uniqueSlotUrls('nord_female', '09_eyebrows.png').size >= 6);
  check('nord_male has >= 6 eyebrows', uniqueSlotUrls('nord_male', '09_eyebrows.png').size >= 6);
  check('nord_female has >= 12 face markings/scars', uniqueSlotUrls('nord_female', '10_face_markings.png').size >= 12);
  check('nord_female has >= 6 body markings', uniqueSlotUrls('nord_female', '04_body_markings.png').size >= 6);
  check('nord_female has >= 6 earrings', uniqueSlotUrls('nord_female', '12_earring_ears.png').size >= 6);
  check('khajiit_female has >= 6 re-anchored earrings', uniqueSlotUrls('khajiit_female', '12_earring_ears.png').size >= 6);
  check('khajiit_male has >= 6 re-anchored earrings', uniqueSlotUrls('khajiit_male', '12_earring_ears.png').size >= 6);
  check('nord_female has >= 10 cloaks', uniqueSlotUrls('nord_female', '14_cloak_mantle.png').size >= 10);
  check('nord_male has >= 10 cloaks', uniqueSlotUrls('nord_male', '14_cloak_mantle.png').size >= 10);
  check('khajiit_female has >= 10 cloaks', uniqueSlotUrls('khajiit_female', '14_cloak_mantle.png').size >= 10);
  check('nord_female has >= 19 headgears/accessories', uniqueSlotUrls('nord_female', '16_headgear_horns.png').size >= 19);
  for (const ch of parsedCatalog.characters) {
    check(`${ch.id} has >= 12 eye styles`, uniqueSlotUrls(ch.id, '08_eyes.png').size >= 12);
  }
  check('BACKDROP_OPTIONS has 10 presets', BACKDROP_OPTIONS.length === 10, `${BACKDROP_OPTIONS.length}`);
  check('TINT_PRESETS skin >= 14', TINT_PRESETS.skin.length >= 14, `${TINT_PRESETS.skin.length}`);
  check('TINT_PRESETS hair >= 16', TINT_PRESETS.hair.length >= 16, `${TINT_PRESETS.hair.length}`);
  check('TINT_PRESETS eyes >= 10', TINT_PRESETS.eyes.length >= 10, `${TINT_PRESETS.eyes.length}`);
  check('TINT_PRESETS warpaint >= 10', TINT_PRESETS.warpaint.length >= 10, `${TINT_PRESETS.warpaint.length}`);
  check('TINT_PRESETS gear >= 10', TINT_PRESETS.gear.length >= 10, `${TINT_PRESETS.gear.length}`);
  check('TINT_PRESETS cloak >= 10', TINT_PRESETS.cloak.length >= 10, `${TINT_PRESETS.cloak.length}`);
  check(
    'cleanSlotDisplayLabel keeps "Skyrim Storm-Grey Eyes" intact without trailing hyphen',
    cleanSlotDisplayLabel('08_eyes.png', 'Skyrim Storm-Grey Eyes') === 'Skyrim Storm-Grey Eyes',
    cleanSlotDisplayLabel('08_eyes.png', 'Skyrim Storm-Grey Eyes'),
  );
  check(
    'cleanSlotDisplayLabel keeps "Black Marsh Ram Horns" intact',
    cleanSlotDisplayLabel('15_hair_front.png', 'Black Marsh Ram Horns') === 'Black Marsh Ram Horns',
    cleanSlotDisplayLabel('15_hair_front.png', 'Black Marsh Ram Horns'),
  );

  // --- Palette choosing, skin-matching & seam-smoothing engine -----------
  const emeraldRgb = hexToRgb('#3a944a');
  check('hexToRgb parses #3a944a cleanly', Boolean(emeraldRgb && emeraldRgb[0] === 58 && emeraldRgb[1] === 148 && emeraldRgb[2] === 74));
  if (emeraldRgb) {
    const [eh, es, el] = rgbToHsl(emeraldRgb[0], emeraldRgb[1], emeraldRgb[2]);
    const roundRgb = hslToRgb(eh, es, el);
    check(
      'rgbToHsl / hslToRgb roundtrip preserves color within +-2 RGB',
      Math.abs(roundRgb[0] - emeraldRgb[0]) <= 2 &&
        Math.abs(roundRgb[1] - emeraldRgb[1]) <= 2 &&
        Math.abs(roundRgb[2] - emeraldRgb[2]) <= 2,
      roundRgb.join(','),
    );
  }

  // Synthetic 20x20 emerald face buffer in face sampling box
  const sw = 20;
  const sh = 20;
  const faceBuf = new Uint8ClampedArray(sw * sh * 4);
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const idx = (y * sw + x) * 4;
      faceBuf[idx] = 52;
      faceBuf[idx + 1] = 152;
      faceBuf[idx + 2] = 74;
      faceBuf[idx + 3] = 255;
    }
  }
  const sampledRamp = sampleSkinRampFromPixels(faceBuf, sw, sh);
  check(
    'sampleSkinRampFromPixels extracts green Argonian hue (~115-150deg) & saturation',
    sampledRamp.h >= 115 && sampledRamp.h <= 155 && sampledRamp.g > sampledRamp.r && sampledRamp.g > sampledRamp.b,
    `h=${sampledRamp.h.toFixed(1)} rgb=${sampledRamp.r},${sampledRamp.g},${sampledRamp.b}`,
  );

  // Remap test: teal frill, grey cheek barb, warm brown horn, dark ink outline
  const crestBuf = new Uint8ClampedArray(16 * 4);
  const setPx = (buf: Uint8ClampedArray, pIdx: number, r: number, g: number, b: number, a = 255) => {
    buf[pIdx * 4] = r;
    buf[pIdx * 4 + 1] = g;
    buf[pIdx * 4 + 2] = b;
    buf[pIdx * 4 + 3] = a;
  };
  setPx(crestBuf, 0, 56, 155, 165); // teal dorsal fin webbing
  setPx(crestBuf, 1, 130, 148, 162); // grey-blue cheek gill frill
  setPx(crestBuf, 2, 162, 118, 72); // warm brown horn
  setPx(crestBuf, 3, 18, 14, 14); // dark ink outline
  const remapped = remapPixelsToColor(crestBuf, sampledRamp.hex, {
    preserveAccents: true,
    matchSkinRamp: sampledRamp,
  });
  check(
    'skin-matched teal dorsal fin becomes green-dominant matching face scales',
    remapped[1] > remapped[0] && remapped[1] > remapped[2],
    `rgb=${remapped[0]},${remapped[1]},${remapped[2]}`,
  );
  check(
    'skin-matched cool grey cheek frill adopts green skin pigment',
    remapped[5] > remapped[4] + 15 && remapped[5] > remapped[6] + 15,
    `rgb=${remapped[4]},${remapped[5]},${remapped[6]}`,
  );
  check(
    'warm brown horn preserves warm horn hue (r > b) under matchSkinRamp',
    remapped[8] > remapped[10] + 15,
    `rgb=${remapped[8]},${remapped[9]},${remapped[10]}`,
  );
  check(
    'dark pixel-art ink outline stays dark (<= 30 lum)',
    remapped[12] < 30 && remapped[13] < 30 && remapped[14] < 30,
    `rgb=${remapped[12]},${remapped[13]},${remapped[14]}`,
  );

  // Seam blend test: 20x20 sprite where x=0..9 overlaps transparent head (outer tip) and x=10..15 overlaps green head
  const seamBase = new Uint8ClampedArray(sw * sh * 4);
  const seamLayer = new Uint8ClampedArray(sw * sh * 4);
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      if (x >= 10 && x <= 18 && y >= 2 && y <= 17) {
        setPx(seamBase, y * sw + x, 48, 148, 68);
      }
      if (x >= 2 && x <= 14 && y >= 5 && y <= 14) {
        setPx(seamLayer, y * sw + x, 136, 148, 160);
      }
    }
  }
  const blended = applyRootSeamBlend(seamLayer, seamBase, sw, sh, 0.9, { isBeastCrest: true });
  const rootIdx = (10 * sw + 13) * 4;
  const tipIdx = (10 * sw + 4) * 4;
  check(
    'applyRootSeamBlend shifts overlapping root pixel toward underlying green skin while preserving outer tip',
    blended[rootIdx + 1] > seamLayer[rootIdx + 1] - 10 &&
      blended[rootIdx] < seamLayer[rootIdx] &&
      blended[tipIdx] === seamLayer[tipIdx] &&
      blended[tipIdx + 1] === seamLayer[tipIdx + 1],
    `root=${blended[rootIdx]},${blended[rootIdx + 1]},${blended[rootIdx + 2]} tip=${blended[tipIdx]},${blended[tipIdx + 1]},${blended[tipIdx + 2]}`,
  );

  // Palette smoothing test: tame harsh hyper-saturated neon spike toward moderate ambient saturation
  const neonBuf = new Uint8ClampedArray(4);
  neonBuf[0] = 255;
  neonBuf[1] = 0;
  neonBuf[2] = 0;
  neonBuf[3] = 255;
  const smoothed = applyPaletteSmoothingToPixels(neonBuf, 1.0, [58, 92, 68]);
  const [, smoothS] = rgbToHsl(smoothed[0], smoothed[1], smoothed[2]);
  check('applyPaletteSmoothingToPixels damps extreme neon saturation (< 0.85)', smoothS < 0.85, `s=${smoothS.toFixed(2)}`);

  check('CHARACTER_PALETTES has >= 12 Tamriel palettes', CHARACTER_PALETTES.length >= 12, `${CHARACTER_PALETTES.length}`);
  check(
    'getDefaultPaletteOptionsForRace keeps natural crest colors for Argonian by default with gentle seam blend',
    (() => {
      const argDefaults = getDefaultPaletteOptionsForRace('argonian_male');
      return (
        argDefaults.matchHairToSkin === false &&
        (argDefaults.seamBlend ?? 0) <= 30 &&
        getDefaultPaletteOptionsForRace('nord_female').matchHairToSkin === false
      );
    })(),
  );
  const argChar = parsedCatalog.characters.find((c) => c.id === 'argonian_male');
  if (argChar) {
    const argAnchorMap = parsedCatalog.characters.reduce<Record<string, { char: typeof argChar; labels: Record<string, string> }>>(
      (acc, c) => {
        Object.entries(c.baseLayers).forEach(([sk, u]) => {
          if (!acc[u]) acc[u] = { char: c, labels: {} };
          if (c.baseSlotLabels?.[sk]) acc[u].labels[sk] = c.baseSlotLabels[sk];
        });
        return acc;
      },
      {},
    );
    const argTasks = buildDrawTasks(
      { ...basePortrait, baseCharacterId: 'argonian_male', slots: { ...argChar.baseLayers } },
      parsedCatalog,
      argAnchorMap,
      argChar,
      false,
    );
    const bodyTask = argTasks.find((t) => t.slotKey === '03_body_head_base.png');
    check(
      'buildDrawTasks assigns tintGroup="skin" to 03_body_head_base.png',
      bodyTask?.tintGroup === 'skin',
      String(bodyTask?.tintGroup),
    );
  }
  const paletteSrc = readFileSync(join(process.cwd(), 'src/lib/portraitPalette.ts'), 'utf-8');
  for (const pal of CHARACTER_PALETTES) {
    check(`palette ${pal.id} has 4 valid hex swatches`, pal.swatches.every((hx) => Boolean(hexToRgb(hx))));
  }
  for (const banned of ['Fel Emerald', 'Paladin', 'Valkyrie', 'Cyberpunk', 'Corsair', 'Hist-Guard', 'Hist-Speaker']) {
    check(`no "${banned}" in portraitPalette.ts`, !paletteSrc.includes(banned));
    check(
      `no "${banned}" in CHARACTER_PALETTES`,
      !CHARACTER_PALETTES.some((p) => p.name.includes(banned) || p.description.includes(banned)),
    );
  }

  check(
    'RELIEF_SLICE_SLOTS excludes 15_hair_front.png so front hair casts no horizontal seam over back hair',
    !RELIEF_SLICE_SLOTS.has('15_hair_front.png'),
  );
  const sampleHairFront = '/character-layers/shared_parts/hair/female_warrior_front.png';
  check(
    'findPairedHairBackUrl pairs female_warrior_front -> female_warrior_back',
    findPairedHairBackUrl(parsedCatalog, sampleHairFront) === '/character-layers/shared_parts/hair/female_warrior_back.png',
    String(findPairedHairBackUrl(parsedCatalog, sampleHairFront)),
  );
  const sampleBeastFront = '/character-layers/shared_parts/beast/khajiit_male_mane_f.png';
  check(
    'findPairedHairBackUrl pairs beast front mane -> back mane',
    findPairedHairBackUrl(parsedCatalog, sampleBeastFront) === '/character-layers/shared_parts/beast/khajiit_male_mane_b.png',
    String(findPairedHairBackUrl(parsedCatalog, sampleBeastFront)),
  );

  // Adversarial regression tests: eyesMode eyelid protection, warm hair match, randomize reset, ear order, isArgonianCrest
  const peachBase = new Uint8ClampedArray(4 * 4 * 4);
  for (let p = 0; p < 16; p++) setPx(peachBase, p, 212, 162, 142);
  const rawPeachRamp = sampleSkinRampFromPixels(peachBase, 4, 4);

  const eyeW = 12;
  const eyeH = 4;
  const eyeBuf = new Uint8ClampedArray(eyeW * eyeH * 4);
  const eyeAt = (x: number, y: number, r: number, g: number, b: number) => setPx(eyeBuf, y * eyeW + x, r, g, b);
  eyeAt(0, 1, 215, 165, 145); // upper lid skin (outside eye slit)
  eyeAt(1, 1, 242, 242, 246); // left sclera
  eyeAt(2, 1, 70, 128, 196);  // blue iris
  eyeAt(3, 1, 108, 72, 48);   // warm brown iris inside eye slit
  eyeAt(4, 1, 12, 14, 18);    // dark pupil
  eyeAt(5, 1, 242, 242, 246); // right sclera
  eyeAt(8, 3, 210, 160, 140); // lower lid skin (outside eye slit)

  const eyeDefaultSkin = remapPixelsToColor(eyeBuf, '#22d3ee', {
    eyesMode: true,
    rawSkinRamp: rawPeachRamp,
    width: eyeW,
    height: eyeH,
  });
  const lidTopIdx = (1 * eyeW + 0) * 4;
  const lidBotIdx = (3 * eyeW + 8) * 4;
  const irisBlueIdx = (1 * eyeW + 2) * 4;
  const irisBrownIdx = (1 * eyeW + 3) * 4;
  const scleraIdx = (1 * eyeW + 1) * 4;
  const pupilIdx = (1 * eyeW + 4) * 4;
  check(
    'eyesMode preserves outer eyelid skin intact when no skin override is applied',
    eyeDefaultSkin[lidTopIdx] === 215 &&
      eyeDefaultSkin[lidTopIdx + 1] === 165 &&
      eyeDefaultSkin[lidTopIdx + 2] === 145 &&
      eyeDefaultSkin[lidBotIdx] === 210 &&
      eyeDefaultSkin[lidBotIdx + 1] === 160 &&
      eyeDefaultSkin[lidBotIdx + 2] === 140,
    `top=${eyeDefaultSkin[lidTopIdx]},${eyeDefaultSkin[lidTopIdx + 1]},${eyeDefaultSkin[lidTopIdx + 2]}`,
  );
  check(
    'eyesMode remaps blue and sclera-flanked irises to cyan while protecting sclera and pupil',
    eyeDefaultSkin[irisBlueIdx + 1] > eyeDefaultSkin[irisBlueIdx] + 35 &&
      eyeDefaultSkin[irisBlueIdx + 2] > eyeDefaultSkin[irisBlueIdx] + 35 &&
      eyeDefaultSkin[irisBrownIdx + 1] > eyeDefaultSkin[irisBrownIdx] + 35 &&
      eyeDefaultSkin[scleraIdx] >= 240 &&
      eyeDefaultSkin[pupilIdx] <= 20,
    `blue=${eyeDefaultSkin[irisBlueIdx]},${eyeDefaultSkin[irisBlueIdx + 1]},${eyeDefaultSkin[irisBlueIdx + 2]}`,
  );

  const eyePaleSkin = remapPixelsToColor(eyeBuf, '#ef4444', {
    eyesMode: true,
    rawSkinRamp: rawPeachRamp,
    skinOverrideHex: '#e8e8ee',
    width: eyeW,
    height: eyeH,
  });
  check(
    'eyesMode syncs eyelid skin to skinOverrideHex instead of red eye pigment',
    Math.abs(eyePaleSkin[lidTopIdx] - eyePaleSkin[lidTopIdx + 2]) < 20 &&
      eyePaleSkin[irisBlueIdx] > eyePaleSkin[irisBlueIdx + 1] + 40,
    `lid=${eyePaleSkin[lidTopIdx]},${eyePaleSkin[lidTopIdx + 1]},${eyePaleSkin[lidTopIdx + 2]}`,
  );

  const warmHairBuf = new Uint8ClampedArray(4);
  setPx(warmHairBuf, 0, 212, 172, 82);
  const recoloredWarmHair = remapPixelsToColor(warmHairBuf, '#2d7a47', {
    preserveAccents: false,
    matchSkinRamp: sampledRamp,
  });
  check(
    'warm blonde hair/fur recolors to green skin when preserveAccents is false',
    recoloredWarmHair[1] > recoloredWarmHair[0] + 10 && recoloredWarmHair[1] > recoloredWarmHair[2] + 10,
    `rgb=${recoloredWarmHair[0]},${recoloredWarmHair[1]},${recoloredWarmHair[2]}`,
  );

  check(
    'getDefaultEarOrderForRace returns under for human/argonian races and over for elves/orc/khajiit',
    getDefaultEarOrderForRace('breton') === 'under' &&
      getDefaultEarOrderForRace('nord') === 'under' &&
      getDefaultEarOrderForRace('highelf') === 'over' &&
      getDefaultEarOrderForRace('khajiit') === 'over',
  );

  const bretonChar = parsedCatalog.characters.find((c) => c.id === 'breton_female');
  const khajiitChar = parsedCatalog.characters.find((c) => c.id === 'khajiit_male');
  if (bretonChar && khajiitChar && argChar) {
    const lockedSeed: PortraitConfig = {
      ...basePortrait,
      baseCharacterId: 'breton_female',
      slots: { ...bretonChar.baseLayers },
      paletteOptions: {
        matchHairToSkin: true,
        seamBlend: 65,
        paletteSmoothing: 40,
        presetId: 'volkihar_bloodmoon',
        groupColors: { hair: '#18181f', skin: '#e8e8ee' },
        hairAccentHex: '#ff0000',
        harmonizeHex: '#3b5d82',
      },
    };
    const randomized = randomizePortraitConfig(parsedCatalog, bretonChar, lockedSeed, false, false, null);
    check(
      'randomizePortraitConfig clears stale preset/groupColors while preserving sliders & skin-match toggle',
      randomized.paletteOptions?.presetId === undefined &&
        Object.keys(randomized.paletteOptions?.groupColors || {}).length === 0 &&
        randomized.paletteOptions?.hairAccentHex === undefined &&
        randomized.paletteOptions?.harmonizeHex === undefined &&
        randomized.paletteOptions?.matchHairToSkin === true &&
        randomized.paletteOptions?.seamBlend === 65 &&
        randomized.paletteOptions?.paletteSmoothing === 40,
    );

    const anchorMapAll = parsedCatalog.characters.reduce<Record<string, { char: typeof argChar; labels: Record<string, string> }>>(
      (acc, c) => {
        Object.entries(c.baseLayers).forEach(([sk, u]) => {
          if (!acc[u]) acc[u] = { char: c, labels: {} };
          if (c.baseSlotLabels?.[sk]) acc[u].labels[sk] = c.baseSlotLabels[sk];
        });
        c.variants.forEach((v) => {
          Object.entries(v.layers).forEach(([sk, u]) => {
            if (u && !acc[u]) acc[u] = { char: c, labels: {} };
          });
        });
        return acc;
      },
      {},
    );
    const argTasks2 = buildDrawTasks(
      { ...basePortrait, baseCharacterId: 'argonian_male', slots: { ...argChar.baseLayers } },
      parsedCatalog,
      anchorMapAll,
      argChar,
      false,
    );
    const khajTasks2 = buildDrawTasks(
      { ...basePortrait, baseCharacterId: 'khajiit_male', slots: { ...khajiitChar.baseLayers } },
      parsedCatalog,
      anchorMapAll,
      khajiitChar,
      false,
    );
    check(
      'buildDrawTasks marks isArgonianCrest true only on Argonian crests and false on Khajiit manes',
      argTasks2.find((t) => t.slotKey === '15_hair_front.png')?.isArgonianCrest === true &&
        khajTasks2.find((t) => t.slotKey === '15_hair_front.png')?.isArgonianCrest === false,
    );

    // Unified front/back hair pairing & nudge sync tests
    const orphanBackTasks = buildDrawTasks(
      {
        ...basePortrait,
        baseCharacterId: 'breton_female',
        slots: {
          ...bretonChar.baseLayers,
          '15_hair_front.png': null,
          '02_hair_back.png': '/character-layers/shared_parts/hair/female_mage_back.png',
        },
      },
      parsedCatalog,
      anchorMapAll,
      bretonChar,
      false,
    );
    check(
      'buildDrawTasks omits orphan 02_hair_back.png when front hair is None',
      !orphanBackTasks.some((t) => t.slotKey === '02_hair_back.png'),
    );

    const mismatchedBackTasks = buildDrawTasks(
      {
        ...basePortrait,
        baseCharacterId: 'breton_female',
        slots: {
          ...bretonChar.baseLayers,
          '15_hair_front.png': '/character-layers/shared_parts/hair/female_warrior_front.png',
          '02_hair_back.png': '/character-layers/shared_parts/hair/female_mage_back.png',
        },
        slotOffsets: {
          '15_hair_front.png': { dx: 4, dy: -6 },
        },
      },
      parsedCatalog,
      anchorMapAll,
      bretonChar,
      false,
    );
    const pairedFrontTask = mismatchedBackTasks.find((t) => t.slotKey === '15_hair_front.png');
    const pairedBackTask = mismatchedBackTasks.find((t) => t.slotKey === '02_hair_back.png');
    check(
      'buildDrawTasks locks 02_hair_back.png to 15_hair_front.png pair and inherits nudge offset',
      pairedBackTask?.url === '/character-layers/shared_parts/hair/female_warrior_back.png' &&
        pairedBackTask?.dx === pairedFrontTask?.dx &&
        pairedBackTask?.dy === pairedFrontTask?.dy,
      `${pairedBackTask?.url} (${pairedBackTask?.dx},${pairedBackTask?.dy}) vs (${pairedFrontTask?.dx},${pairedFrontTask?.dy})`,
    );

    // Unified hair/brow/beard color sync tests across jet black, silver-white, and copper
    const blondeBeardBuf = new Uint8ClampedArray(4);
    setPx(blondeBeardBuf, 0, 218, 178, 86);
    const makeHairSample = (r: number, g: number, b: number) => {
      const buf = new Uint8ClampedArray(4 * 4);
      for (let i = 0; i < 4; i++) setPx(buf, i, r, g, b);
      return sampleHairRampFromPixels(buf, 2, 2);
    };
    const blackRamp = makeHairSample(26, 26, 34);
    const blackBeard = remapPixelsToColor(blondeBeardBuf, blackRamp.hex, { hairMatchMode: true, matchSkinRamp: blackRamp });
    const [, , blackL] = rgbToHsl(blackBeard[0], blackBeard[1], blackBeard[2]);
    check(
      'hairMatchMode shifts yellow-blonde beard cleanly to jet black matching dark hair',
      blackL < 0.30,
      `l=${blackL.toFixed(2)} rgb=${blackBeard[0]},${blackBeard[1]},${blackBeard[2]}`,
    );

    const silverRamp = makeHairSample(212, 222, 232);
    const silverBeard = remapPixelsToColor(blondeBeardBuf, silverRamp.hex, { hairMatchMode: true, matchSkinRamp: silverRamp });
    const [, , silverL] = rgbToHsl(silverBeard[0], silverBeard[1], silverBeard[2]);
    const silverChroma = Math.max(silverBeard[0], silverBeard[1], silverBeard[2]) - Math.min(silverBeard[0], silverBeard[1], silverBeard[2]);
    check(
      'hairMatchMode shifts blonde beard cleanly to luminous silver-white',
      silverL > 0.65 && silverChroma < 30,
      `l=${silverL.toFixed(2)} chroma=${silverChroma} rgb=${silverBeard[0]},${silverBeard[1]},${silverBeard[2]}`,
    );

    const copperRamp = makeHairSample(182, 74, 38);
    const copperBeard = remapPixelsToColor(blondeBeardBuf, copperRamp.hex, { hairMatchMode: true, matchSkinRamp: copperRamp });
    check(
      'hairMatchMode shifts blonde beard cleanly to rich copper auburn',
      copperBeard[0] > copperBeard[1] + 25 && copperBeard[0] > copperBeard[2] + 50,
      `rgb=${copperBeard[0]},${copperBeard[1]},${copperBeard[2]}`,
    );

    const studioSrc = readFileSync(join(process.cwd(), 'src/components/character/AppearanceStudio.tsx'), 'utf-8');
    check(
      'AppearanceStudio excludes separate 02_hair_back.png selector from Hair tab',
      studioSrc.includes('slotKey !== "02_hair_back.png"'),
    );

    // Adaptive hairMatchMode dark-beard lift & light-beard darken + closed-eyelid blink regression tests
    const boxedBeardBuf = new Uint8ClampedArray(4 * 4);
    setPx(boxedBeardBuf, 0, 8, 8, 8);
    setPx(boxedBeardBuf, 1, 20, 24, 28);
    setPx(boxedBeardBuf, 2, 36, 42, 50);
    setPx(boxedBeardBuf, 3, 68, 74, 84);
    const boxedGold = remapPixelsToColor(boxedBeardBuf, '#d6ae52', { hairMatchMode: true });
    const [, , inkL] = rgbToHsl(boxedGold[0], boxedGold[1], boxedGold[2]);
    const [, , shadowL] = rgbToHsl(boxedGold[4], boxedGold[5], boxedGold[6]);
    const [, , midL] = rgbToHsl(boxedGold[8], boxedGold[9], boxedGold[10]);
    check(
      'hairMatchMode lifts dark boxed_redguard beard cleanly to golden blonde without black banding while preserving ink outlines',
      inkL < 0.08 &&
        shadowL > 0.25 &&
        boxedGold[4] > boxedGold[6] + 35 &&
        midL > 0.25 &&
        boxedGold[8] > boxedGold[10] + 35,
      `inkL=${inkL.toFixed(2)} shadowL=${shadowL.toFixed(2)} rgb1=${boxedGold[4]},${boxedGold[5]},${boxedGold[6]} midL=${midL.toFixed(2)} rgb2=${boxedGold[8]},${boxedGold[9]},${boxedGold[10]}`,
    );

    const greyBeardBuf = new Uint8ClampedArray(4 * 4);
    setPx(greyBeardBuf, 0, 10, 10, 10);
    setPx(greyBeardBuf, 1, 155, 160, 168);
    setPx(greyBeardBuf, 2, 188, 194, 202);
    setPx(greyBeardBuf, 3, 225, 230, 236);
    const blackGreybeard = remapPixelsToColor(greyBeardBuf, '#1f232b', { hairMatchMode: true });
    const [, , gbMidL] = rgbToHsl(blackGreybeard[8], blackGreybeard[9], blackGreybeard[10]);
    check(
      'hairMatchMode darkens bright greybeard buffer cleanly to Raven Black without washed-out light grey midtones',
      gbMidL < 0.26,
      `gbMidL=${gbMidL.toFixed(2)} rgb=${blackGreybeard[8]},${blackGreybeard[9]},${blackGreybeard[10]}`,
    );

    const eyeW = 20;
    const eyeH = 12;
    const openEyeBuf = new Uint8ClampedArray(eyeW * eyeH * 4);
    for (let y = 2; y <= 10; y++) {
      for (let x = 3; x <= 16; x++) {
        const idx = y * eyeW + x;
        setPx(openEyeBuf, idx, 235, 220, 110, 255);
      }
    }
    const [sH, sS, sL] = rgbToHsl(168, 162, 78);
    const skinRampSynthetic = { h: sH, s: sS, l: sL, r: 168, g: 162, b: 78, hex: '#a8a24e' };
    const closedLidBuf = buildClosedEyelidPixels(openEyeBuf, eyeW, eyeH, skinRampSynthetic);
    let alphaPreserved = true;
    for (let i = 3; i < openEyeBuf.length; i += 4) {
      if (closedLidBuf[i] !== openEyeBuf[i]) {
        alphaPreserved = false;
        break;
      }
    }
    // y=4 inside [2..10] -> yNorm = 2/8 = 0.25 (upper lid); y=8 inside [2..10] -> yNorm = 6/8 = 0.75 (lash crease)
    const upperIdx = (4 * eyeW + 10) * 4;
    const lashIdx = (8 * eyeW + 10) * 4;
    const [upperH, , upperL] = rgbToHsl(closedLidBuf[upperIdx], closedLidBuf[upperIdx + 1], closedLidBuf[upperIdx + 2]);
    const [, , lashL] = rgbToHsl(closedLidBuf[lashIdx], closedLidBuf[lashIdx + 1], closedLidBuf[lashIdx + 2]);
    check(
      'buildClosedEyelidPixels preserves exact alpha mask, matches skin upper lid, and draws dark closed lash crease',
      alphaPreserved && Math.abs(upperH - sH) < 12 && upperL > 0.30 && lashL < 0.16,
      `alpha=${alphaPreserved} upperH=${upperH.toFixed(1)} vs sH=${sH.toFixed(1)} upperL=${upperL.toFixed(2)} lashL=${lashL.toFixed(2)}`,
    );

    const nordEntry = parsedCatalog.characters.find((c) => c.id === 'nord_female') || parsedCatalog.characters[0];
    const basePromptCfg = buildDefaultPortraitConfig(nordEntry);
    const swatchSpec = compileRenderPrompt({
      portrait: {
        ...basePromptCfg,
        paletteOptions: {
          ...basePromptCfg.paletteOptions,
          groupColors: {
            ...(basePromptCfg.paletteOptions?.groupColors || {}),
            skin: '#6b422d',
          },
        },
      },
      catalog: parsedCatalog,
    });
    check(
      'compileRenderPrompt reflects Color Studio Redguard Nickel (Deep) skin swatch (#6b422d)',
      swatchSpec.prompt.includes('rich deep umber skin') &&
        !swatchSpec.prompt.includes('fair pale ivory skin'),
      swatchSpec.prompt.slice(0, 220),
    );

    const customHexSpec = compileRenderPrompt({
      portrait: {
        ...basePromptCfg,
        paletteOptions: {
          ...basePromptCfg.paletteOptions,
          groupColors: {
            ...(basePromptCfg.paletteOptions?.groupColors || {}),
            skin: '#445566',
          },
        },
      },
      catalog: parsedCatalog,
    });
    check(
      'compileRenderPrompt falls back to custom skin tone wording for arbitrary groupColors.skin hex',
      customHexSpec.prompt.includes('custom skin tone matching reference'),
      customHexSpec.prompt.slice(0, 220),
    );

    const auroraSpec = compileRenderPrompt({
      portrait: {
        ...basePromptCfg,
        backdropStyle: 'aurora',
      },
      catalog: parsedCatalog,
    });
    check(
      'compileRenderPrompt describes newer aurora backdropStyle cleanly',
      auroraSpec.prompt.includes('Sovngarde aurora'),
      auroraSpec.prompt.slice(0, 220),
    );

    const clipW = 4;
    const clipH = 4;
    const clipMask = new Uint8ClampedArray(clipW * clipH * 4);
    const clipLayer = new Uint8ClampedArray(clipW * clipH * 4);
    setPx(clipMask, 1 * clipW + 1, 180, 140, 120, 255);
    setPx(clipLayer, 1 * clipW + 1, 20, 200, 220, 255);
    setPx(clipLayer, 0 * clipW + 0, 20, 200, 220, 255); // outside base mask -> must clear
    const clippedDirect = clipPixelsToAlphaMask(clipLayer, clipMask, clipW, clipH);
    const clippedShifted = clipPixelsToAlphaMask(clipLayer, clipMask, clipW, clipH, 1, 1, 0, 0); // (0,0)+1=(1,1) inside mask
    check(
      'clipPixelsToAlphaMask preserves inside-body markings, zeros outside pixels, and honors alignment shifts',
      clippedDirect[(1 * clipW + 1) * 4 + 3] === 255 &&
        clippedDirect[3] === 0 &&
        clippedShifted[3] === 255 &&
        clippedShifted[(1 * clipW + 1) * 4 + 3] === 0,
      `in=${clippedDirect[(1 * clipW + 1) * 4 + 3]} out=${clippedDirect[3]} shiftIn=${clippedShifted[3]} shiftOut=${clippedShifted[(1 * clipW + 1) * 4 + 3]}`,
    );

    const updatedArgMale = parsedCatalog.characters.find((c) => c.id === 'argonian_male');
    const updatedArgFem = parsedCatalog.characters.find((c) => c.id === 'argonian_female');
    check(
      'argonian_male & argonian_female eye anchors align at (480, 430) for zero-drift shared headgear & warpaint',
      updatedArgMale?.anchor.eyeX === 480 &&
        updatedArgMale?.anchor.eyeY === 430 &&
        updatedArgFem?.anchor.eyeX === 480 &&
        updatedArgFem?.anchor.eyeY === 430,
      `M=(${updatedArgMale?.anchor.eyeX},${updatedArgMale?.anchor.eyeY}) F=(${updatedArgFem?.anchor.eyeX},${updatedArgFem?.anchor.eyeY})`,
    );

    check(
      'SLOT_Z_DEPTH renders Orc tusks (07_tusks_whiskers.png) above facial hair (11_facial_hair.png)',
      SLOT_Z_DEPTH['07_tusks_whiskers.png'] > SLOT_Z_DEPTH['11_facial_hair.png'],
      `tusks=${SLOT_Z_DEPTH['07_tusks_whiskers.png']} beard=${SLOT_Z_DEPTH['11_facial_hair.png']}`,
    );

    for (const hgName of ['antlers.png', 'valkyrie_circlet.png', 'ice_crown.png', 'royal_diadem.png', 'eyepatch.png']) {
      const argClear = getHeadgearClearSlots(
        parsedCatalog,
        `/character-layers/shared_parts/headgear/${hgName}`,
        'argonian',
      );
      check(
        `getHeadgearClearSlots preserves Argonian horns under ${hgName}`,
        argClear.length === 0,
        `clear=${JSON.stringify(argClear)}`,
      );
    }
    for (const helmName of ['dawnguard_helm.png', 'horned_helm.png']) {
      const helmClear = getHeadgearClearSlots(
        parsedCatalog,
        `/character-layers/shared_parts/headgear/${helmName}`,
        'argonian',
      );
      check(
        `getHeadgearClearSlots still clears conflicting slots for enclosed ${helmName}`,
        helmClear.includes('15_hair_front.png'),
        `clear=${JSON.stringify(helmClear)}`,
      );
    }

    const fullAnchorMap = buildUrlAnchorMap(parsedCatalog);
    if (updatedArgMale) {
      const valkTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(updatedArgMale),
          slots: {
            ...updatedArgMale.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/valkyrie_circlet.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        updatedArgMale,
        false,
      );
      const valkFar = valkTasks.find((t) => t.slotKey === '16_headgear_horns.png' && t.depthSlice === 'hg_far_wing');
      const valkFront = valkTasks.find((t) => t.slotKey === '16_headgear_horns.png' && t.depthSlice === 'hg_front_body');
      const valkCrest = valkTasks.find((t) => t.slotKey === '15_hair_front.png' && !t.url.endsWith('_horns.png'));
      const valkArch = valkTasks.find((t) => t.slotKey === '15_hair_front.png' && t.url.endsWith('_horns.png'));
      check(
        'buildDrawTasks layers Argonian valkyrie circlet with tucked far wing (-0.5), visible crown (4), crest (3.5), and real *_horns.png overlay (4.15)',
        valkFar?.zDepth === -0.5 &&
          valkFront?.zDepth === 4 &&
          valkCrest?.zDepth === 3.5 &&
          valkArch?.zDepth === 4.15 &&
          !valkArch?.depthSlice,
        `far=${valkFar?.zDepth} front=${valkFront?.zDepth} crest=${valkCrest?.zDepth} arch=${valkArch?.zDepth} url=${valkArch?.url}`,
      );

      for (const hgName of ['ice_crown.png', 'royal_diadem.png', 'bone_crown.png', 'sapphire_circlet.png']) {
        const tasks = buildDrawTasks(
          {
            ...buildDefaultPortraitConfig(updatedArgMale),
            slots: {
              ...updatedArgMale.baseLayers,
              '16_headgear_horns.png': `/character-layers/shared_parts/headgear/${hgName}`,
            },
          },
          parsedCatalog,
          fullAnchorMap,
          updatedArgMale,
          false,
        );
        const hgTask = tasks.find((t) => t.slotKey === '16_headgear_horns.png');
        const archTask = tasks.find((t) => t.slotKey === '15_hair_front.png' && t.url.endsWith('_horns.png'));
        const expectedUrl =
          hgName === 'ice_crown.png'
            ? '/character-layers/shared_parts/headgear/ice_crown_argonian.png'
            : hgName === 'bone_crown.png'
            ? '/character-layers/shared_parts/headgear/bone_crown_argonian.png'
            : `/character-layers/shared_parts/headgear/${hgName}`;
        check(
          `buildDrawTasks puts Argonian ${hgName} (${expectedUrl}) at z=4 with real *_horns.png overlay at z=4.15`,
          hgTask?.zDepth === 4 &&
            hgTask?.url === expectedUrl &&
            archTask?.zDepth === 4.15 &&
            !archTask?.depthSlice,
          `hg=${hgTask?.zDepth} url=${hgTask?.url} arch=${archTask?.zDepth}`,
        );
      }

      const argHornedTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(updatedArgMale),
          slots: {
            ...updatedArgMale.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/horned_helm.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        updatedArgMale,
        false,
      );
      const argFarHorn = argHornedTasks.find(
        (t) => t.slotKey === '16_headgear_horns.png' && t.url.endsWith('/horned_helm_beast_far.png'),
      );
      const argFrontHorn = argHornedTasks.find(
        (t) => t.slotKey === '16_headgear_horns.png' && t.url.endsWith('/horned_helm_beast.png'),
      );
      check(
        'buildDrawTasks routes Argonian horned_helm to horned_helm_beast_far (-0.5) + horned_helm_beast (4)',
        argFarHorn?.zDepth === -0.5 && argFrontHorn?.zDepth === 4 && !argFrontHorn?.depthSlice,
        `far=${argFarHorn?.zDepth} front=${argFrontHorn?.zDepth}`,
      );

      const argDawnTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(updatedArgMale),
          slots: {
            ...updatedArgMale.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/dawnguard_helm.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        updatedArgMale,
        false,
      );
      const argDawnTask = argDawnTasks.find((t) => t.slotKey === '16_headgear_horns.png');
      check(
        'buildDrawTasks routes Argonian dawnguard_helm to dawnguard_helm_argonian at z=4',
        argDawnTask?.zDepth === 4 &&
          argDawnTask?.url.endsWith('/dawnguard_helm_argonian.png') &&
          !argDawnTask?.depthSlice,
        `z=${argDawnTask?.zDepth} url=${argDawnTask?.url}`,
      );

      const eyePatchTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(updatedArgMale),
          slots: {
            ...updatedArgMale.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/eyepatch.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        updatedArgMale,
        false,
      );
      const eyePatchTask = eyePatchTasks.find((t) => t.slotKey === '16_headgear_horns.png');
      const eyePatchArch = eyePatchTasks.find((t) => t.url.endsWith('_horns.png'));
      check(
        'buildDrawTasks keeps Argonian eyepatch at z=4 without horn overlay',
        eyePatchTask?.zDepth === 4 && !eyePatchArch,
        `eyepatchZ=${eyePatchTask?.zDepth} hasArch=${Boolean(eyePatchArch)}`,
      );
    }

    const khajFemChar = parsedCatalog.characters.find((c) => c.id === 'khajiit_female');
    if (khajFemChar) {
      const khajTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(khajFemChar),
          earLayerOrder: 'over',
          slots: {
            ...khajFemChar.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/valkyrie_circlet.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        khajFemChar,
        false,
      );
      const earFar = khajTasks.find((t) => t.slotKey === '03b_ears.png' && t.depthSlice === 'ear_far');
      const earNear = khajTasks.find((t) => t.slotKey === '03b_ears.png' && t.depthSlice === 'ear_near');
      const hgFar = khajTasks.find((t) => t.slotKey === '16_headgear_horns.png' && t.depthSlice === 'hg_far_wing');
      const hgFront = khajTasks.find((t) => t.slotKey === '16_headgear_horns.png' && t.depthSlice === 'hg_front_body');
      check(
        'buildDrawTasks splits Khajiit ears and valkyrie circlet into far/near 3D slices',
        earFar?.zDepth === 3.3 &&
          earNear?.zDepth === 3.6 &&
          hgFar?.zDepth === -0.5 &&
          hgFront?.zDepth === 4,
        `earFar=${earFar?.zDepth} earNear=${earNear?.zDepth} hgFar=${hgFar?.zDepth} hgFront=${hgFront?.zDepth}`,
      );
    }

    for (const raceCharId of ['highelf_female', 'woodelf_female', 'darkelf_female', 'orc_female']) {
      const elfChar = parsedCatalog.characters.find((c) => c.id === raceCharId);
      if (!elfChar) continue;
      const overTasks = buildDrawTasks(
        { ...buildDefaultPortraitConfig(elfChar), earLayerOrder: 'over' },
        parsedCatalog,
        fullAnchorMap,
        elfChar,
        false,
      );
      const underTasks = buildDrawTasks(
        { ...buildDefaultPortraitConfig(elfChar), earLayerOrder: 'under' },
        parsedCatalog,
        fullAnchorMap,
        elfChar,
        false,
      );
      const rootTask = overTasks.find((t) => t.slotKey === '03b_ears.png' && t.depthSlice === 'ear_root');
      const tipTask = overTasks.find((t) => t.slotKey === '03b_ears.png' && t.depthSlice === 'ear_tip');
      const underEarTasks = underTasks.filter((t) => t.slotKey === '03b_ears.png');
      check(
        `buildDrawTasks splits ${raceCharId} ears into ear_root (3.3) and ear_tip (3.6) only in over mode`,
        rootTask?.zDepth === 3.3 &&
          tipTask?.zDepth === 3.6 &&
          underEarTasks.length === 1 &&
          underEarTasks[0].zDepth === 3.3 &&
          !underEarTasks[0].depthSlice,
        `root=${rootTask?.zDepth} tip=${tipTask?.zDepth} underLen=${underEarTasks.length}`,
      );
    }

    // Pure pixel tests for earless face marking clipping and 3D complementary splits
    const fmW = 4;
    const fmH = 4;
    const fmFaceMask = new Uint8ClampedArray(fmW * fmH * 4);
    const fmEarMask = new Uint8ClampedArray(fmW * fmH * 4);
    const fmLayer = new Uint8ClampedArray(fmW * fmH * 4);
    setPx(fmFaceMask, 1 * fmW + 1, 180, 140, 120, 255);
    setPx(fmFaceMask, 1 * fmW + 2, 180, 140, 120, 255);
    setPx(fmEarMask, 1 * fmW + 2, 180, 140, 120, 255);
    setPx(fmLayer, 1 * fmW + 1, 200, 30, 30, 255);
    setPx(fmLayer, 1 * fmW + 2, 200, 30, 30, 255);
    const fmClipped = clipFaceMarkingsToEarlessMask(fmLayer, fmFaceMask, fmEarMask, fmW, fmH);
    check(
      'clipFaceMarkingsToEarlessMask preserves face markings inside skull and removes warpaint overlapping ears',
      fmClipped[(1 * fmW + 1) * 4 + 3] === 255 && fmClipped[(1 * fmW + 2) * 4 + 3] === 0,
      `faceAlpha=${fmClipped[(1 * fmW + 1) * 4 + 3]} earAlpha=${fmClipped[(1 * fmW + 2) * 4 + 3]}`,
    );

    const spW = 30;
    const spH = 6;
    const tuckedMask = new Uint8ClampedArray(spW * spH * 4);
    const earMask = new Uint8ClampedArray(spW * spH * 4);
    setPx(tuckedMask, 3 * spW + 20, 180, 140, 120, 255);
    for (let x = 2; x <= 20; x++) {
      setPx(earMask, 3 * spW + x, 190, 150, 130, 255);
    }
    const earRootPx = splitEarRootAndTipPixels(earMask, tuckedMask, spW, spH, 'ear_root', 12);
    const earTipPx = splitEarRootAndTipPixels(earMask, tuckedMask, spW, spH, 'ear_tip', 12);
    let overlapCount = 0;
    let gapCount = 0;
    for (let x = 2; x <= 20; x++) {
      const ra = earRootPx[(3 * spW + x) * 4 + 3] > 0;
      const ta = earTipPx[(3 * spW + x) * 4 + 3] > 0;
      if (ra && ta) overlapCount++;
      if (!ra && !ta) gapCount++;
    }
    check(
      'splitEarRootAndTipPixels partitions ear pixels into exact root (dist<=12) and tip (dist>12) with 0 overlap or gap',
      overlapCount === 0 &&
        gapCount === 0 &&
        earRootPx[(3 * spW + 8) * 4 + 3] === 255 &&
        earTipPx[(3 * spW + 7) * 4 + 3] === 255,
      `overlap=${overlapCount} gap=${gapCount} x8Root=${earRootPx[(3 * spW + 8) * 4 + 3]} x7Tip=${earTipPx[(3 * spW + 7) * 4 + 3]}`,
    );

    const kW = 764;
    const kH = 350;
    const kEar = new Uint8ClampedArray(kW * kH * 4);
    setPx(kEar, 200 * kW + 250, 210, 180, 140, 255); // near ear
    setPx(kEar, 200 * kW + 540, 210, 180, 140, 255); // far ear
    const kNear = splitKhajiitEarPixels(kEar, kW, kH, 'ear_near', 450);
    const kFar = splitKhajiitEarPixels(kEar, kW, kH, 'ear_far', 450);
    check(
      'splitKhajiitEarPixels cleanly separates near ear (x<450) from far ear (x>=450)',
      kNear[(200 * kW + 250) * 4 + 3] === 255 &&
        kNear[(200 * kW + 540) * 4 + 3] === 0 &&
        kFar[(200 * kW + 540) * 4 + 3] === 255 &&
        kFar[(200 * kW + 250) * 4 + 3] === 0,
      `near=${kNear[(200 * kW + 250) * 4 + 3]} far=${kFar[(200 * kW + 540) * 4 + 3]}`,
    );

    const kHg = new Uint8ClampedArray(kW * kH * 4);
    setPx(kHg, 180 * kW + 520, 220, 220, 230, 255); // far wing upper (x>=493, y<292)
    setPx(kHg, 320 * kW + 545, 220, 220, 230, 255); // winged_circlet extra feather pocket (x>=540, y<326)
    setPx(kHg, 330 * kW + 220, 220, 220, 230, 255); // near wing / front band
    const wFar = splitKhajiitFarHeadgearPixels(kHg, kW, kH, '/character-layers/shared_parts/headgear/winged_circlet.png', 'hg_far_wing');
    const wFront = splitKhajiitFarHeadgearPixels(kHg, kW, kH, '/character-layers/shared_parts/headgear/winged_circlet.png', 'hg_front_body');
    const vFar = splitKhajiitFarHeadgearPixels(kHg, kW, kH, '/character-layers/shared_parts/headgear/valkyrie_circlet.png', 'hg_far_wing');
    check(
      'splitKhajiitFarHeadgearPixels separates far wing (with winged_circlet feather pocket) from front brow band without overlap',
      wFar[(180 * kW + 520) * 4 + 3] === 255 &&
        wFar[(320 * kW + 545) * 4 + 3] === 255 &&
        wFar[(330 * kW + 220) * 4 + 3] === 0 &&
        wFront[(330 * kW + 220) * 4 + 3] === 255 &&
        wFront[(180 * kW + 520) * 4 + 3] === 0 &&
        vFar[(320 * kW + 545) * 4 + 3] === 0,
      `wFarUpper=${wFar[(180 * kW + 520) * 4 + 3]} wFarPocket=${wFar[(320 * kW + 545) * 4 + 3]} vPocket=${vFar[(320 * kW + 545) * 4 + 3]}`,
    );

    const orcMaleTusksPath = join(
      process.cwd(),
      'public/character-layers/shared_parts/tusks/orc_male.png',
    );
    const orcMaleTusksBuf = existsSync(orcMaleTusksPath) ? readFileSync(orcMaleTusksPath) : null;
    const orcMaleTusksW = orcMaleTusksBuf ? orcMaleTusksBuf.readUInt32BE(16) : 0;
    const orcMaleTusksH = orcMaleTusksBuf ? orcMaleTusksBuf.readUInt32BE(20) : 0;
    check(
      'public/character-layers/shared_parts/tusks/orc_male.png exists at 764x1024 with full extracted tusk artwork',
      Boolean(orcMaleTusksBuf && orcMaleTusksBuf.length > 2000 && orcMaleTusksW === 764 && orcMaleTusksH === 1024),
      `size=${orcMaleTusksBuf?.length ?? 0} dims=${orcMaleTusksW}x${orcMaleTusksH}`,
    );

    // Race-adapted headgear + Argonian horn overlay URL resolution tests
    check(
      'resolveRaceHeadgearAssetUrl resolves beast horned_helm and Argonian dawnguard_helm cleanly',
      resolveRaceHeadgearAssetUrl('/character-layers/shared_parts/headgear/horned_helm.png', 'argonian').endsWith(
        '/horned_helm_beast.png',
      ) &&
        resolveRaceHeadgearAssetUrl('/character-layers/shared_parts/headgear/horned_helm.png', 'khajiit').endsWith(
          '/horned_helm_beast.png',
        ) &&
        resolveRaceHeadgearAssetUrl('/character-layers/shared_parts/headgear/horned_helm.png', 'nord').endsWith(
          '/horned_helm.png',
        ) &&
        resolveRaceHeadgearAssetUrl('/character-layers/shared_parts/headgear/dawnguard_helm.png', 'argonian').endsWith(
          '/dawnguard_helm_argonian.png',
        ) &&
        resolveRaceHeadgearAssetUrl('/character-layers/shared_parts/headgear/dawnguard_helm.png', 'khajiit').endsWith(
          '/dawnguard_helm.png',
        ) &&
        getRaceHeadgearFarOverlayUrl('/character-layers/shared_parts/headgear/horned_helm.png', 'khajiit')?.endsWith(
          '/horned_helm_beast_far.png',
        ) === true &&
        getRaceHeadgearFarOverlayUrl('/character-layers/shared_parts/headgear/horned_helm.png', 'nord') === null &&
        getArgonianHornOverlayUrl('/character-layers/shared_parts/beast/argonian_female_horns_f.png')?.endsWith(
          '/argonian_female_horns_horns.png',
        ) === true &&
        getArgonianHornOverlayUrl('/character-layers/shared_parts/beast/argonian_male_spikes_f.png') === null,
    );

    // Argonian sclera-less reptile eye recolor test (skipEyelidSkinMask: true)
    const argEyePx = new Uint8ClampedArray(4);
    argEyePx[0] = 60;
    argEyePx[1] = 175;
    argEyePx[2] = 95;
    argEyePx[3] = 255; // green iris matching green reptile skin hue
    const rawGreenSkin = sampleSkinRampFromPixels(
      (() => {
        const b = new Uint8ClampedArray(4);
        b[0] = 52;
        b[1] = 160;
        b[2] = 85;
        b[3] = 255;
        return b;
      })(),
      1,
      1,
    );
    const argRecoloredEye = remapPixelsToColor(argEyePx, '#38bdf8', {
      eyesMode: true,
      skipEyelidSkinMask: true,
      rawSkinRamp: rawGreenSkin,
      width: 1,
      height: 1,
    });
    const [reEyeH] = rgbToHsl(argRecoloredEye[0], argRecoloredEye[1], argRecoloredEye[2]);
    check(
      'remapPixelsToColor with skipEyelidSkinMask recolors green Argonian reptile iris to ice blue instead of treating it as eyelid skin',
      reEyeH >= 180 && reEyeH <= 220,
      `hue=${reEyeH.toFixed(1)} rgb=${argRecoloredEye[0]},${argRecoloredEye[1]},${argRecoloredEye[2]}`,
    );

    // Cross-race Human hair on Argonian wearing open crown must NOT emit *_horns.png overlay
    if (updatedArgMale) {
      const crossHairTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(updatedArgMale),
          unlockAllRaces: true,
          slots: {
            ...updatedArgMale.baseLayers,
            '15_hair_front.png': '/character-layers/shared_parts/hair/male_warrior_front.png',
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/valkyrie_circlet.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        updatedArgMale,
        false,
      );
      const hasFalseArch = crossHairTasks.some((t) => t.url.endsWith('_horns.png'));
      check(
        'buildDrawTasks does NOT emit *_horns.png on Argonian wearing cross-race human hair',
        !hasFalseArch,
        `hasArch=${hasFalseArch}`,
      );
    }

    // High Elf / Mer sclera-less golden iris recolors to ice blue uniformly when skipEyelidSkinMask is true
    const merGoldEye = new Uint8ClampedArray(4);
    setPx(merGoldEye, 0, 212, 168, 52, 255);
    const rawGoldSkin = sampleSkinRampFromPixels(
      (() => {
        const b = new Uint8ClampedArray(4);
        setPx(b, 0, 208, 174, 68, 255);
        return b;
      })(),
      1,
      1,
    );
    const merRecolored = remapPixelsToColor(merGoldEye, '#38bdf8', {
      eyesMode: true,
      skipEyelidSkinMask: true,
      rawSkinRamp: rawGoldSkin,
      width: 1,
      height: 1,
    });
    const [merH] = rgbToHsl(merRecolored[0], merRecolored[1], merRecolored[2]);
    check(
      'remapPixelsToColor with skipEyelidSkinMask uniformly recolors Altmer/Mer golden iris to frost blue',
      merH >= 180 && merH <= 220,
      `hue=${merH.toFixed(1)} rgb=${merRecolored[0]},${merRecolored[1]},${merRecolored[2]}`,
    );

    // 1. Load-bearing asset contract: every catalog + race-adapted companion URL exists on disk & is exact 764x1024 PNG
    const allCatalogUrls = new Set<string>(RACE_ADAPTED_EXTRA_ASSETS);
    for (const ch of parsedCatalog.characters) {
      if (ch.earOverlayUrl) allCatalogUrls.add(ch.earOverlayUrl);
      if (ch.baseTuckedUrl) allCatalogUrls.add(ch.baseTuckedUrl);
      Object.values(ch.baseLayers).forEach((u) => u && allCatalogUrls.add(u));
      ch.variants.forEach((v) => Object.values(v.layers).forEach((u) => u && allCatalogUrls.add(u)));
    }
    const missingUrls: string[] = [];
    const badDimsUrls: string[] = [];
    for (const url of allCatalogUrls) {
      const fp = join(process.cwd(), 'public', url.replace(/^\//, ''));
      if (!existsSync(fp)) {
        missingUrls.push(url);
        continue;
      }
      const buf = readFileSync(fp);
      const pw = buf.length >= 24 ? buf.readUInt32BE(16) : 0;
      const ph = buf.length >= 24 ? buf.readUInt32BE(20) : 0;
      if (pw !== 764 || ph !== 1024) {
        badDimsUrls.push(`${url}(${pw}x${ph})`);
      }
    }
    check(
      `all ${allCatalogUrls.size} unique catalog layer assets exist on disk at 764x1024 PNG`,
      missingUrls.length === 0 && badDimsUrls.length === 0 && allCatalogUrls.size >= 600,
      `count=${allCatalogUrls.size} missing=${missingUrls.length} badDims=${badDimsUrls.length}`,
    );

    // 2. All 20 character rigs produce valid deterministic sorted draw stacks & stature/build modifiers
    for (const ch of parsedCatalog.characters) {
      const tasks = buildDrawTasks(buildDefaultPortraitConfig(ch), parsedCatalog, fullAnchorMap, ch, false);
      const slotsPresent = new Set(tasks.map((t) => t.slotKey));
      const isSorted = tasks.every((t, i) => i === 0 || t.zDepth >= tasks[i - 1].zDepth);
      const rig = getRaceStatureRig(ch.raceId);
      const mod = getBodyBuildModifier('athletic');
      check(
        `${ch.id} default buildDrawTasks produces valid sorted core layers and stature modifiers`,
        isSorted &&
          slotsPresent.has('03_body_head_base.png') &&
          slotsPresent.has('05_nose.png') &&
          slotsPresent.has('06_mouth.png') &&
          slotsPresent.has('08_eyes.png') &&
          slotsPresent.has('13_armor_torso.png') &&
          rig.headScaleX > 0.8 &&
          mod.torsoScaleX === 1,
        `sorted=${isSorted} core=${slotsPresent.size}`,
      );
    }

    // 3. Khajiit horned_helm swaps cleanly to real beast helmet PNGs (far horn at z=-0.5, helm at z=4)
    const khajMaleChar = parsedCatalog.characters.find((c) => c.id === 'khajiit_male');
    if (khajMaleChar) {
      const kHelmTasks = buildDrawTasks(
        {
          ...buildDefaultPortraitConfig(khajMaleChar),
          slots: {
            ...khajMaleChar.baseLayers,
            '16_headgear_horns.png': '/character-layers/shared_parts/headgear/horned_helm.png',
          },
        },
        parsedCatalog,
        fullAnchorMap,
        khajMaleChar,
        false,
      );
      const kFarTask = kHelmTasks.find(
        (t) => t.slotKey === '16_headgear_horns.png' && t.url.endsWith('/horned_helm_beast_far.png'),
      );
      const kHelmTask = kHelmTasks.find(
        (t) => t.slotKey === '16_headgear_horns.png' && t.url.endsWith('/horned_helm_beast.png'),
      );
      check(
        'buildDrawTasks routes Khajiit horned_helm to real horned_helm_beast_far (-0.5) + horned_helm_beast (4) assets',
        kFarTask?.zDepth === -0.5 && kHelmTask?.zDepth === 4 && !kHelmTask?.depthSlice,
        `far=${kFarTask?.zDepth} helm=${kHelmTask?.zDepth} slice=${kHelmTask?.depthSlice}`,
      );
    }

    // 4. Regression check: all canonical armor PNGs have an open transparent mid-throat window (y=625..675, x=375..445)
    const paeth = (a: number, b: number, c: number) => {
      const p = a + b - c;
      const pa = Math.abs(p - a);
      const pb = Math.abs(p - b);
      const pc = Math.abs(p - c);
      return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
    };
    const countOpaqueBox = (buf: Buffer, x0: number, y0: number, x1: number, y1: number): number => {
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      const colorType = buf[25];
      if (w !== 764 || h !== 1024 || colorType !== 6) return -1;
      const idats: Buffer[] = [];
      let off = 8;
      while (off < buf.length) {
        const len = buf.readUInt32BE(off);
        const type = buf.subarray(off + 4, off + 8).toString('ascii');
        if (type === 'IDAT') idats.push(buf.subarray(off + 8, off + 8 + len));
        if (type === 'IEND') break;
        off += 12 + len;
      }
      const raw = inflateSync(Buffer.concat(idats));
      const bpp = 4;
      const stride = w * bpp;
      const prev = Buffer.alloc(stride);
      const cur = Buffer.alloc(stride);
      let opaque = 0;
      let rOff = 0;
      for (let y = 0; y < h && y < y1; y++) {
        const f = raw[rOff++];
        for (let i = 0; i < stride; i++) {
          const x = raw[rOff + i];
          const a = i >= bpp ? cur[i - bpp] : 0;
          const b = prev[i];
          const c = i >= bpp ? prev[i - bpp] : 0;
          if (f === 0) cur[i] = x;
          else if (f === 1) cur[i] = (x + a) & 255;
          else if (f === 2) cur[i] = (x + b) & 255;
          else if (f === 3) cur[i] = (x + ((a + b) >> 1)) & 255;
          else cur[i] = (x + paeth(a, b, c)) & 255;
        }
        rOff += stride;
        if (y >= y0) {
          for (let px = x0; px < x1; px++) {
            if (cur[px * 4 + 3] > 20) opaque++;
          }
        }
        cur.copy(prev);
      }
      return opaque;
    };
    const canonArmDir = join(process.cwd(), 'public', 'character-layers', 'shared_parts', 'canonical_armor');
    const armorPngs = readdirSync(canonArmDir).filter((f) => f.endsWith('.png')).sort();
    const blockedThroat: string[] = [];
    for (const f of armorPngs) {
      const cnt = countOpaqueBox(readFileSync(join(canonArmDir, f)), 375, 625, 445, 675);
      if (cnt < 0 || cnt >= 50) blockedThroat.push(`${f}(${cnt})`);
    }
    check(
      `all ${armorPngs.length} canonical armors keep the mid-throat neck opening transparent (y=625..675, x=375..445)`,
      armorPngs.length >= 60 && blockedThroat.length === 0,
      blockedThroat.join(', '),
    );
  }
}

if (failures.length) {
  console.error(`\n${failures.length} failed, ${passed} passed\n`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`creator: ${passed} checks passed`);
