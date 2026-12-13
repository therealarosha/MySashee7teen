import { useMemo } from "react";

function RoseSvg({ size = 20, variant = "rose" }) {
  if (variant === "petal") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2C8.2 5.4 6 9.2 6 13.2 6 17.5 8.7 21 12 22c3.3-1 6-4.5 6-8.8C18 9.2 15.8 5.4 12 2z" />
      </svg>
    );
  }

  // Minimalist delicate line-art rose bloom
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 11.5c1.6 0 2.5-1.1 2.5-2.3 0-1.5-1.3-2.5-2.7-2.5-1.9 0-3.3 1.5-3.3 3.4 0 2.4 2 4.1 4.4 4.1 2.8 0 4.8-2.2 4.8-5 0-3-2.4-5.2-5.7-5.2-3.4 0-6 2.6-6 6 0 3.7 2.8 6.4 6.5 6.4" />
      <path d="M12 16.4V22" />
      <path d="M12 19.2c-1.8-.3-3-1.2-3.6-2.4" />
      <path d="M12 18.4c1.6-.4 2.8-1.2 3.4-2.3" />
    </svg>
  );
}

/**
 * Continuous, gentle falling roses & petals across the screen at all times,
 * tinted in the active universe's minimal 2-tone palette.
 */
export function FallingRoses({ dense = false, className = "" }) {
  const pieces = useMemo(() => {
    const count = dense ? 24 : 15;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${((i * 17 + 5) % 94) + 3}%`,
      size: i % 3 === 0 ? 18 + (i % 4) * 4 : 10 + (i % 3) * 4,
      variant: i % 3 === 0 ? "rose" : "petal",
      duration: 11 + ((i * 3.7) % 10),
      delay: -((i * 1.9) % 14),
      sway: (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 12),
      spin: (i % 2 === 0 ? 1 : -1) * (120 + (i % 3) * 70)
    }));
  }, [dense]);

  return (
    <div className={`falling-roses-layer ${className}`} aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`falling-rose-item is-${p.variant}`}
          style={{
            left: p.left,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--sway": `${p.sway}px`,
            "--spin": `${p.spin}deg`
          }}
        >
          <RoseSvg size={p.size} variant={p.variant} />
        </span>
      ))}
    </div>
  );
}
