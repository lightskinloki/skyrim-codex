import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Wand2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AppearanceStudio } from "@/components/character/AppearanceStudio";
import { CharacterFinalization } from "@/components/character/creator/CharacterFinalization";
import { CreatorSummaryPanel } from "@/components/character/creator/CreatorSummaryPanel";
import { KitSelection } from "@/components/character/creator/KitSelection";
import { RaceSelection } from "@/components/character/creator/RaceSelection";
import { SkillSelection } from "@/components/character/creator/SkillSelection";
import { StandingStoneSelection } from "@/components/character/creator/StandingStoneSelection";

import { kits, mergeWithStandardAdventurersPack } from "@/data/kits";
import { races } from "@/data/races";
import { skills } from "@/data/skills";
import { standingStones } from "@/data/standingStones";
import { useToast } from "@/hooks/use-toast";
import {
  normalizeEquipmentEquippedState,
  resolveCanonicalWeapon,
  syncPortraitWithEquipment,
} from "@/lib/canonicalGear";
import {
  buildRandomizedPortraitConfig,
  loadPortraitCatalog,
  raceToCharacterId,
} from "@/lib/portraitCatalog";
import { CharacterSheetRenderContext } from "@/lib/renderSpecCompiler";
import {
  Character,
  CharacterSkill,
  Equipment,
  Kit,
  PortraitConfig,
  Race,
  StandingStone,
} from "@/types/character";
import { calculateFinalStats, calculateMaxFP, calculateMaxHP } from "@/utils/characterCalculations";
import { characterStorage } from "@/utils/characterStorage";

interface CreatorState {
  selectedRace: Race | null;
  portrait?: PortraitConfig;
  selectedStone: StandingStone | null;
  selectedSkills: CharacterSkill[];
  selectedKit: Kit | null;
  characterName: string;
}

const STEP_TITLES = [
  "Choose Your Race",
  "Choose Your Standing Stone",
  "Choose Your Skills",
  "Choose Your Starting Kit",
  "Customize Starter Appearance",
  "Finalize & Render Portrait",
];

function buildCompleteSkills(selectedSkills: CharacterSkill[]): CharacterSkill[] {
  return skills.map((skill) => {
    const picked = selectedSkills.find((s) => s.skillId === skill.id);
    return (
      picked || {
        skillId: skill.id,
        rank: "Novice",
        unlockedPerks: [],
      }
    );
  });
}

function resolveStarterEquipment(kit: Kit | null, portrait?: PortraitConfig): Equipment[] {
  if (!kit) return [];
  let equipment = normalizeEquipmentEquippedState(kit.equipment);
  const previewWeaponUrl = portrait?.slots?.["01b_weapon_back.png"];

  if (previewWeaponUrl === null) {
    equipment = equipment.map((item) =>
      item.type === "weapon" && item.id !== "khajiit-claws" ? { ...item, equipped: false } : item
    );
  } else if (previewWeaponUrl) {
    const chosenWeapon = equipment.find(
      (item) => item.type === "weapon" && resolveCanonicalWeapon(item.name)?.url === previewWeaponUrl
    );
    if (chosenWeapon && !chosenWeapon.equipped) {
      equipment = equipment.map((item) =>
        item.type === "weapon" ? { ...item, equipped: item.id === chosenWeapon.id } : item
      );
    }
  }
  return equipment;
}

