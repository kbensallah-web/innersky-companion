import { AppLayout } from "@/components/layout/AppLayout";
import { DaySchedule } from "@/components/planning/DaySchedule";
import { WeekOverview } from "@/components/planning/WeekOverview";
import { Calendar } from "lucide-react";

const Planning = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cosmic-gold/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-cosmic-gold" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Planning</h1>
            <p className="text-sm text-muted-foreground">Organize your days mindfully</p>
          </div>
        </div>

        <div className="space-y-5">
          <WeekOverview />
          <DaySchedule />
        </div>
      </div>
    </AppLayout>
  );
};

export default Planning;
