import { Flame, Moon, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    icon: Flame,
    label: "Day Streak",
    value: "7",
    color: "cosmic-gold",
    bgClass: "orb-gold",
  },
  {
    icon: Moon,
    label: "Mood Score",
    value: "8.5",
    color: "cosmic-cyan",
    bgClass: "orb-cyan",
  },
  {
    icon: BookOpen,
    label: "Entries",
    value: "24",
    color: "primary",
    bgClass: "orb",
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className="glass-card p-4 text-center relative overflow-hidden group hover:scale-105 transition-transform duration-300"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Glow effect on hover */}
          <div className={cn(
            "absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl -z-10",
            stat.bgClass
          )} />
          
          <div className={cn(
            "w-10 h-10 mx-auto rounded-2xl flex items-center justify-center mb-2",
            `bg-${stat.color}/15`
          )}>
            <stat.icon className={cn("w-5 h-5", `text-${stat.color}`)} />
          </div>
          
          <div className={cn(
            "text-2xl font-display font-bold mb-0.5",
            `text-${stat.color}`
          )}>
            {stat.value}
          </div>
          
          <div className="text-xs text-muted-foreground font-medium">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}