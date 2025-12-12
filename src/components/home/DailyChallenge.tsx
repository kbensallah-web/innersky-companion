import { useState, useEffect } from "react";
import { Sparkles, Check, RefreshCw } from "lucide-react";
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

export function DailyChallenge() {
  const [challenge, setChallenge] = useState(challenges[0]);
  const [completed, setCompleted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Get today's challenge based on the date
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    const challengeIndex = dayOfYear % challenges.length;
    setChallenge(challenges[challengeIndex]);
    
    // Check if already completed today
    const completedDate = localStorage.getItem("challengeCompleted");
    if (completedDate === today.toDateString()) {
      setCompleted(true);
    }
  }, []);

  const handleComplete = () => {
    setIsAnimating(true);
    setCompleted(true);
    localStorage.setItem("challengeCompleted", new Date().toDateString());
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className={cn(
      "glass-card p-6 relative overflow-hidden transition-all duration-500",
      completed && "border-cosmic-gold/30",
      isAnimating && "animate-scale-in"
    )}>
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-32 h-32 orb-gold opacity-10 blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-cosmic-gold" />
          <span className="text-sm font-medium text-cosmic-gold">Today's Challenge</span>
        </div>

        <div className="flex items-start gap-4">
          <div className="text-4xl">{challenge.emoji}</div>
          <div className="flex-1">
            <p className="text-lg font-medium text-foreground leading-relaxed">
              {challenge.text}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Small steps lead to big changes
            </p>
          </div>
        </div>

        <div className="mt-5">
          {completed ? (
            <div className="flex items-center gap-2 text-cosmic-gold">
              <div className="w-8 h-8 rounded-full bg-cosmic-gold/20 flex items-center justify-center">
                <Check className="w-4 h-4" />
              </div>
              <span className="font-medium">Completed! Well done ✨</span>
            </div>
          ) : (
            <Button
              variant="glow"
              className="w-full"
              onClick={handleComplete}
            >
              <Check className="w-4 h-4" />
              Mark as Done
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
