import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const journalPrompts = [
  "What's on your mind today?",
  "How are you feeling right now?",
  "What made you smile today?",
  "What's one thing you're grateful for?",
  "What's been challenging lately?",
  "What are you looking forward to?",
];

export function JournalEntry() {
  const [entry, setEntry] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const [prompt] = useState(() => 
    journalPrompts[Math.floor(Math.random() * journalPrompts.length)]
  );

  const handleSubmit = () => {
    if (!entry.trim()) return;
    
    setIsSubmitted(true);
    // Simulate AI response
    setTimeout(() => {
      setAiResponse(
        "Thank you for sharing. It sounds like you're navigating through some interesting thoughts today. " +
        "Remember, it's okay to feel this way. Take a moment to breathe and be kind to yourself. " +
        "You're doing better than you think. ✨"
      );
    }, 1500);
  };

  const handleReset = () => {
    setEntry("");
    setIsSubmitted(false);
    setAiResponse("");
  };

  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Daily Reflection</h3>
      </div>

      <p className="text-muted-foreground italic">"{prompt}"</p>

      {!isSubmitted ? (
        <>
          <Textarea
            placeholder="Write your thoughts here..."
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            className="min-h-32 bg-background/50 border-border/50 focus:border-primary resize-none"
          />
          <Button
            onClick={handleSubmit}
            disabled={!entry.trim()}
            className="w-full"
            variant="cosmic"
          >
            <Send className="w-4 h-4" />
            Submit Entry
          </Button>
        </>
      ) : (
        <div className="space-y-4 animate-fade-up">
          <div className="p-4 rounded-xl bg-secondary/50 border border-border/30">
            <p className="text-sm text-foreground/80">{entry}</p>
          </div>

          {aiResponse ? (
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full orb flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-primary">InnerSky AI</span>
              </div>
              <p className="text-sm text-foreground/90 leading-relaxed">{aiResponse}</p>
            </div>
          ) : (
            <div className="flex items-center justify-center py-4">
              <div className="w-8 h-8 orb rounded-full animate-pulse" />
            </div>
          )}

          <Button
            onClick={handleReset}
            variant="outline"
            className="w-full"
          >
            Write Another Entry
          </Button>
        </div>
      )}
    </div>
  );
}
