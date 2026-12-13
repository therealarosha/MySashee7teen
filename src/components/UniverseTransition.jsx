import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";

export const JUMP_TOTAL_MS = 2450;
export const JUMP_SWITCH_MS = 1050;

export function UniverseTransition({ jumpState }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!jumpState) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let rafId;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = 150;
    const stars = Array.from({ length: starCount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.08 + Math.random() * 0.92;
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        z: 0.15 + Math.random() * 1.15,
        prevZ: 0.15 + Math.random() * 1.15,
        weight: 0.8 + Math.random() * 1.6
      };
    });

    const startTime = performance.now();

    const draw = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / JUMP_TOTAL_MS, 1);

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;
      const spread = Math.max(w, h) * 0.72;

      // Read current 2-tone ink color dynamically so stars morph color mid-jump
      const ink =
        getComputedStyle(canvas).getPropertyValue("--ink").trim() || "#ffffff";

      ctx.clearRect(0, 0, w, h);

      // Speed curve: ramp up fast -> hold light-speed -> decelerate smoothly
      let speed;
      let streakFactor;
      if (t < 0.22) {
        const p = t / 0.22;
        speed = 0.008 + p * p * 0.045;
        streakFactor = 0.4 + p * 2.2;
      } else if (t < 0.76) {
        speed = 0.053;
        streakFactor = 2.8;
      } else {
        const p = (t - 0.76) / 0.24;
        const easeOut = 1 - p;
        speed = 0.005 + easeOut * easeOut * 0.048;
        streakFactor = 0.25 + easeOut * 2.55;
      }

      // Overall alpha envelope
      let globalAlpha = 1;
      if (t < 0.12) globalAlpha = t / 0.12;
      else if (t > 0.82) globalAlpha = (1 - t) / 0.18;

      ctx.strokeStyle = ink;
      ctx.lineCap = "round";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.prevZ = s.z;
        s.z -= speed;

        if (s.z <= 0.03) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 0.08 + Math.random() * 0.92;
          s.x = Math.cos(angle) * radius;
          s.y = Math.sin(angle) * radius;
          s.z = 1.15 + Math.random() * 0.25;
          s.prevZ = s.z;
          continue;
        }

        const sx = cx + (s.x / s.z) * spread;
        const sy = cy + (s.y / s.z) * spread;

        // Stretch tail backward along radial vector for true Star Wars hyperspace streaks
        const tailZ = s.z + speed * streakFactor * 1.45;
        const px = cx + (s.x / tailZ) * spread;
        const py = cy + (s.y / tailZ) * spread;

        // Keep center reading zone gently clear so the quote stays effortless to read
        const distFromCenter = Math.hypot(sx - cx, sy - cy);
        const centerFade = Math.min(Math.max((distFromCenter - 70) / 150, 0.12), 1);

        const depthAlpha = Math.min(1, (1.2 - s.z) * 1.1);
        ctx.globalAlpha = Math.max(0, globalAlpha * depthAlpha * centerFade * 0.85);
        ctx.lineWidth = s.weight * Math.min(2.2, 0.65 / s.z);

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      if (t < 1) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [jumpState]);

  return (
    <AnimatePresence>
      {jumpState && (
        <motion.div
          key={jumpState.key}
          className="hyperspace-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          aria-live="polite"
        >
          <canvas ref={canvasRef} className="hyperspace-canvas" />

          {/* Minimal 2-tone hyperspace center message — held long enough to read comfortably */}
          <motion.div
            className="hyperspace-message"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.92, 1, 1.02, 1.06],
              y: [12, 0, 0, -10]
            }}
            transition={{
              duration: JUMP_TOTAL_MS / 1000,
              times: [0, 0.2, 0.78, 1],
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <div className="hyperspace-tag">
              jumping to universe {String(jumpState.targetIndex + 1).padStart(2, "0")} ·{" "}
              {jumpState.targetName}
            </div>
            <div className="hyperspace-quote">
              From universe to universe,
              <br />
              my universe is always my Sashee ♡
            </div>
            <div className="hyperspace-hearts" aria-hidden="true">
              <HeartSvg size={11} outline />
              <HeartSvg size={15} />
              <HeartSvg size={11} outline />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
