import { useMemo } from "react";
import { Stars } from "lucide-react";

export function WelcomeHeader() {
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 6) return { text: "Night owl mode", emoji: "🌙" };
    if (hour < 12) return { text: "Good morning", emoji: "☀️" };
    if (hour < 17) return { text: "Good afternoon", emoji: "🌤️" };
    if (hour < 21) return { text: "Good evening", emoji: "🌅" };
    return { text: "Good night", emoji: "✨" };
  }, []);

  return (
    <div className="pt-8 pb-6 relative">
      {/* Floating decorative orb */}
      <div className="absolute top-4 right-0 w-20 h-20 orb opacity-20 blur-2xl animate-float" />
      
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{greeting.emoji}</span>
            <span className="text-sm font-medium text-muted-foreground">{greeting.text}</span>
          </div>
          
          <h1 className="font-display text-3xl font-bold">
            <span className="text-gradient">Welcome back</span>
          </h1>
          
          <p className="text-muted-foreground mt-1 text-sm">
            Your peaceful space awaits you
          </p>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center animate-glow">
          <Stars className="w-7 h-7 text-primary" />
        </div>
      </div>
    </div>
  );
}