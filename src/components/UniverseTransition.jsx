import { AnimatePresence, motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";

const STARS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: `${((i * 23 + 9) % 86) + 7}%`,
  left: `${((i * 31 + 5) % 88) + 6}%`,
  size: 2 + (i % 3) * 1.5,
  delay: (i % 5) * 0.03
}));

export function UniverseTransition({ jumpKey, universeNumber, universeName }) {
  return (
    <AnimatePresence>
      {jumpKey > 0 && (
        <motion.div
          key={jumpKey}
          className="universe-warp-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.95, 0] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.78, times: [0, 0.35, 1], ease: "easeInOut" }}
          aria-hidden="true"
        >
          {/* Minimal 2-tone expanding orbital portals */}
          <motion.div
            className="warp-ring ring-1"
            initial={{ scale: 0.35, opacity: 0.7 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="warp-ring ring-2"
            initial={{ scale: 0.2, opacity: 0.5 }}
            animate={{ scale: 1.85, opacity: 0 }}
            transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Delicate starlight dots streaking softly */}
          {STARS.map((s) => (
            <motion.span
              key={s.id}
              className="warp-star"
              style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 0.85, 0], scale: [0.4, 1.5, 0.2] }}
              transition={{ duration: 0.65, delay: s.delay }}
            />
          ))}

          {/* Poetic universe whisper */}
          <motion.div
            className="warp-whisper"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: [0, 1, 0], y: [8, 0, -8], scale: [0.96, 1, 1.03] }}
            transition={{ duration: 0.75, times: [0, 0.38, 1] }}
          >
            <span className="warp-universe-tag">
              universe {String(universeNumber).padStart(2, "0")} · {universeName}
            </span>
            <span className="warp-line">
              <HeartSvg size={13} />
              <span>from universe to universe, my universe is always my Sashee</span>
              <HeartSvg size={13} />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
