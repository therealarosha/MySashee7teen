import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * 2D Rubber-Band Past the Edge Overscroll:
 * Supports both vertical (top/bottom) and horizontal (left/right) elastic pull
 * past container boundaries with logarithmic damping and GPU spring snap-back.
 */
export function RubberOverscroll({
  as = "div",
  className = "",
  maxPull = 34,
  enableHorizontal = false,
  children,
  ...rest
}) {
  const containerRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 360, damping: 26, mass: 0.55 });
  const smoothY = useSpring(rawY, { stiffness: 360, damping: 26, mass: 0.55 });
  const resetTimerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const pullAccumRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const damp = (delta) => {
      const sign = Math.sign(delta);
      const abs = Math.abs(delta);
      return sign * maxPull * (1 - Math.exp(-abs / 135));
    };

    const scheduleRelease = (delay = 105) => {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        pullAccumRef.current = { x: 0, y: 0 };
        rawX.set(0);
        rawY.set(0);
      }, delay);
    };

    const onWheel = (e) => {
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      let pulled = false;

      if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
        pullAccumRef.current.y += -e.deltaY * 0.45;
        rawY.set(damp(pullAccumRef.current.y));
        pulled = true;
      }

      if (enableHorizontal && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        const atLeft = el.scrollLeft <= 1;
        const atRight = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
        if ((atLeft && e.deltaX < 0) || (atRight && e.deltaX > 0)) {
          pullAccumRef.current.x += -e.deltaX * 0.45;
          rawX.set(damp(pullAccumRef.current.x));
          pulled = true;
        }
      }

      if (pulled) {
        scheduleRelease(110);
      } else if (pullAccumRef.current.x !== 0 || pullAccumRef.current.y !== 0) {
        pullAccumRef.current = { x: 0, y: 0 };
        rawX.set(0);
        rawY.set(0);
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        pullAccumRef.current = { x: 0, y: 0 };
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartRef.current.x;
      const dy = e.touches[0].clientY - touchStartRef.current.y;
      const atTop = el.scrollTop <= 1;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;

      if ((atTop && dy > 0) || (atBottom && dy < 0)) {
        rawY.set(damp(dy * 0.7));
      }
      if (enableHorizontal && Math.abs(dx) > Math.abs(dy)) {
        const atLeft = el.scrollLeft <= 1;
        const atRight = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
        if ((atLeft && dx > 0) || (atRight && dx < 0)) {
          rawX.set(damp(dx * 0.65));
        }
      }
    };

    const onTouchEnd = () => {
      pullAccumRef.current = { x: 0, y: 0 };
      rawX.set(0);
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
  }, [maxPull, enableHorizontal, rawX, rawY]);

  const MotionTag = as === "main" ? motion.main : motion.div;

  return (
    <MotionTag
      ref={containerRef}
      className={className}
      style={{ x: smoothX, y: smoothY, willChange: "transform" }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
