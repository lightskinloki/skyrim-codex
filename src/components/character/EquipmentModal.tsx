import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, Edit } from "lucide-react";
import { Equipment, Character } from "@/types/character";
import { useToast } from "@/hooks/use-toast";
import { normalizeEquipmentEquippedState, syncPortraitWithEquipment, toggleEquipItem } from "@/lib/canonicalGear";
import { officialEquipment } from "@/data/equipment";
import { updateCharacterResources } from "@/utils/characterCalculations";

interface EquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
  onUpdateCharacter: (character: Character) => void;
}

export function EquipmentModal({ isOpen, onClose, character, onUpdateCharacter }: EquipmentModalProps) {
  const [editingItem, setEditingItem] = useState<Equipment | null>(null);
  const [equipmentSuggestions, setEquipmentSuggestions] = useState<typeof officialEquipment>([]);
  const [newItem, setNewItem] = useState<Partial<Equipment>>({
    name: "",
    type: "weapon",
    damage: undefined,
    dr: undefined,
    description: ""
  });
  const { toast } = useToast();

  const applyEquipmentUpdate = (nextEquipment: Equipment[]) => {
    const nextPortrait =
      character.portrait && character.portrait.autoSyncEquipment !== false
        ? syncPortraitWithEquipment(character.portrait, nextEquipment)
        : character.portrait;
    onUpdateCharacter(
      updateCharacterResources({
        ...character,
        equipment: nextEquipment,
        ...(nextPortrait ? { portrait: nextPortrait } : {}),
      })
    );
  };

  const handleNewNameChange = (value: string) => {
    setNewItem((prev) => ({ ...prev, name: value }));
    if (value.trim().length > 0) {
      const q = value.trim().toLowerCase();
      setEquipmentSuggestions(
        officialEquipment.filter((item) => item.name.toLowerCase().includes(q)).slice(0, 12)
      );
    } else {
      setEquipmentSuggestions([]);
    }
  };

  const handleSelectSuggestion = (item: (typeof officialEquipment)[number]) => {
    setNewItem({
      name: item.name,
      type: item.type === "clothing" ? "armor" : item.type,
      damage: item.damage,
      dr: item.dr,
      description: item.description,
    });
    setEquipmentSuggestions([]);
  };

  const handleToggleEquip = (itemId: string) => {
    const { nextEquipment, actionNote, equippedNow } = toggleEquipItem(character.equipment, itemId);
    applyEquipmentUpdate(nextEquipment);
    const targetName = nextEquipment.find((e) => e.id === itemId)?.name || "Equipment";
    if (character.combatMode) {
      toast({
        title: equippedNow ? `Equipped ${targetName} (Combat)` : `Stowed ${targetName} (Combat)`,
        description: actionNote,
      });
    } else {
      toast({
        title: equippedNow ? `Equipped ${targetName}` : `Unequipped ${targetName}`,
        description:
          character.portrait && character.portrait.autoSyncEquipment !== false
            ? "Portrait appearance updated automatically."
            : undefined,
      });
    }
  };

  const handleAddItem = () => {
    if (!newItem.name?.trim()) return;

    const equipment: Equipment = {
      id: Date.now().toString(),
      name: newItem.name,
      type: newItem.type as Equipment['type'],
      equipped: false,
      damage: newItem.damage,
      dr: newItem.dr,
      baseDr: newItem.dr,
      description: newItem.description
    };

    const normalized = normalizeEquipmentEquippedState(character.equipment);
    applyEquipmentUpdate([...normalized, equipment]);
    setNewItem({ name: "", type: "weapon", damage: undefined, dr: undefined, description: "" });
    setEquipmentSuggestions([]);
    
    toast({
      title: "Added to Pack (Stowed)",
      description: `${equipment.name} was added unequipped. Click Equip to wear or wield it.`,
    });
  };

  const handleEditItem = (item: Equipment) => {
    const nextEquipment = normalizeEquipmentEquippedState(character.equipment).map(eq =>
      eq.id === item.id ? item : eq
    );

    applyEquipmentUpdate(nextEquipment);
    setEditingItem(null);
    
    toast({
      title: "Equipment Updated",
      description: `${item.name} has been updated.`,
    });
  };

  const handleDeleteItem = (id: string) => {
    const nextEquipment = normalizeEquipmentEquippedState(character.equipment).filter(eq => eq.id !== id);
    applyEquipmentUpdate(nextEquipment);
    
    toast({
      title: "Equipment Removed",
      description: "Equipment has been removed from your inventory.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Equipment Management</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add New Equipment */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-4">Add New Equipment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="relative">
                  <Label htmlFor="item-name">Name</Label>
                  <Input
                    id="item-name"
                    value={newItem.name}
                    onChange={(e) => handleNewNameChange(e.target.value)}
                    placeholder="Search official gear or enter custom name"
                  />
                  {equipmentSuggestions.length > 0 && (
                    <div className="absolute z-50 left-0 right-0 mt-1 max-h-56 overflow-y-auto rounded-md border border-border bg-popover text-popover-foreground shadow-lg">
                      {equipmentSuggestions.map((s) => (
                        <button
                          key={`${s.type}-${s.name}`}
                          type="button"
                          onClick={() => handleSelectSuggestion(s)}
                          className="w-full text-left px-3 py-2 text-xs hover:bg-muted flex items-center justify-between gap-2 border-b border-border/40 last:border-0"
                        >
                          <span className="font-medium text-foreground">{s.name}</span>
                          <span className="text-[11px] text-muted-foreground capitalize">
                            {s.type}
                            {s.damage !== undefined ? ` • ${s.damage} DMG` : ""}
                            {s.dr !== undefined ? ` • ${s.dr} DR` : ""}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="item-type">Type</Label>
                  <Select value={newItem.type} onValueChange={(value) => setNewItem(prev => ({ ...prev, type: value as Equipment['type'] }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weapon">Weapon</SelectItem>
                      <SelectItem value="armor">Armor</SelectItem>
                      <SelectItem value="shield">Shield</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {newItem.type === "weapon" && (
                  <div>
                    <Label htmlFor="item-damage">Damage</Label>
                    <Input
                      id="item-damage"
                      type="number"
                      value={newItem.damage || ""}
                      onChange={(e) => setNewItem(prev => ({ ...prev, damage: parseInt(e.target.value) || undefined }))}
                      placeholder="Damage value"
                    />
                  </div>
                )}
                
                {(newItem.type === "armor" || newItem.type === "shield") && (
                  <div>
                    <Label htmlFor="item-dr">Damage Reduction</Label>
                    <Input
                      id="item-dr"
                      type="number"
                      value={newItem.dr || ""}
                      onChange={(e) => setNewItem(prev => ({ ...prev, dr: parseInt(e.target.value) || undefined }))}
                      placeholder="DR value"
                    />
                  </div>
                )}
                
                <div className="flex items-end">
                  <Button onClick={handleAddItem} disabled={!newItem.name?.trim()}>
                    Add Equipment
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Equipment */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="font-semibold">Current Equipment</h3>
              {character.combatMode && (
                <Badge variant="outline" className="text-xs border-amber-500/50 text-amber-400">
                  Combat active: swapping gear costs an action
                </Badge>
              )}
            </div>
            <div className="space-y-2">
              {normalizeEquipmentEquippedState(character.equipment).map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    {editingItem?.id === item.id ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <Label>Name</Label>
                          <Input
                            value={editingItem.name}
                            onChange={(e) => setEditingItem(prev => prev ? { ...prev, name: e.target.value } : null)}
                          />
                        </div>
                        
                        <div>
                          <Label>Type</Label>
                          <Select 
                            value={editingItem.type} 
                            onValueChange={(value) => setEditingItem(prev => prev ? { ...prev, type: value as Equipment['type'] } : null)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="weapon">Weapon</SelectItem>
                              <SelectItem value="armor">Armor</SelectItem>
                              <SelectItem value="shield">Shield</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        {editingItem.type === "weapon" && (
                          <div>
                            <Label>Damage</Label>
                            <Input
                              type="number"
                              value={editingItem.damage || ""}
                              onChange={(e) => setEditingItem(prev => prev ? { ...prev, damage: parseInt(e.target.value) || undefined } : null)}
                            />
                          </div>
                        )}
                        
                        {(editingItem.type === "armor" || editingItem.type === "shield") && (
                          <div>
                            <Label>DR</Label>
                            <Input
                              type="number"
                              value={editingItem.dr || ""}
                              onChange={(e) => setEditingItem(prev => prev ? { ...prev, dr: parseInt(e.target.value) || undefined } : null)}
                            />
                          </div>
                        )}
                        
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => handleEditItem(editingItem)}>
                            Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingItem(null)}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{item.name}</h4>
                            <Badge variant={item.equipped ? "default" : "outline"} className="text-[10px]">
                              {item.equipped ? "Equipped" : "Stowed"}
                            </Badge>
                          </div>
                          <div className="flex gap-4 text-sm text-muted-foreground">
                            <span className="capitalize">{item.type}</span>
                            {item.damage && <span>{item.damage} DMG</span>}
                            {item.dr && <span>{item.dr} DR</span>}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant={item.equipped ? "default" : "outline"}
                            onClick={() => handleToggleEquip(item.id)}
                          >
                            {item.equipped ? "Equipped" : "Equip"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingItem(item)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              {character.equipment.length === 0 && (
                <p className="text-muted-foreground italic text-center py-8">
                  No equipment currently equipped. Add some equipment above to get started.
                </p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}