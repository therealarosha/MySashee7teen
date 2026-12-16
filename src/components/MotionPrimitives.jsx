import { useRef } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Check } from "lucide-react";

const MAGNET_SPRING = { stiffness: 340, damping: 22, mass: 0.4 };
const TILT_SPRING = { stiffness: 280, damping: 24, mass: 0.48 };

/**
 * Magnetic Button — subtly pulls toward the cursor on hover and springs back on leave.
 * Built with Fitts's Law & Doherty Threshold (< 180ms tactile response).
 */
export function MagneticButton({
  strength = 0.24,
  maxOffset = 7,
  className = "",
  children,
  onClick,
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNET_SPRING);
  const y = useSpring(rawY, MAGNET_SPRING);

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      className={className}
      disabled={disabled}
      style={{ x, y }}
      whileTap={disabled ? undefined : { scale: 0.955 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

/**
 * Crossfade Icons with a Blur — silky 160ms blur-scale swap whenever an icon changes state.
 */
export function BlurCrossfadeIcon({ iconKey, children, className = "" }) {
  return (
    <span className={`blur-icon-slot ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={iconKey}
          className="blur-icon-inner"
          initial={{ opacity: 0, scale: 0.72, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.72, filter: "blur(4px)" }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Reveal with Mask — editorial clip-path veil reveal (< 380ms Doherty-friendly).
 */
export function MaskReveal({ delay = 0, className = "", children }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.15, y: 10 }}
      animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Velocity Tilt Wrapper — subtle, spring-damped 3D tilt responding to pointer position & velocity.
 */
export function VelocityTilt({
  maxTilt = 5.5,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);
  const lastPosRef = useRef({ x: 0, y: 0, t: 0 });
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, TILT_SPRING);
  const rotateY = useSpring(rawRy, TILT_SPRING);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const now = performance.now();
    const dt = Math.max(12, now - (lastPosRef.current.t || now));
    const vx = (e.clientX - (lastPosRef.current.x || e.clientX)) / dt;
    const vy = (e.clientY - (lastPosRef.current.y || e.clientY)) / dt;
    lastPosRef.current = { x: e.clientX, y: e.clientY, t: now };

    const targetRy = Math.max(-maxTilt, Math.min(maxTilt, nx * maxTilt * 1.5 + vx * 1.6));
    const targetRx = Math.max(-maxTilt, Math.min(maxTilt, -ny * maxTilt * 1.5 - vy * 1.6));
    rawRx.set(targetRx);
    rawRy.set(targetRy);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
        transformStyle: "preserve-3d",
        willChange: "transform"
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Button-to-Progress Loading Morph + Pulse to Confirm:
 * idle -> loading (< 380ms Doherty progress fill) -> done (pulse-to-confirm ripple + check) -> idle
 */
export function MorphActionButton({
  status = "idle", // "idle" | "loading" | "done"
  idleLabel,
  loadingLabel = "saving…",
  doneLabel = "saved ♡",
  className = "solid-cta",
  type = "button",
  disabled = false,
  onClick,
  icon
}) {
  const isBusy = status === "loading";
  const isDone = status === "done";

  return (
    <MagneticButton
      type={type}
      className={`${className} morph-action-btn ${isBusy ? "is-loading" : ""} ${isDone ? "is-done confirm-pulse-pop" : ""}`}
      disabled={disabled || isBusy}
      onClick={onClick}
    >
      {isBusy && (
        <motion.span
          className="morph-progress-fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
        />
      )}
      {isDone && (
        <motion.span
          className="confirm-ripple-ring"
          initial={{ scale: 0.85, opacity: 0.7 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
          aria-hidden="true"
        />
      )}
      <span className="morph-btn-content">
        <AnimatePresence mode="wait" initial={false}>
          {isBusy ? (
            <motion.span
              key="loading"
              className="morph-btn-row"
              initial={{ opacity: 0, filter: "blur(3px)", y: 5 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(3px)", y: -5 }}
              transition={{ duration: 0.14 }}
            >
              <span className="morph-spinner" aria-hidden="true" />
              <span>{loadingLabel}</span>
            </motion.span>
          ) : isDone ? (
            <motion.span
              key="done"
              className="morph-btn-row"
              initial={{ opacity: 0, scale: 0.8, filter: "blur(3px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ type: "spring", stiffness: 480, damping: 24 }}
            >
              <Check size={14} />
              <span>{doneLabel}</span>
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              className="morph-btn-row"
              initial={{ opacity: 0, filter: "blur(3px)", y: 5 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(3px)", y: -5 }}
              transition={{ duration: 0.14 }}
            >
              {icon}
              <span>{idleLabel}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </MagneticButton>
  );
}
