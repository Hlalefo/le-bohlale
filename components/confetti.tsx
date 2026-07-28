"use client";

const COLORS = ["#C9A15C", "#34D399", "#F0B429", "#F5F3EE", "#7FA592"];

export function Confetti() {
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-0 overflow-visible">
      {pieces.map((i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.4;
        const color = COLORS[i % COLORS.length];
        const size = 5 + Math.random() * 4;
        return (
          <span
            key={i}
            className="absolute top-0 animate-confetti-fall"
            style={{
              left: `${left}%`,
              width: size,
              height: size * 0.4,
              backgroundColor: color,
              animationDelay: `${delay}s`,
              borderRadius: 1,
            }}
          />
        );
      })}
    </div>
  );
}
