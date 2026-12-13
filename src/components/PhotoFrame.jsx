import { motion } from "framer-motion";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { usePhotoLightbox } from "../context/PhotoModalContext.jsx";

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

  return (
    <motion.figure
      className={`photo-frame photo-${aspect} is-clickable ${className}`}
      initial={{ opacity: 0, y: 26, rotate: tilt * 1.5 }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: tilt,
        transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }
      }}
      whileHover={{
        y: -6,
        rotate: 0,
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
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
          <img src={src} alt={caption || "Sashee memory"} loading="lazy" />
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
