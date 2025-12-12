import { useMemo } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export function StarField() {
  const stars = useMemo(() => {
    const generated: Star[] = [];
    for (let i = 0; i < 80; i++) {
      generated.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    return generated;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Nebula effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-glow opacity-30 blur-3xl animate-pulse-soft" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-glow opacity-25 blur-3xl animate-pulse-soft" style={{ animationDelay: '2s', animationDuration: '10s' }} />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-violet-glow opacity-20 blur-3xl animate-pulse-soft" style={{ animationDelay: '4s', animationDuration: '12s' }} />
      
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
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}