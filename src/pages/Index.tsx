import { AppLayout } from "@/components/layout/AppLayout";
import { WelcomeHeader } from "@/components/home/WelcomeHeader";
import { DailyChallenge } from "@/components/home/DailyChallenge";
import { QuickStats } from "@/components/home/QuickStats";
import { RecentMood } from "@/components/home/RecentMood";

const Index = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4">
        <WelcomeHeader />
        
        <div className="space-y-5">
          <DailyChallenge />
          <QuickStats />
          <RecentMood />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
