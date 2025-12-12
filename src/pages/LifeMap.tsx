import { AppLayout } from "@/components/layout/AppLayout";
import { Map } from "lucide-react";

const LifeMap = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cosmic-cyan/20 flex items-center justify-center">
            <Map className="w-5 h-5 text-cosmic-cyan" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">Life Map</h1>
            <p className="text-sm text-muted-foreground">Studies, Social & Personal</p>
          </div>
        </div>
        
        <div className="glass-card p-6 text-center">
          <p className="text-muted-foreground">Life Map categories coming soon...</p>
        </div>
      </div>
    </AppLayout>
  );
};

export default LifeMap;