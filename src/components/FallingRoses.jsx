import { useMemo } from "react";

/**
 * Recognizable, delicate romantic rose blossom with layered petals & leaves
 * rendered in the active universe's minimal two-tone ink color.
 */
function RoseBloomSvg({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      {/* Outer lush rose petals */}
      <path
        d="M18 6.5c-2.6-2.4-7.2-1.8-8.6 1.5-1.3 3.1.4 6.2 2.4 7.7-2.6.9-4.1 3.7-2.9 6.3 1.4 3 5.7 3.7 9.1 2.2 3.4 1.5 7.7.8 9.1-2.2 1.2-2.6-.3-5.4-2.9-6.3 2-1.5 3.7-4.6 2.4-7.7-1.4-3.3-6-3.9-8.6-1.5z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mid-layer swirling rose petals */}
      <path
        d="M18 10.2c-2.8 0-5 2.1-5 4.8 0 2.9 2.4 5 5.2 5 2.9 0 5-2.2 5-4.9 0-2.5-1.9-4.4-4.3-4.4-2.1 0-3.6 1.5-3.6 3.4 0 1.8 1.4 3 3 3 1.4 0 2.4-1 2.4-2.2 0-1.1-.8-1.8-1.9-1.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Delicate stem & two rose leaves */}
      <path
        d="M18 24.4V33.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M18 29.2c-3-.3-5.2-1.7-6.3-3.7 2.4-.3 4.8.7 6.3 3.7z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 28.4c3-.3 5.2-1.7 6.3-3.7-2.4-.3-4.8.7-6.3 3.7z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Continuous, gentle falling roses across the screen at all times,
 * tinted in the active universe's minimal 2-tone palette.
 */
export function FallingRoses({ dense = false, className = "" }) {
  const roses = useMemo(() => {
    const count = dense ? 24 : 16;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${((i * 19 + 4) % 92) + 4}%`,
      size: 22 + ((i * 5) % 16),
      duration: 12 + ((i * 3.3) % 10),
      delay: -((i * 2.1) % 16),
      sway: (i % 2 === 0 ? 1 : -1) * (22 + (i % 4) * 12),
      spin: (i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 20)
    }));
  }, [dense]);

  return (
    <div className={`falling-roses-layer ${className}`} aria-hidden="true">
      {roses.map((r) => (
        <span
          key={r.id}
          className="falling-rose-item"
          style={{
            left: r.left,
            animationDuration: `${r.duration}s`,
            animationDelay: `${r.delay}s`,
            "--sway": `${r.sway}px`,
            "--spin": `${r.spin}deg`
          }}
        >
          <RoseBloomSvg size={r.size} />
        </span>
      ))}
    </div>
  );
}
