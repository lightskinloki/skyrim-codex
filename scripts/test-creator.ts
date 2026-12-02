// Checks for the creator's data and its artwork contract.
// Run: npm run test:creator
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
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
  RELIEF_SLICE_SLOTS,
  TINT_PRESETS,
  cleanSlotDisplayLabel,
  findPairedHairBackUrl,
  getDefaultEarOrderForRace,
  getDefaultPaletteOptionsForRace,
  randomizePortraitConfig,
  type PortraitCatalog,
} from '@/lib/portraitCatalog';
import {
  applyPaletteSmoothingToPixels,
  applyRootSeamBlend,
  buildClosedEyelidPixels,
  hexToRgb,
  hslToRgb,
  remapPixelsToColor,
  rgbToHsl,
  sampleHairRampFromPixels,
  sampleSkinRampFromPixels,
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
    'getDefaultPaletteOptionsForRace enables matchHairToSkin automatically for Argonians',
    getDefaultPaletteOptionsForRace('argonian_male').matchHairToSkin === true &&
      getDefaultPaletteOptionsForRace('nord_female').matchHairToSkin === false,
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
  }
}

if (failures.length) {
  console.error(`\n${failures.length} failed, ${passed} passed\n`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`creator: ${passed} checks passed`);
