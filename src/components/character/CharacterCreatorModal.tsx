import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { RaceSelection } from "./creator/RaceSelection";
import { AppearanceStudio } from "./AppearanceStudio";
import { StandingStoneSelection } from "./creator/StandingStoneSelection";
import { SkillSelection } from "./creator/SkillSelection";
import { KitSelection } from "./creator/KitSelection";
import { CharacterFinalization } from "./creator/CharacterFinalization";
import { CreatorSummaryPanel } from "./creator/CreatorSummaryPanel";

import { Race, StandingStone, Kit, CharacterSkill, Character, PortraitConfig } from "@/types/character";
import { races } from "@/data/races";
import { standingStones } from "@/data/standingStones";
import { kits, mergeWithStandardAdventurersPack } from "@/data/kits";
import { skills } from "@/data/skills";
import { calculateFinalStats, calculateMaxHP, calculateMaxFP } from "@/utils/characterCalculations";
import { buildRandomizedPortraitConfig, loadPortraitCatalog, raceToCharacterId } from "@/lib/portraitCatalog";
import { normalizeEquipmentEquippedState, resolveCanonicalWeapon, syncPortraitWithEquipment } from "@/lib/canonicalGear";

interface CharacterCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCharacterCreated: (character: Character) => void;
}

interface CreatorState {
  selectedRace: Race | null;
  portrait?: PortraitConfig;
  selectedStone: StandingStone | null;
  selectedSkills: CharacterSkill[];
  selectedKit: Kit | null;
  characterName: string;
}

const INITIAL_CREATOR_STATE: CreatorState = {
  selectedRace: null,
  portrait: undefined,
  selectedStone: null,
  selectedSkills: [],
  selectedKit: null,
  characterName: "",
};

const STEP_TITLES = [
  "Choose Your Race",
  "Choose Your Standing Stone",
  "Choose Your Skills",
  "Choose Your Starting Kit",
  "Customize Starter Appearance",
  "Finalize Your Character",
];

