import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

export function HeartSvg({ size = 18, outline = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={outline ? "none" : "currentColor"}
      stroke="currentColor"
      strokeWidth={outline ? 1.5 : 0}
      className={className}
      aria-hidden="true"
    >
      <path d={HEART_PATH} />
    </svg>
  );
}

export function HeartAtmosphere({ clickHearts = [], extraDense = false }) {
  const ambientHearts = useMemo(() => {
    const count = extraDense ? 24 : 14;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${((i * 19 + 7) % 94) + 3}%`,
      size: 12 + ((i * 7) % 18),
      duration: 13 + ((i * 5) % 11),
      delay: -((i * 2.3) % 14),
      drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8),
      outline: i % 3 !== 0
    }));
  }, [extraDense]);

  return (
    <div className="heart-atmosphere" aria-hidden="true">
      {ambientHearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            "--drift": `${h.drift}px`
          }}
        >
          <HeartSvg size={h.size} outline={h.outline} />
        </span>
      ))}

      <AnimatePresence>
        {clickHearts.map((ch) => (
          <motion.span
            key={ch.id}
            className="click-heart"
            initial={{
              opacity: 0.9,
              scale: 0.4,
              x: ch.x,
              y: ch.y,
              rotate: ch.rotate
            }}
            animate={{
              opacity: 0,
              scale: 1.15,
              x: ch.x + ch.driftX,
              y: ch.y - 78,
              rotate: ch.rotate * 1.4
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeartSvg size={ch.size} outline={ch.outline} />
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
