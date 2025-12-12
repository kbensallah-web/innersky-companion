import { useState } from "react";
import { cn } from "@/lib/utils";

const moods = [
  { emoji: "😔", label: "Sad", value: 2 },
  { emoji: "😟", label: "Anxious", value: 4 },
  { emoji: "😐", label: "Neutral", value: 5 },
  { emoji: "🙂", label: "Calm", value: 7 },
  { emoji: "😊", label: "Happy", value: 8 },
  { emoji: "🤩", label: "Excited", value: 10 },
];

export function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  return (
    <div className="glass-card p-5">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        How are you feeling?
      </h3>

      <div className="grid grid-cols-6 gap-2">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelectedMood(mood.value)}
            className={cn(
              "flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300",
              selectedMood === mood.value
                ? "bg-primary/20 border-2 border-primary scale-105"
                : "bg-secondary/30 border-2 border-transparent hover:bg-secondary/50"
            )}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className="text-xs text-muted-foreground">{mood.label}</span>
          </button>
        ))}
      </div>

      {selectedMood && (
        <p className="mt-4 text-center text-sm text-muted-foreground animate-fade-up">
          Got it! Your mood has been recorded. ✨
        </p>
      )}
    </div>
  );
}
