import { Flame, Heart, BookOpen } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: "purple" | "cyan" | "gold";
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  const colorClasses = {
    purple: "text-primary bg-primary/10",
    cyan: "text-cosmic-cyan bg-cosmic-cyan/10",
    gold: "text-cosmic-gold bg-cosmic-gold/10",
  };

  return (
    <div className="glass-card p-4 flex-1">
      <div className={`w-10 h-10 rounded-xl ${colorClasses[color]} flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

export function QuickStats() {
  return (
    <div className="flex gap-3">
      <StatCard
        icon={<Flame className="w-5 h-5" />}
        label="Day Streak"
        value="7"
        color="gold"
      />
      <StatCard
        icon={<Heart className="w-5 h-5" />}
        label="Mood Score"
        value="8.2"
        color="purple"
      />
      <StatCard
        icon={<BookOpen className="w-5 h-5" />}
        label="Entries"
        value="23"
        color="cyan"
      />
    </div>
  );
}
