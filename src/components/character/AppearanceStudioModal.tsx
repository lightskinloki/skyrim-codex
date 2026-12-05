import { useEffect, useState } from "react";
import { Character, PortraitConfig } from "@/types/character";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, Layers, Sparkles, Wand2, X } from "lucide-react";
import { AppearanceStudio } from "./AppearanceStudio";
import { FinalRenderPanel } from "./FinalRenderPanel";

interface AppearanceStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
  onSavePortrait: (portrait: PortraitConfig) => void;
}

export function AppearanceStudioModal({
  isOpen,
  onClose,
  character,
  onSavePortrait,
}: AppearanceStudioModalProps) {
  const [draft, setDraft] = useState<PortraitConfig | undefined>(character.portrait);
  const [showLegacyFinalizer, setShowLegacyFinalizer] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(character.portrait);
      setShowLegacyFinalizer(false);
    }
  }, [isOpen, character.portrait]);

  const hasLegacyAiRender = Boolean(draft?.renderedPortraitId || draft?.renderHistory?.length);

  const handleSave = () => {
    if (!draft) return;
    onSavePortrait(draft);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-6xl max-h-[92vh] overflow-y-auto bg-background">
        <DialogHeader className="pr-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DialogTitle className="font-cinzel text-2xl text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Riften Face Sculptor &amp; Wardrobe — {character.name}
            </DialogTitle>
            {hasLegacyAiRender && (
              <Button
                type="button"
                size="sm"
                variant={showLegacyFinalizer ? "default" : "outline"}
                onClick={() => setShowLegacyFinalizer((v) => !v)}
                className="h-8 text-xs"
              >
                {showLegacyFinalizer ? (
                  <>
                    <Layers className="w-3.5 h-3.5 mr-1.5" />
                    Back to Layer Editor
                  </>
                ) : (
                  <>
                    <Wand2 className="w-3.5 h-3.5 mr-1.5" />
                    Legacy AI Finalizer
                  </>
                )}
              </Button>
            )}
          </div>
        </DialogHeader>

        {hasLegacyAiRender && showLegacyFinalizer && draft ? (
          <FinalRenderPanel
            portrait={draft}
            onChange={setDraft}
            fallbackRaceImage={character.race.image}
            sheetContext={{
              name: character.name,
              race: character.race,
              standingStone: character.standingStone,
              skills: character.skills,
              equipment: character.equipment,
              customAbilities: character.customAbilities,
            }}
          />
        ) : (
          <AppearanceStudio
            value={draft}
            raceId={character.race.id}
            onChange={setDraft}
            allowSkeletonSwitch={true}
            compactHeader={true}
            characterEquipment={character.equipment}
          />
        )}

        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-1.5" />
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!draft}>
            <Check className="w-4 h-4 mr-1.5" />
            Save Appearance Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
