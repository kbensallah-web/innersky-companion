import { cn } from "@/lib/utils";

const weekData = [
  { day: "Mon", tasks: 4, completed: 2, hasExam: false },
  { day: "Tue", tasks: 3, completed: 3, hasExam: false },
  { day: "Wed", tasks: 5, completed: 0, hasExam: false },
  { day: "Thu", tasks: 2, completed: 0, hasExam: false },
  { day: "Fri", tasks: 3, completed: 0, hasExam: true },
  { day: "Sat", tasks: 1, completed: 0, hasExam: false },
  { day: "Sun", tasks: 2, completed: 0, hasExam: false },
];

export function WeekOverview() {
  const today = new Date().getDay();
  const adjustedToday = today === 0 ? 6 : today - 1; // Adjust for Monday start

  return (
    <div className="glass-card p-5">
      <h3 className="font-semibold text-foreground mb-4">Week Overview</h3>

      <div className="grid grid-cols-7 gap-2">
        {weekData.map((day, index) => {
          const isToday = index === adjustedToday;
          const completionRate = day.tasks > 0 ? (day.completed / day.tasks) * 100 : 0;

          return (
            <div
              key={day.day}
              className={cn(
                "flex flex-col items-center p-2 rounded-xl transition-all",
                isToday && "bg-primary/10 ring-2 ring-primary"
              )}
            >
              <span className={cn(
                "text-xs font-medium",
                isToday ? "text-primary" : "text-muted-foreground"
              )}>
                {day.day}
              </span>
              
              <div className="relative w-8 h-8 mt-2">
                <svg className="w-8 h-8 transform -rotate-90">
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    className="text-secondary"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray={`${completionRate * 0.75} 100`}
                    className="text-primary"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-foreground">
                  {day.tasks}
                </span>
              </div>

              {day.hasExam && (
                <span className="text-xs text-cosmic-gold mt-1">📝</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-border/30 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-secondary" />
          <span>Remaining</span>
        </div>
      </div>
    </div>
  );
}
