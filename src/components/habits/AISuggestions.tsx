import { useState } from "react";
import { Sparkles, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const suggestions = [
  {
    id: "1",
    name: "Morning Stretch",
    emoji: "🧘",
    reason: "Based on your stress levels, gentle movement could help you start the day calmer.",
  },
  {
    id: "2",
    name: "Study Blocks",
    emoji: "📚",
    reason: "25-minute focused sessions match your attention patterns well.",
  },
  {
    id: "3",
    name: "Evening Reflection",
    emoji: "🌙",
    reason: "A short wind-down routine could improve your sleep quality.",
  },
  {
    id: "4",
    name: "Water Intake",
    emoji: "💧",
    reason: "Staying hydrated helps with focus and mood stability.",
  },
];

export function AISuggestions() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
    } else if (selected.length < 3) {
      setSelected([...selected, id]);
    }
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg orb flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">AI Suggestions</h3>
          <p className="text-xs text-muted-foreground">Choose up to 3 habits</p>
        </div>
      </div>

      <div className="space-y-3">
        {suggestions.map((suggestion) => {
          const isSelected = selected.includes(suggestion.id);
          return (
            <button
              key={suggestion.id}
              onClick={() => toggleSelect(suggestion.id)}
              disabled={!isSelected && selected.length >= 3}
              className={cn(
                "w-full p-4 rounded-xl text-left transition-all duration-300",
                isSelected
                  ? "bg-primary/15 border-2 border-primary"
                  : "bg-secondary/30 border-2 border-transparent hover:bg-secondary/50",
                !isSelected && selected.length >= 3 && "opacity-50 cursor-not-allowed"
              )}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{suggestion.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-foreground">{suggestion.name}</h4>
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                        isSelected ? "bg-primary text-primary-foreground" : "bg-secondary"
                      )}
                    >
                      {isSelected ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Plus className="w-3 h-3 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{suggestion.reason}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <Button variant="cosmic" className="w-full mt-4">
          Add {selected.length} Habit{selected.length > 1 ? "s" : ""} to My Week
        </Button>
      )}
    </div>
  );
}
