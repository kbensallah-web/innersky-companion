import { useState, useEffect } from "react";
import { Sparkles, Check, Trophy, Award, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const challenges = [
  { text: "Drink a full glass of water", emoji: "💧" },
  { text: "Study for just 10 minutes", emoji: "📚" },
  { text: "Take three deep breaths", emoji: "🌬️" },
  { text: "Organize your desk for 5 minutes", emoji: "🗂️" },
  { text: "Send a kind message to someone", emoji: "💌" },
  { text: "Step outside for fresh air", emoji: "🌿" },
  { text: "Stretch your body for 2 minutes", emoji: "🧘" },
  { text: "Write down 3 things you're grateful for", emoji: "✨" },
  { text: "Put your phone away for 15 minutes", emoji: "📵" },
  { text: "Listen to a song that makes you happy", emoji: "🎵" },
];

interface WeekProgress {
  days: boolean[];
  weekStart: string;
}

const getWeekStart = (): string => {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - dayOfWeek);
  return startOfWeek.toDateString();
};

const getDayOfWeek = (): number => new Date().getDay();

export function WeeklyChallenge() {
  const [challenge, setChallenge] = useState(challenges[0]);
  const [weekProgress, setWeekProgress] = useState<WeekProgress>({
    days: [false, false, false, false, false, false, false],
    weekStart: getWeekStart(),
  });
  const [todayCompleted, setTodayCompleted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    const challengeIndex = dayOfYear % challenges.length;
    setChallenge(challenges[challengeIndex]);

    // Load week progress
    const savedProgress = localStorage.getItem("weeklyProgress");
    if (savedProgress) {
      const parsed: WeekProgress = JSON.parse(savedProgress);
      if (parsed.weekStart === getWeekStart()) {
        setWeekProgress(parsed);
        setTodayCompleted(parsed.days[getDayOfWeek()]);
      } else {
        // New week, reset progress
        const newProgress: WeekProgress = {
          days: [false, false, false, false, false, false, false],
          weekStart: getWeekStart(),
        };
        setWeekProgress(newProgress);
        localStorage.setItem("weeklyProgress", JSON.stringify(newProgress));
      }
    }
  }, []);

  const handleComplete = () => {
    setIsAnimating(true);
    setTodayCompleted(true);
    
    const newProgress = { ...weekProgress };
    newProgress.days[getDayOfWeek()] = true;
    setWeekProgress(newProgress);
    localStorage.setItem("weeklyProgress", JSON.stringify(newProgress));
    
    setTimeout(() => setIsAnimating(false), 600);
  };

  const completedDays = weekProgress.days.filter(Boolean).length;
  const circumference = 2 * Math.PI * 45;
  const segmentLength = circumference / 7;
  const gapLength = 4;
  const filledSegmentLength = segmentLength - gapLength;

  const getBadge = () => {
    if (completedDays === 7) return { type: "gold", icon: Trophy, label: "Gold Badge" };
    if (completedDays >= 4) return { type: "silver", icon: Award, label: "Silver Badge" };
    if (completedDays >= 1) return { type: "copper", icon: Medal, label: "Copper Badge" };
    return null;
  };

  const badge = getBadge();

  return (
    <div className={cn(
      "glass-card-vibrant p-6 relative overflow-hidden transition-all duration-500",
      isAnimating && "animate-scale-in"
    )}>
      {/* Decorative elements */}
      <div className="absolute -top-10 -right-10 w-40 h-40 orb-gold opacity-10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 orb opacity-10 blur-3xl" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cosmic-gold/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cosmic-gold" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">Weekly Challenge</h3>
              <p className="text-xs text-muted-foreground">{completedDays}/7 days completed</p>
            </div>
          </div>
          
          {badge && (
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
              `badge-${badge.type}`
            )}>
              <badge.icon className="w-6 h-6 text-background" />
            </div>
          )}
        </div>

        {/* Progress Circle */}
        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <svg width="140" height="140" viewBox="0 0 100 100" className="transform -rotate-90">
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(42 95% 58%)" />
                  <stop offset="100%" stopColor="hsl(280 85% 65%)" />
                </linearGradient>
              </defs>
              
              {/* Background segments */}
              {[...Array(7)].map((_, i) => (
                <circle
                  key={`bg-${i}`}
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="hsl(250 25% 18%)"
                  strokeWidth="8"
                  strokeDasharray={`${filledSegmentLength} ${circumference - filledSegmentLength}`}
                  strokeDashoffset={-i * segmentLength}
                  strokeLinecap="round"
                />
              ))}
              
              {/* Filled segments */}
              {weekProgress.days.map((completed, i) => (
                completed && (
                  <circle
                    key={`fill-${i}`}
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="8"
                    strokeDasharray={`${filledSegmentLength} ${circumference - filledSegmentLength}`}
                    strokeDashoffset={-i * segmentLength}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                    style={{
                      filter: 'drop-shadow(0 0 8px hsl(42 95% 58% / 0.5))',
                    }}
                  />
                )
              ))}
            </svg>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl">{challenge.emoji}</span>
            </div>
          </div>
        </div>

        {/* Challenge text */}
        <div className="text-center mb-6">
          <p className="text-lg font-medium text-foreground mb-1">{challenge.text}</p>
          <p className="text-sm text-muted-foreground">Today's universal challenge</p>
        </div>

        {/* Action button */}
        {todayCompleted ? (
          <div className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-cosmic-gold/10 border border-cosmic-gold/20">
            <div className="w-8 h-8 rounded-full bg-cosmic-gold/20 flex items-center justify-center">
              <Check className="w-4 h-4 text-cosmic-gold" />
            </div>
            <span className="font-medium text-cosmic-gold">Day {getDayOfWeek() + 1} Complete!</span>
          </div>
        ) : (
          <Button
            variant="cosmic"
            className="w-full h-12 text-base"
            onClick={handleComplete}
          >
            <Check className="w-5 h-5" />
            Complete Today's Challenge
          </Button>
        )}
      </div>
    </div>
  );
}