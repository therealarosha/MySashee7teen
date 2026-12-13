import { useEffect, useRef, useState } from "react";
import { HeartSvg } from "./HeartAtmosphere.jsx";

export function HeartCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    if (coarse) {
      setIsTouch(true);
      return;
    }

    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = Boolean(
        el?.closest("button, a, input, textarea, [role='tab'], .is-clickable")
      );
      setIsPointer(interactive);
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    let rafId;
    const smoothFollow = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.24;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.24;
      setPos({ x: currentRef.current.x, y: currentRef.current.y });
      rafId = requestAnimationFrame(smoothFollow);
    };
    rafId = requestAnimationFrame(smoothFollow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouch || !isVisible) return null;

  return (
    <div
      className={`custom-heart-cursor ${isPointer ? "is-hovering" : ""}`}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }}
      aria-hidden="true"
    >
      <span className="cursor-heart-pulse">
        <HeartSvg size={isPointer ? 22 : 17} />
      </span>
    </div>
  );
}
