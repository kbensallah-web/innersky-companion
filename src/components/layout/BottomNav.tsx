import { Home, Moon, Sparkles, Map, Brain } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Moon, label: "Sky", path: "/sky" },
  { icon: Sparkles, label: "Habits", path: "/habits" },
  { icon: Map, label: "Life Map", path: "/life-map" },
  { icon: Brain, label: "Plan", path: "/planning" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="mx-3 mb-3">
        <div className="glass-card border-primary/10 px-2 py-2 shadow-glow-violet/20">
          <div className="flex items-center justify-around max-w-lg mx-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 relative group",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute inset-0 bg-primary/10 rounded-2xl animate-scale-in" />
                    )}
                    <div className={cn(
                      "relative z-10 transition-transform duration-300",
                      isActive && "scale-110"
                    )}>
                      <item.icon className="w-5 h-5" />
                      {isActive && (
                        <div className="absolute -inset-2 bg-primary/20 rounded-full blur-md -z-10" />
                      )}
                    </div>
                    <span className={cn(
                      "text-[10px] font-medium relative z-10 transition-all duration-300",
                      isActive && "text-primary"
                    )}>
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}