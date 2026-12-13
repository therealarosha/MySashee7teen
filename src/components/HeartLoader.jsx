import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const BURST_HEARTS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 75 + (i % 3) * 28;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: 10 + (i % 3) * 5,
    outline: i % 2 === 0
  };
});

export function HeartLoader({ onComplete }) {
  const [pct, setPct] = useState(0);
  const [burst, setBurst] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    const duration = 2100;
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
        }, 750);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  // Fill rises from y=24 (empty) to y=0 (full)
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
              <motion.svg
                width="104"
                height="104"
                viewBox="0 0 24 24"
                className="loader-heart-svg"
                animate={
                  burst
                    ? { scale: [1, 1.24, 1.06] }
                    : { scale: [1, 1.06, 1] }
                }
                transition={
                  burst
                    ? { duration: 0.55, ease: "easeOut" }
                    : { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <defs>
                  <clipPath id="heartFillClip">
                    <rect x="0" y={clipY} width="24" height="24" />
                  </clipPath>
                </defs>
                {/* Heart outline */}
                <path
                  d={HEART_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.9"
                  opacity="0.35"
                />
                {/* Rising liquid heart fill */}
                <path
                  d={HEART_PATH}
                  fill="currentColor"
                  clipPath="url(#heartFillClip)"
                />
              </motion.svg>

              {/* Heart explosion at 100% */}
              {burst && (
                <div className="loader-burst-layer" aria-hidden="true">
                  {BURST_HEARTS.map((h) => (
                    <motion.span
                      key={h.id}
                      className="loader-burst-heart"
                      initial={{ opacity: 0.95, scale: 0.2, x: 0, y: 0 }}
                      animate={{
                        opacity: 0,
                        scale: 1.15,
                        x: h.x,
                        y: h.y
                      }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <HeartSvg size={h.size} outline={h.outline} />
                    </motion.span>
                  ))}
                </div>
              )}
            </div>

            <div className="loader-pct">
              {burst ? "∞ ♡" : `${pct}%`}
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
