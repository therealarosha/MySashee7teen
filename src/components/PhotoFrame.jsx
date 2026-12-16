import { useState } from "react";
import { motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { usePhotoLightbox } from "../context/PhotoModalContext.jsx";
import { VelocityTilt } from "./MotionPrimitives.jsx";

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

  return (
    <VelocityTilt maxTilt={5} className="photo-tilt-shell">
      <motion.figure
        className={`photo-frame photo-${aspect} is-clickable ${className}`}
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
              {/* Minimal 2-tone Skeleton Handoff placeholder */}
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
    </VelocityTilt>
  );
}
