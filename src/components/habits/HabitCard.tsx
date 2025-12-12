import { useState } from "react";
import { Check, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitCardProps {
  habit: {
    id: string;
    name: string;
    emoji: string;
    description: string;
    progress: number;
    target: number;
  };
  onToggle?: () => void;
}

export function HabitCard({ habit, onToggle }: HabitCardProps) {
  const [completed, setCompleted] = useState(habit.progress >= habit.target);
  const progressPercent = (habit.progress / habit.target) * 100;

  const handleComplete = () => {
    setCompleted(!completed);
    onToggle?.();
  };

  return (
    <div
      className={cn(
        "glass-card p-4 transition-all duration-300",
        completed && "border-cosmic-gold/30 bg-cosmic-gold/5"
      )}
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl">{habit.emoji}</div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">{habit.name}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2">{habit.description}</p>
          
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
              <span>{habit.progress}/{habit.target} days</span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  completed
                    ? "bg-gradient-to-r from-cosmic-gold to-cosmic-cyan"
                    : "bg-gradient-to-r from-primary to-cosmic-cyan"
                )}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleComplete}
          className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300",
            completed
              ? "bg-cosmic-gold/20 text-cosmic-gold"
              : "bg-secondary hover:bg-primary/20 text-muted-foreground hover:text-primary"
          )}
        >
          {completed ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
}
