import { useState, useEffect } from "react";
import { Moon, Sun, CloudSun } from "lucide-react";

export function WelcomeHeader() {
  const [greeting, setGreeting] = useState("");
  const [icon, setIcon] = useState<React.ReactNode>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
      setIcon(<Sun className="w-6 h-6 text-cosmic-gold" />);
    } else if (hour < 18) {
      setGreeting("Good afternoon");
      setIcon(<CloudSun className="w-6 h-6 text-cosmic-cyan" />);
    } else {
      setGreeting("Good evening");
      setIcon(<Moon className="w-6 h-6 text-primary" />);
    }
  }, []);

  return (
    <div className="pt-8 pb-6 px-1">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <span className="text-muted-foreground text-sm font-medium">{greeting}</span>
      </div>
      <h1 className="text-3xl font-bold text-foreground">
        Welcome to <span className="text-gradient">InnerSky</span>
      </h1>
      <p className="text-muted-foreground mt-2">
        Your calm space for growth and reflection
      </p>
    </div>
  );
}
