import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Wraps any scrollable container with iOS/macOS-style GPU-composited
 * rubber-band overscroll pull physics when hitting top or bottom edges.
 */
export function RubberOverscroll({
  as = "div",
  className = "",
  maxPull = 34,
  children,
  ...rest
}) {
  const containerRef = useRef(null);
  const rawY = useMotionValue(0);
  const smoothY = useSpring(rawY, {
    stiffness: 340,
    damping: 26,
    mass: 0.6
  });
  const resetTimerRef = useRef(null);
  const touchStartYRef = useRef(0);
  const pullAccumRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const damp = (delta) => {
      const sign = Math.sign(delta);
      const abs = Math.abs(delta);
      return sign * maxPull * (1 - Math.exp(-abs / 140));
    };

    const scheduleRelease = (delay = 110) => {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        pullAccumRef.current = 0;
        rawY.set(0);
      }, delay);
    };

    const onWheel = (e) => {
      // Only trigger vertical rubber-band when container is at top or bottom boundary
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

      if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
        pullAccumRef.current += -e.deltaY * 0.45;
        rawY.set(damp(pullAccumRef.current));
        scheduleRelease(120);
      } else if (pullAccumRef.current !== 0) {
        pullAccumRef.current = 0;
        rawY.set(0);
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
        pullAccumRef.current = 0;
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - touchStartYRef.current;
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

      if ((atTop && dy > 0) || (atBottom && dy < 0)) {
        rawY.set(damp(dy * 0.7));
      }
    };

    const onTouchEnd = () => {
      pullAccumRef.current = 0;
      rawY.set(0);
    };

    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      clearTimeout(resetTimerRef.current);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [maxPull, rawY]);

  const MotionTag = as === "main" ? motion.main : motion.div;

  return (
    <MotionTag
      ref={containerRef}
      className={className}
      style={{ y: smoothY, willChange: "transform" }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
