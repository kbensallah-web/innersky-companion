import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const moodData = [
  { day: "Mon", mood: 7, color: "from-cosmic-cyan to-cosmic-purple" },
  { day: "Tue", mood: 5, color: "from-cosmic-pink to-cosmic-purple" },
  { day: "Wed", mood: 8, color: "from-cosmic-gold to-cosmic-cyan" },
  { day: "Thu", mood: 6, color: "from-cosmic-purple to-cosmic-pink" },
  { day: "Fri", mood: 9, color: "from-cosmic-cyan to-cosmic-gold" },
  { day: "Sat", mood: 7, color: "from-cosmic-purple to-cosmic-cyan" },
  { day: "Sun", mood: 8, color: "from-cosmic-gold to-cosmic-purple" },
];

export function RecentMood() {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-foreground">This Week's Sky</h3>
        <Link 
          to="/emotions" 
          className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex items-end justify-between gap-2">
        {moodData.map((item, index) => (
          <div key={item.day} className="flex flex-col items-center gap-2 flex-1">
            <div 
              className="w-full rounded-xl bg-gradient-to-t opacity-80 transition-all duration-300 hover:opacity-100"
              style={{ 
                height: `${item.mood * 8}px`,
                background: `linear-gradient(to top, hsl(var(--cosmic-purple)), hsl(var(--cosmic-cyan)))`
              }}
            />
            <span className="text-xs text-muted-foreground">{item.day}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border/30">
        <p className="text-sm text-muted-foreground">
          Your week has been mostly calm with positive energy. Keep it up! ✨
        </p>
      </div>
    </div>
  );
}
