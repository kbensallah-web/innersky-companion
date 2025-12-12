import { AppLayout } from "@/components/layout/AppLayout";
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { WeeklyChallenge } from "@/components/home/WeeklyChallenge";
import { QuickStats } from "@/components/home/QuickStats";
import { RecentMood } from "@/components/home/RecentMood";

const Index = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4">
        <WelcomeHeader />
        
        <div className="space-y-5">
          <WeeklyChallenge />
          <QuickStats />
          <RecentMood />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;