export default function LegacyCreator() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const stepScrollRef = useRef<HTMLDivElement | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const [creatorState, setCreatorState] = useState<CreatorState>({
    selectedRace: null,
    portrait: undefined,
    selectedStone: null,
    selectedSkills: [],
    selectedKit: null,
    characterName: "",
  });

  useEffect(() => {
    stepScrollRef.current?.scrollTo({ top: 0 });
  }, [currentStep]);

  const isValidSkillSelection = () => {
    const adeptSkills = creatorState.selectedSkills.filter((s) => s.rank === "Adept");
    const apprenticeSkills = creatorState.selectedSkills.filter((s) => s.rank === "Apprentice");
    const maxApprentice = creatorState.selectedStone?.id === "lover" ? 4 : 3;
    return adeptSkills.length === 1 && apprenticeSkills.length === maxApprentice;
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return creatorState.selectedRace !== null;
      case 1:
        return creatorState.selectedStone !== null;
      case 2:
        return isValidSkillSelection();
      case 3:
        return creatorState.selectedKit !== null;
      case 4:
        return creatorState.selectedRace !== null;
      case 5:
        return creatorState.characterName.trim() !== "";
      default:
        return false;
    }
  };

  const handleRacePicked = (race: Race) => {
    setCreatorState((prev) => ({
      ...prev,
      selectedRace: race,
      portrait: undefined,
    }));
    loadPortraitCatalog().then((catalog) => {
      const gender = Math.random() < 0.5 ? "female" : "male";
      const targetId = raceToCharacterId(race.id, gender);
      const entry = catalog.characters.find((c) => c.id === targetId) || catalog.characters[0];
      if (!entry) return;
      setCreatorState((prev) => {
        if (prev.selectedRace?.id !== race.id || prev.portrait) return prev;
        return {
          ...prev,
          portrait: buildRandomizedPortraitConfig(catalog, entry, {
            starterMode: true,
            selectedKit: prev.selectedKit,
          }),
        };
      });
    });
  };

  const resolvedEquipment = useMemo(
    () => resolveStarterEquipment(creatorState.selectedKit, creatorState.portrait),
    [creatorState.selectedKit, creatorState.portrait]
  );

  const fullSkills = useMemo(
    () => buildCompleteSkills(creatorState.selectedSkills),
    [creatorState.selectedSkills]
  );

  const sheetContext = useMemo<CharacterSheetRenderContext>(
    () => ({
      name: creatorState.characterName.trim() || undefined,
      race: creatorState.selectedRace ?? undefined,
      standingStone: creatorState.selectedStone ?? undefined,
      skills: fullSkills,
      equipment: resolvedEquipment,
      customAbilities: [],
    }),
    [
      creatorState.characterName,
      creatorState.selectedRace,
      creatorState.selectedStone,
      fullSkills,
      resolvedEquipment,
    ]
  );

  const handleFinishCharacter = () => {
    if (!creatorState.selectedRace || !creatorState.selectedStone || !creatorState.selectedKit) return;

    const finalStats = calculateFinalStats(
      creatorState.selectedStone.baseStats,
      creatorState.selectedRace
    );
    const syncedPortrait = creatorState.portrait
      ? syncPortraitWithEquipment(creatorState.portrait, resolvedEquipment)
      : undefined;

    const maxHP = calculateMaxHP(
      finalStats,
      creatorState.selectedStone,
      creatorState.selectedRace,
      fullSkills,
      { equipment: resolvedEquipment } as Character
    );
    const maxFP = calculateMaxFP(
      finalStats,
      creatorState.selectedStone,
      creatorState.selectedRace,
      fullSkills,
      { equipment: resolvedEquipment } as Character
    );

    const newCharacter: Character = {
      id: `character-${Date.now()}`,
      name: creatorState.characterName.trim(),
      ap: 0,
      totalAp: 0,
      race: creatorState.selectedRace,
      standingStone: creatorState.selectedStone,
      stats: finalStats,
      resources: {
        hp: { current: maxHP, max: maxHP },
        fp: { current: maxFP, max: maxFP },
      },
      skills: fullSkills,
      equipment: resolvedEquipment,
      inventory: {
        gold: creatorState.selectedKit.gold,
        items: mergeWithStandardAdventurersPack(creatorState.selectedKit.items),
      },
      progression: {
        combatProwessUnlocked: { adept: false, expert: false, master: false },
        arcaneStudiesUnlocked: { adept: false, expert: false, master: false },
      },
      portrait: syncedPortrait,
    };

    const result = characterStorage.saveCharacter(newCharacter);
    if (!result.success) {
      toast({
        title: "Save Failed",
        description: result.error,
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Character Created",
      description: `${newCharacter.name} saved cleanly to your character library.`,
    });
    navigate("/", { state: { openCharacterId: newCharacter.id } });
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinishCharacter();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <RaceSelection
            races={races}
            selectedRace={creatorState.selectedRace}
            onRaceSelect={handleRacePicked}
          />
        );
      case 1:
        return (
          <StandingStoneSelection
            stones={standingStones}
            selectedStone={creatorState.selectedStone}
            onStoneSelect={(stone) => setCreatorState((prev) => ({ ...prev, selectedStone: stone }))}
          />
        );
      case 2:
        return (
          <SkillSelection
            skills={skills}
            selectedSkills={creatorState.selectedSkills}
            maxApprenticeSkills={creatorState.selectedStone?.id === "lover" ? 4 : 3}
            onSkillsChange={(newSkills) =>
              setCreatorState((prev) => ({ ...prev, selectedSkills: newSkills }))
            }
          />
        );
      case 3:
        return (
          <KitSelection
            kits={kits}
            selectedKit={creatorState.selectedKit}
            onKitSelect={(kit) =>
              setCreatorState((prev) => {
                if (!prev.portrait) {
                  return { ...prev, selectedKit: kit };
                }
                const synced = syncPortraitWithEquipment(prev.portrait, kit.equipment);
                synced.slots["14_cloak_mantle.png"] = null;
                synced.slots["16_headgear_horns.png"] = null;
                return { ...prev, selectedKit: kit, portrait: synced };
              })
            }
          />
        );
      case 4:
        return (
          <AppearanceStudio
            value={creatorState.portrait}
            raceId={creatorState.selectedRace?.id || "nord"}
            onChange={(portrait) => setCreatorState((prev) => ({ ...prev, portrait }))}
            allowSkeletonSwitch={false}
            starterMode={true}
            selectedKit={creatorState.selectedKit}
            legacyAiRender={true}
          />
        );
      case 5:
        return (
          <CharacterFinalization
            characterName={creatorState.characterName}
            onNameChange={(name) => setCreatorState((prev) => ({ ...prev, characterName: name }))}
            portrait={creatorState.portrait}
            fallbackRaceImage={creatorState.selectedRace?.image}
            legacyAiRender={true}
            onPortraitChange={(portrait) => setCreatorState((prev) => ({ ...prev, portrait }))}
            sheetContext={sheetContext}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/"
                className="text-xs text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-primary"
              >
                ← Home
              </Link>
              <Badge
                variant="outline"
                className="border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs"
              >
                <Wand2 className="w-3 h-3 mr-1" />
                LEGACY · AI PORTRAIT UPSCALER
              </Badge>
            </div>
            <h1 className="text-2xl font-cinzel font-normal text-primary">
              Step {currentStep + 1} of 6: {STEP_TITLES[currentStep]}
            </h1>
          </div>

          <div className="flex items-center space-x-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`h-2 w-10 sm:w-12 rounded-full ${
                  i <= currentStep ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col lg:flex-row">
        <div className="flex-1 flex flex-col min-w-0">
          <div ref={stepScrollRef} className="flex-1 p-6 overflow-y-auto">
            {renderStepContent()}
          </div>

          <div className="p-6 border-t border-border bg-background">
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>

              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center gap-2"
              >
                {currentStep === 5 ? (
                  "Finish Character"
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <aside className="w-full lg:w-80 shrink-0 border-t lg:border-t-0 lg:border-l border-border bg-card">
          <CreatorSummaryPanel
            race={creatorState.selectedRace}
            portrait={creatorState.portrait}
            stone={creatorState.selectedStone}
            skills={creatorState.selectedSkills}
            kit={creatorState.selectedKit}
            characterName={creatorState.characterName}
            currentStep={currentStep}
          />
        </aside>
      </div>
    </div>
  );
}
