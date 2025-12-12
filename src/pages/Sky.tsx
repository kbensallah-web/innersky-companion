import { AppLayout } from "@/components/layout/AppLayout";
import { Moon } from "lucide-react";

const Sky = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Moon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Your Sky</h1>
            <p className="text-sm text-muted-foreground">Emotional constellation map</p>
          </div>
        </div>
        
        <div className="glass-card p-6 text-center">
          <p className="text-muted-foreground">Sky conversation & mood graph coming soon...</p>
        </div>
      </div>
    </AppLayout>
  );
};

export default Sky;