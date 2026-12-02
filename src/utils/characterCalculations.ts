import { Stats, Character, CharacterTier, Equipment, Race, StandingStone, CharacterSkill } from "@/types/character";

function sumResourceBonusesFromText(text?: string): { hp: number; fp: number } {
  if (!text) return { hp: 0, fp: 0 };
  let hp = 0;
  let fp = 0;
  for (const m of text.matchAll(/\+(\d+)\s*(?:to\s+your\s+)?(?:max(?:imum)?\s+)?(hp|fp)\b/gi)) {
    const val = Number(m[1]) || 0;
    if (m[2].toLowerCase() === "hp") hp += val;
    else fp += val;
  }
  return { hp, fp };
}

export function getEquippedArmorResourceBonuses(equipment?: Equipment[]): { hp: number; fp: number } {
  if (!equipment || equipment.length === 0) return { hp: 0, fp: 0 };
  const armors = equipment.filter((item) => item.type === "armor");
  const hasExplicitEquipped = armors.some((item) => typeof item.equipped === "boolean");
  const activeArmors = hasExplicitEquipped
    ? armors.filter((item) => item.equipped === true)
    : armors.slice(0, 1);

  let hp = 0;
  let fp = 0;
  for (const item of activeArmors) {
    const descBonus = sumResourceBonusesFromText(item.description);
    const enchantmentText =
      typeof item.enchantment === "string"
        ? item.enchantment
        : item.enchantment
        ? `${item.enchantment.name || ""} ${item.enchantment.description || ""}`
        : undefined;
    const enchBonus = sumResourceBonusesFromText(enchantmentText);
    const norm = item.name.trim().toLowerCase();

    if (descBonus.hp > 0) {
      hp += descBonus.hp;
    } else if (
      norm === "studded armor" ||
      norm === "scaled armor" ||
      norm === "banded iron armor"
    ) {
      hp += 1;
    }

    if (descBonus.fp > 0) {
      fp += descBonus.fp;
    } else if (norm === "novice robes") {
      fp += 2;
    } else if (norm === "elven armor") {
      fp += 1;
    }

    hp += enchBonus.hp;
    fp += enchBonus.fp;
  }

  return { hp, fp };
}

export function calculateFinalStats(baseStats: Stats, race: Race): Stats {
  const finalStats = { ...baseStats };
  finalStats[race.bonus] += 1;
  return finalStats;
}

export function calculateMaxHP(
  finalStats: Stats,
  standingStone: StandingStone,
  race: Race,
  skills: CharacterSkill[],
  character?: Character
): number {
  let maxHP = 8 + Math.floor(finalStats.might / 4);
  
  // Lady stone bonus
  if (standingStone.id === "lady") {
    maxHP += 2;
  }
  
  // Heavy Armor skill bonus
  const hasHeavyArmor = skills.some(skill => 
    skill.skillId === "heavy-armor" && 
    ["Apprentice", "Adept", "Expert", "Master"].includes(skill.rank)
  );
  if (hasHeavyArmor) {
    maxHP += 2;
  }
  
  // Combat Prowess Adept bonus
  if (character?.progression?.combatProwessUnlocked?.adept) {
    maxHP += 2;
  }
  
  // Apprentice stone penalty
  if (standingStone.id === "apprentice") {
    maxHP -= 2;
  }

  // Resource Training permanent bonus
  if (character?.progression?.resourceTraining?.hp) {
    maxHP += character.progression.resourceTraining.hp;
  }

  // Equipped armor Max HP bonus (e.g. Studded/Scaled/Banded Iron +1 HP, enchantments)
  maxHP += getEquippedArmorResourceBonuses(character?.equipment).hp;

  return Math.max(1, maxHP); // Minimum 1 HP
}

