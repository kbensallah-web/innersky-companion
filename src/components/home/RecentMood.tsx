import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const recentMoods = [
  { day: 0, mood: 7, emotion: "calm" },
  { day: 1, mood: 6, emotion: "neutral" },
  { day: 2, mood: 8, emotion: "happy" },
  { day: 3, mood: 5, emotion: "anxious" },
  { day: 4, mood: 7, emotion: "calm" },
  { day: 5, mood: 9, emotion: "excited" },
  { day: 6, mood: 8, emotion: "happy" },
];

const emotionColors: Record<string, string> = {
  calm: "orb-cyan",
  happy: "orb-gold",
  anxious: "orb-rose",
  sad: "orb-indigo",
  excited: "orb",
  neutral: "orb-neutral",
};

export function RecentMood() {
  const today = new Date().getDay();

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-foreground">This Week's Sky</h3>
        <Link 
          to="/sky" 
          className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex items-end justify-between gap-2">
        {recentMoods.map((item) => {
          const isToday = item.day === today;
          
          return (
            <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="relative w-full flex justify-center">
                <div
                  className={cn(
                    "w-8 h-8 rounded-full transition-all duration-500 cursor-pointer hover:scale-125",
                    emotionColors[item.emotion],
                    isToday && "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  )}
                  style={{
                    marginBottom: `${(item.mood - 5) * 6}px`,
                    boxShadow: `0 0 ${12 + item.mood * 2}px hsl(var(--cosmic-${item.emotion === 'happy' ? 'gold' : item.emotion === 'calm' ? 'cyan' : 'violet'}) / 0.4)`,
                  }}
                />
              </div>
              
              <span className={cn(
                "text-xs font-medium transition-colors",
                isToday ? "text-primary" : "text-muted-foreground"
              )}>
                {weekDays[item.day]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-5 pt-4 border-t border-border/30">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 orb-gold rounded-full" />
          <span className="text-xs text-muted-foreground">Happy</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 orb-cyan rounded-full" />
          <span className="text-xs text-muted-foreground">Calm</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 orb rounded-full" />
          <span className="text-xs text-muted-foreground">Excited</span>
        </div>
      </div>
    </div>
  );
}