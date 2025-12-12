import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface MoodEntry {
  id: string;
  date: string;
  mood: number; // 1-10
  stress: number; // 1-10
  emotion: "calm" | "happy" | "anxious" | "sad" | "excited" | "neutral";
}

const sampleEntries: MoodEntry[] = [
  { id: "1", date: "2024-01-08", mood: 7, stress: 3, emotion: "calm" },
  { id: "2", date: "2024-01-09", mood: 5, stress: 6, emotion: "anxious" },
  { id: "3", date: "2024-01-10", mood: 8, stress: 2, emotion: "happy" },
  { id: "4", date: "2024-01-11", mood: 6, stress: 5, emotion: "neutral" },
  { id: "5", date: "2024-01-12", mood: 9, stress: 2, emotion: "excited" },
  { id: "6", date: "2024-01-13", mood: 7, stress: 4, emotion: "calm" },
  { id: "7", date: "2024-01-14", mood: 8, stress: 3, emotion: "happy" },
];

const emotionColors: Record<MoodEntry["emotion"], string> = {
  calm: "orb-cyan",
  happy: "orb-gold",
  anxious: "orb-pink",
  sad: "orb",
  excited: "orb-gold",
  neutral: "orb-cyan",
};

export function ConstellationMap() {
  const planets = useMemo(() => {
    return sampleEntries.map((entry, index) => {
      // Position based on mood (x) and stress (y)
      const x = 15 + (index / (sampleEntries.length - 1)) * 70;
      const y = 20 + (10 - entry.mood) * 6;
      const size = 12 + entry.mood * 2;

      return {
        ...entry,
        x,
        y,
        size,
      };
    });
  }, []);

  return (
    <div className="glass-card p-5 relative overflow-hidden">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Your Constellation
      </h3>

      <div className="relative h-64 rounded-xl bg-background/50 overflow-hidden">
        {/* Background stars */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-foreground/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Constellation lines */}
        <svg className="absolute inset-0 w-full h-full">
          {planets.slice(0, -1).map((planet, i) => (
            <line
              key={planet.id}
              x1={`${planet.x}%`}
              y1={`${planet.y}%`}
              x2={`${planets[i + 1].x}%`}
              y2={`${planets[i + 1].y}%`}
              className="constellation-line"
            />
          ))}
        </svg>

        {/* Planet orbs */}
        {planets.map((planet, index) => (
          <div
            key={planet.id}
            className={cn(
              "absolute rounded-full transition-all duration-500 cursor-pointer hover:scale-125 animate-pulse-soft",
              emotionColors[planet.emotion]
            )}
            style={{
              left: `${planet.x}%`,
              top: `${planet.y}%`,
              width: `${planet.size}px`,
              height: `${planet.size}px`,
              transform: "translate(-50%, -50%)",
              animationDelay: `${index * 0.2}s`,
              boxShadow: `0 0 ${planet.size}px hsl(var(--cosmic-${planet.emotion === "happy" ? "gold" : planet.emotion === "calm" ? "cyan" : "purple"}) / 0.5)`,
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 orb-gold rounded-full" />
          <span>Happy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 orb-cyan rounded-full" />
          <span>Calm</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 orb-pink rounded-full" />
          <span>Anxious</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 orb rounded-full" />
          <span>Other</span>
        </div>
      </div>
    </div>
  );
}
