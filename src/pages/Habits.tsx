import { AppLayout } from "@/components/layout/AppLayout";
import { HabitCard } from "@/components/habits/HabitCard";
import { AISuggestions } from "@/components/habits/AISuggestions";
import { Target } from "lucide-react";

const myHabits = [
  {
    id: "1",
    name: "Morning Meditation",
    emoji: "🧘",
    description: "5 minutes of mindful breathing",
    progress: 5,
    target: 7,
  },
  {
    id: "2",
    name: "Read Before Bed",
    emoji: "📖",
    description: "Read for at least 15 minutes",
    progress: 3,
    target: 7,
  },
  {
    id: "3",
    name: "Walk Outside",
    emoji: "🚶",
    description: "Take a short walk for fresh air",
    progress: 6,
    target: 7,
  },
];

const Habits = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cosmic-cyan/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-cosmic-cyan" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Habits & Goals</h1>
            <p className="text-sm text-muted-foreground">Build better routines</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-3">This Week</h2>
            <div className="space-y-3">
              {myHabits.map((habit) => (
                <HabitCard key={habit.id} habit={habit} />
              ))}
            </div>
          </div>

          <AISuggestions />
        </div>
      </div>
    </AppLayout>
  );
};

export default Habits;