export function calculateMaxFP(
  finalStats: Stats,
  standingStone: StandingStone,
  race: Race,
  skills: CharacterSkill[],
  character?: Character
): number {
  // Mage stone special calculation - overrides standard formula
  if (standingStone.id === "mage") {
    let maxFP = finalStats.magic + 2;
    
    // High Elf racial bonus still applies
    if (race.id === "high-elf") {
      maxFP += 2;
    }
    
    // Light Armor skill bonus still applies
    const hasLightArmor = skills.some(skill => 
      skill.skillId === "light-armor" && 
      ["Apprentice", "Adept", "Expert", "Master"].includes(skill.rank)
    );
    if (hasLightArmor) {
      maxFP += 2;
    }

    // Resource Training permanent bonus
    if (character?.progression?.resourceTraining?.fp) {
      maxFP += character.progression.resourceTraining.fp;
    }

    // Equipped armor/robes Max FP bonus (e.g. Novice Robes +2 FP, Elven Armor +1 FP)
    maxFP += getEquippedArmorResourceBonuses(character?.equipment).fp;

    return Math.max(1, maxFP);
  }
  
  // Standard calculation for all other stones
  // Players guide: FP = (AGILITY + MAGIC) / 2 — "Add first, then divide. Round down."
  let maxFP = Math.floor((finalStats.agility + finalStats.magic) / 2);
  
  // High Elf racial bonus
  if (race.id === "high-elf") {
    maxFP += 2;
  }
  
  // Light Armor skill bonus
  const hasLightArmor = skills.some(skill => 
    skill.skillId === "light-armor" && 
    ["Apprentice", "Adept", "Expert", "Master"].includes(skill.rank)
  );
  if (hasLightArmor) {
    maxFP += 2;
  }

  // Combat Prowess Expert bonus (FP)
  if (character?.progression?.combatProwessUnlocked?.expert) {
    maxFP += 2;
  }
  
  // Resource Training permanent bonus
  if (character?.progression?.resourceTraining?.fp) {
    maxFP += character.progression.resourceTraining.fp;
  }

  // Equipped armor/robes Max FP bonus (e.g. Novice Robes +2 FP, Elven Armor +1 FP)
  maxFP += getEquippedArmorResourceBonuses(character?.equipment).fp;

  return Math.max(1, maxFP); // Minimum 1 FP
}

export function calculateTotalDR(equipment: Equipment[], standingStone: StandingStone): number {
  // A shield's `dr` is its bracing bonus, not passive armour: the books list it
  // under "Bracing Bonus" and only while bracing (players guide 823-824,
  // Gear → Shields). Counting it here would give every shield two lives.
  // Only equipped armor contributes passive DR (never stack carried spares).
  const armorCandidates = equipment.filter((item) => item.type !== "shield" && item.dr !== undefined);
  const hasExplicitEquipped = armorCandidates.some((item) => typeof item.equipped === "boolean");
  const activeArmors = hasExplicitEquipped
    ? armorCandidates.filter((item) => item.equipped === true)
    : armorCandidates.slice(0, 1);

  let totalDR = activeArmors.reduce(
    (total, item) => total + (item.dr || 0),
    0,
  );
  
  // Lord stone bonus
  if (standingStone.id === "lord") {
    totalDR += 1;
  }
  
  return totalDR;
}

export function getMaxApprenticeSkills(standingStone: StandingStone): number {
  return standingStone.id === "lover" ? 4 : 3;
}

export function getCharacterTier(totalAp: number): CharacterTier {
  if (totalAp >= 25) return 'Mythic';
  if (totalAp >= 15) return 'Master';
  if (totalAp >= 9) return 'Expert';
  if (totalAp >= 6) return 'Adept';
  if (totalAp >= 3) return 'Apprentice';
  return 'Novice';
}

export function updateCharacterResources(character: Character): Character {
  const newMaxHP = calculateMaxHP(character.stats, character.standingStone, character.race, character.skills, character);
  const newMaxFP = calculateMaxFP(character.stats, character.standingStone, character.race, character.skills, character);
  
  const oldMaxHP = character.resources.hp.max;
  const oldMaxFP = character.resources.fp.max;
  
  // Calculate HP adjustment - if max increased, add the difference to current
  const hpIncrease = Math.max(0, newMaxHP - oldMaxHP);
  const fpIncrease = Math.max(0, newMaxFP - oldMaxFP);
  
  return {
    ...character,
    resources: {
      hp: {
        max: newMaxHP,
        current: Math.min(newMaxHP, character.resources.hp.current + hpIncrease)
      },
      fp: {
        max: newMaxFP,
        current: Math.min(newMaxFP, character.resources.fp.current + fpIncrease)
      }
    }
  };
}

export function getKhajiitClawDamage(ap: number): number {
  const tier = getCharacterTier(ap);
  switch (tier) {
    case 'Novice': return 2;
    case 'Apprentice': return 3;
    case 'Adept': return 4;
    case 'Expert': return 5;
    case 'Master':
    case 'Mythic': return 6;
    default: return 2;
  }
}

export function performShortRest(character: Character): Character {
  const { hp, fp } = character.resources;
  
  // Atronach stone special rule - no FP recovery on short rest
  const fpRecovery = character.standingStone.id === "atronach" ? 0 : Math.floor(fp.max / 2);
  
  return {
    ...character,
    resources: {
      hp: { ...hp, current: Math.min(hp.max, hp.current + Math.floor(hp.max / 2)) },
      fp: { ...fp, current: Math.min(fp.max, fp.current + fpRecovery) }
    }
  };
}

export function performLongRest(character: Character): Character {
  // Long rest resets everything — both per-combat and per-adventure abilities
  return {
    ...character,
    resources: {
      hp: { ...character.resources.hp, current: character.resources.hp.max },
      fp: { ...character.resources.fp, current: character.resources.fp.max }
    },
    usedAbilities: [],
  };
}
