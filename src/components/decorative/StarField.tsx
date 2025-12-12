import { useMemo } from "react";

export function StarField() {
  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Nebula gradient background */}
      <div className="absolute inset-0 bg-nebula-gradient opacity-60" />
      
      {/* Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
      
      {/* Large decorative orbs */}
      <div className="absolute top-20 -left-20 w-40 h-40 orb opacity-20 blur-3xl" />
      <div className="absolute top-1/3 -right-16 w-32 h-32 orb-cyan opacity-15 blur-2xl" />
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 orb-pink opacity-10 blur-2xl" />
    </div>
  );
}
