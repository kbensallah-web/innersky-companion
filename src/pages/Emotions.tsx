import { AppLayout } from "@/components/layout/AppLayout";
import { ConstellationMap } from "@/components/emotions/ConstellationMap";
import { JournalEntry } from "@/components/emotions/JournalEntry";
import { MoodSelector } from "@/components/emotions/MoodSelector";
import { Heart } from "lucide-react";

const Emotions = () => {
  return (
    <AppLayout>
      <div className="container max-w-lg mx-auto px-4 pt-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Emotional Space</h1>
            <p className="text-sm text-muted-foreground">Your journey through feelings</p>
          </div>
        </div>

        <div className="space-y-5">
          <MoodSelector />
          <JournalEntry />
          <ConstellationMap />
        </div>
      </div>
    </AppLayout>
  );
};

export default Emotions;
