import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

// 44 hearts exploding in 3 concentric waves across the full laptop screen at 100%!
const BURST_HEARTS = Array.from({ length: 44 }, (_, i) => {
  const wave = i % 3; // 0 = inner, 1 = mid, 2 = wide full-screen burst
  const angle = (i / 44) * Math.PI * 2 + (wave * 0.23);
  const dist =
    wave === 0
      ? 110 + (i % 5) * 28
      : wave === 1
        ? 230 + (i % 6) * 42
        : 390 + (i % 7) * 58;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist * 0.72,
    size: 11 + (i % 4) * 7,
    outline: i % 3 === 1,
    delay: wave * 0.06,
    rotate: (i % 2 === 0 ? 1 : -1) * (15 + (i % 5) * 14)
  };
});

export function HeartLoader({ onComplete }) {
  const [pct, setPct] = useState(0);
  const [burst, setBurst] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2.2);
      setPct(Math.round(eased * 100));

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setBurst(true);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 550);
        }, 1250);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const clipY = 24 - (pct / 100) * 24;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="heart-loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader-center">
            <div className="loader-heart-wrap">
              {/* Expanding pulse rings when loading completes */}
              {burst && (
                <>
                  <motion.span
                    className="loader-shock-ring"
                    initial={{ scale: 0.4, opacity: 0.75 }}
                    animate={{ scale: 5.5, opacity: 0 }}
                    transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.span
                    className="loader-shock-ring"
                    initial={{ scale: 0.3, opacity: 0.5 }}
                    animate={{ scale: 4.2, opacity: 0 }}
                    transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </>
              )}

              <motion.svg
                width="108"
                height="108"
                viewBox="0 0 24 24"
                className="loader-heart-svg"
                animate={
                  burst
                    ? { scale: [1, 1.38, 1.08] }
                    : { scale: [1, 1.07, 1] }
                }
                transition={
                  burst
                    ? { duration: 0.65, ease: "easeOut" }
                    : { duration: 0.85, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <defs>
                  <clipPath id="heartFillClip">
                    <rect x="0" y={clipY} width="24" height="24" />
                  </clipPath>
                </defs>
                <path
                  d={HEART_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  opacity="0.35"
                />
                <path
                  d={HEART_PATH}
                  fill="currentColor"
                  clipPath="url(#heartFillClip)"
                />
              </motion.svg>

              {/* Full-screen multi-wave heart explosion at 100% */}
              {burst && (
                <div className="loader-burst-layer" aria-hidden="true">
                  {BURST_HEARTS.map((h) => (
                    <motion.span
                      key={h.id}
                      className="loader-burst-heart"
                      initial={{ opacity: 1, scale: 0.2, x: 0, y: 0, rotate: 0 }}
                      animate={{
                        opacity: [1, 0.95, 0],
                        scale: [0.2, 1.25, 0.85],
                        x: h.x,
                        y: h.y,
                        rotate: h.rotate
                      }}
                      transition={{
                        duration: 1.15,
                        delay: h.delay,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                    >
                      <HeartSvg size={h.size} outline={h.outline} />
                    </motion.span>
                  ))}
                </div>
              )}
            </div>

            <div className="loader-pct">
              {burst ? "100% → ∞ ♡" : `${pct}%`}
            </div>

            <motion.p
              className="loader-quote"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              From universe to universe, my universe is always my Sashee ♡
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