export function CharacterCreatorModal({ isOpen, onClose, onCharacterCreated }: CharacterCreatorModalProps) {
  const stepScrollRef = useRef<HTMLDivElement | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [creatorState, setCreatorState] = useState<CreatorState>(INITIAL_CREATOR_STATE);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setCreatorState(INITIAL_CREATOR_STATE);
    }
  }, [isOpen]);

  useEffect(() => {
    stepScrollRef.current?.scrollTo({ top: 0 });
  }, [currentStep]);

  const canProceed = () => {
    switch (currentStep) {
      case 0: return creatorState.selectedRace !== null;
      case 1: return creatorState.selectedStone !== null;
      case 2: return isValidSkillSelection();
      case 3: return creatorState.selectedKit !== null;
      case 4: return creatorState.selectedRace !== null;
      case 5: return creatorState.characterName.trim() !== "";
      default: return false;
    }
  };

  const isValidSkillSelection = () => {
    const adeptSkills = creatorState.selectedSkills.filter(s => s.rank === "Adept");
    const apprenticeSkills = creatorState.selectedSkills.filter(s => s.rank === "Apprentice");
    const maxApprentice = creatorState.selectedStone?.id === "lover" ? 4 : 3;
    
    return adeptSkills.length === 1 && apprenticeSkills.length === maxApprentice;
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinishCharacter();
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

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinishCharacter = () => {
    if (!creatorState.selectedRace || !creatorState.selectedStone || !creatorState.selectedKit) return;

    const finalStats = calculateFinalStats(creatorState.selectedStone.baseStats, creatorState.selectedRace);
    
    // Create complete skills array with all 15 skills
    const allSkills: CharacterSkill[] = skills.map(skill => {
      const selectedSkill = creatorState.selectedSkills.find(s => s.skillId === skill.id);
      return selectedSkill || {
        skillId: skill.id,
        rank: "Novice",
        unlockedPerks: []
      };
    });

    let initialEquipment = normalizeEquipmentEquippedState(creatorState.selectedKit.equipment);
    // Honor Step 5 weapon choices: "None" (null) starts weapons sheathed; a chosen weapon switches active main hand
    const previewWeaponUrl = creatorState.portrait?.slots?.["01b_weapon_back.png"];
    if (previewWeaponUrl === null) {
      initialEquipment = initialEquipment.map((item) =>
        item.type === "weapon" && item.id !== "khajiit-claws"
          ? { ...item, equipped: false }
          : item
      );
    } else if (previewWeaponUrl) {
      const chosenWeapon = initialEquipment.find(
        (item) => item.type === "weapon" && resolveCanonicalWeapon(item.name)?.url === previewWeaponUrl
      );
      if (chosenWeapon && !chosenWeapon.equipped) {
        initialEquipment = initialEquipment.map((item) =>
          item.type === "weapon" ? { ...item, equipped: item.id === chosenWeapon.id } : item
        );
      }
    }
    const syncedPortrait = creatorState.portrait
      ? syncPortraitWithEquipment(creatorState.portrait, initialEquipment)
      : undefined;

    const maxHP = calculateMaxHP(finalStats, creatorState.selectedStone, creatorState.selectedRace, allSkills, {
      equipment: initialEquipment,
    } as Character);
    const maxFP = calculateMaxFP(finalStats, creatorState.selectedStone, creatorState.selectedRace, allSkills, {
      equipment: initialEquipment,
    } as Character);

    const newCharacter: Character = {
      id: `character-${Date.now()}`,
      name: creatorState.characterName,
      ap: 0,
      totalAp: 0,
      race: creatorState.selectedRace,
      standingStone: creatorState.selectedStone,
      stats: finalStats,
      resources: {
        hp: { current: maxHP, max: maxHP },
        fp: { current: maxFP, max: maxFP }
      },
      skills: allSkills,
      equipment: initialEquipment,
      inventory: {
        gold: creatorState.selectedKit.gold,
        items: mergeWithStandardAdventurersPack(creatorState.selectedKit.items)
      },
      progression: {
        combatProwessUnlocked: { adept: false, expert: false, master: false },
        arcaneStudiesUnlocked: { adept: false, expert: false, master: false }
      },
      portrait: syncedPortrait,
    };

    onCharacterCreated(newCharacter);
    onClose();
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
            onStoneSelect={(stone) => setCreatorState(prev => ({ ...prev, selectedStone: stone }))}
          />
        );
      case 2:
        return (
          <SkillSelection
            skills={skills}
            selectedSkills={creatorState.selectedSkills}
            maxApprenticeSkills={creatorState.selectedStone?.id === "lover" ? 4 : 3}
            onSkillsChange={(newSkills) => setCreatorState(prev => ({ ...prev, selectedSkills: newSkills }))}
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
          />
        );
      case 5:
        return (
          <CharacterFinalization
            characterName={creatorState.characterName}
            onNameChange={(name) => setCreatorState(prev => ({ ...prev, characterName: name }))}
            portrait={creatorState.portrait}
            fallbackRaceImage={creatorState.selectedRace?.image}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] p-0 bg-background">
        <div className="flex h-[85vh]">
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 border-b border-border">
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-2xl font-cinzel font-normal text-primary">
                    Step {currentStep + 1} of 6: {STEP_TITLES[currentStep]}
                  </DialogTitle>
                  <DialogDescription className="sr-only">
                    Create and customize your Skyrim character across six steps.
                  </DialogDescription>
                  <div className="flex mt-2 space-x-1">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 w-12 rounded-full ${
                          i <= currentStep ? 'bg-primary' : 'bg-muted'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step Content */}
            <div ref={stepScrollRef} className="flex-1 p-6 overflow-y-auto">
              {renderStepContent()}
            </div>

            {/* Navigation */}
            <div className="p-6 border-t border-border">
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

          {/* Summary Panel */}
          <div className="w-80 border-l border-border bg-card">
            <CreatorSummaryPanel
              race={creatorState.selectedRace}
              portrait={creatorState.portrait}
              stone={creatorState.selectedStone}
              skills={creatorState.selectedSkills}
              kit={creatorState.selectedKit}
              characterName={creatorState.characterName}
              currentStep={currentStep}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
