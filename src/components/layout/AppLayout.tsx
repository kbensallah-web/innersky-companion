import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { StarField } from "../decorative/StarField";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <StarField />
      <main className="relative z-10 pb-24 min-h-screen">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
