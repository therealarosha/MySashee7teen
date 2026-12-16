import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { usePhotoLightbox } from "../context/PhotoModalContext.jsx";

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.5 };

export function PhotoFrame({
  src,
  caption,
  date,
  aspect = "portrait",
  tilt = 0,
  delay = 0.2,
  className = ""
}) {
  const { openPhoto } = usePhotoLightbox();
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);
  const lastPosRef = useRef({ x: 0, y: 0, t: 0 });
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, TILT_SPRING);
  const rotateY = useSpring(rawRy, TILT_SPRING);

  const handleMouseMove = (e) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const now = performance.now();
    const dt = Math.max(12, now - (lastPosRef.current.t || now));
    const vx = (e.clientX - (lastPosRef.current.x || e.clientX)) / dt;
    const vy = (e.clientY - (lastPosRef.current.y || e.clientY)) / dt;
    lastPosRef.current = { x: e.clientX, y: e.clientY, t: now };

    const maxTilt = 5;
    rawRy.set(Math.max(-maxTilt, Math.min(maxTilt, nx * maxTilt * 1.4 + vx * 1.4)));
    rawRx.set(Math.max(-maxTilt, Math.min(maxTilt, -ny * maxTilt * 1.4 - vy * 1.4)));
  };

  const handleMouseLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <motion.figure
      ref={frameRef}
      className={`photo-frame photo-${aspect} is-clickable ${className}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900
      }}
      initial={{ opacity: 0, y: 26, rotate: tilt * 1.5 }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: tilt,
        transition: { duration: 0.72, delay, ease: [0.23, 1, 0.32, 1] }
      }}
      whileHover={{
        y: -6,
        rotate: 0,
        scale: 1.02,
        transition: { type: "spring", stiffness: 360, damping: 24 }
      }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        e.stopPropagation();
        openPhoto({ src, caption, date });
      }}
      title="Click to enlarge ♡"
    >
      <div className="photo-tape" aria-hidden="true" />
      <div className="photo-window">
        {src ? (
          <>
            {!loaded && <div className="photo-skeleton" aria-hidden="true" />}
            <img
              src={src}
              alt={caption || "Sashee memory"}
              loading="lazy"
              className={`photo-img-handoff ${loaded ? "is-loaded" : ""}`}
              onLoad={() => setLoaded(true)}
            />
          </>
        ) : (
          <div className="photo-placeholder">
            <HeartSvg size={26} outline className="placeholder-heart" />
            <span className="placeholder-label">sashee&apos;s photo</span>
          </div>
        )}
      </div>
      {(caption || date) && (
        <figcaption className="photo-caption-bar">
          <span className="photo-caption-text">{caption}</span>
          {date && <span className="photo-date-tag">{date}</span>}
        </figcaption>
      )}
    </motion.figure>
  );
}
