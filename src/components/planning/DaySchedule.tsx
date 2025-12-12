import { TaskCard } from "./TaskCard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const todayTasks = [
  {
    id: "1",
    title: "Review Chemistry Notes",
    time: "9:00 AM",
    category: "study" as const,
    priority: "high" as const,
    why: "Your exam is in 5 days. Reviewing now helps long-term memory.",
  },
  {
    id: "2",
    title: "Coffee with Sarah",
    time: "2:00 PM",
    category: "social" as const,
    priority: "medium" as const,
    why: "Maintaining friendships supports your emotional wellbeing.",
  },
  {
    id: "3",
    title: "Evening Run",
    time: "5:30 PM",
    category: "personal" as const,
    priority: "medium" as const,
    why: "Exercise helps reduce stress and improves sleep quality.",
  },
  {
    id: "4",
    title: "Math Problem Set",
    time: "7:00 PM",
    category: "study" as const,
    priority: "high" as const,
    why: "Due tomorrow. Breaking it into chunks makes it manageable.",
  },
];

export function DaySchedule() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Today</h2>
          <p className="text-sm text-muted-foreground">{today}</p>
        </div>
        <Button variant="glass" size="sm">
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </div>

      <div className="space-y-3">
        {todayTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
