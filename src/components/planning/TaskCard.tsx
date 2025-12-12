import { useState } from "react";
import { Check, Clock, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  time?: string;
  category: "study" | "social" | "personal";
  priority: "low" | "medium" | "high";
  why?: string;
  completed?: boolean;
}

const categoryColors = {
  study: "bg-cosmic-cyan/20 text-cosmic-cyan",
  social: "bg-cosmic-pink/20 text-cosmic-pink",
  personal: "bg-cosmic-gold/20 text-cosmic-gold",
};

const priorityBorders = {
  low: "border-l-muted",
  medium: "border-l-cosmic-cyan",
  high: "border-l-cosmic-gold",
};

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const [completed, setCompleted] = useState(task.completed || false);
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div
      className={cn(
        "glass-card p-4 border-l-4 transition-all duration-300",
        priorityBorders[task.priority],
        completed && "opacity-60"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => setCompleted(!completed)}
          className={cn(
            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all mt-0.5",
            completed
              ? "bg-cosmic-gold border-cosmic-gold text-background"
              : "border-muted-foreground hover:border-primary"
          )}
        >
          {completed && <Check className="w-3 h-3" />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4
              className={cn(
                "font-medium text-foreground transition-all",
                completed && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </h4>
            <span className={cn("text-xs px-2 py-1 rounded-lg", categoryColors[task.category])}>
              {task.category}
            </span>
          </div>

          {task.time && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <Clock className="w-3 h-3" />
              <span>{task.time}</span>
            </div>
          )}

          {task.why && (
            <button
              onClick={() => setShowWhy(!showWhy)}
              className="flex items-center gap-1 text-xs text-primary mt-2 hover:text-primary/80"
            >
              <HelpCircle className="w-3 h-3" />
              Why am I doing this?
              {showWhy ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          )}

          {showWhy && task.why && (
            <p className="text-sm text-muted-foreground mt-2 p-3 rounded-lg bg-secondary/30 animate-fade-up">
              {task.why}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
