import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { FallingRoses } from "./FallingRoses.jsx";

export function PhotoLightbox({ photo, onClose }) {
  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="modal-backdrop lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          {/* Extra romantic rose shower when inspecting a photo up close */}
          <FallingRoses dense className="lightbox-roses" />

          <motion.figure
            className="lightbox-polaroid"
            initial={{ opacity: 0, scale: 0.84, y: 20, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Close enlarged photo"
            >
              <X size={17} />
            </button>

            <div className="lightbox-image-box">
              {photo.src ? (
                <img src={photo.src} alt={photo.caption || "Sashee keepsake"} />
              ) : (
                <div className="lightbox-placeholder">
                  <HeartSvg size={42} outline />
                  <span>{photo.caption || "sashee's keepsake photo ♡"}</span>
                  <small>ready for your real picture</small>
                </div>
              )}
            </div>

            <figcaption className="lightbox-caption-bar">
              <span className="lightbox-caption">
                {photo.caption || "my favorite memory ♡"}
              </span>
              {photo.date && (
                <span className="lightbox-date">{photo.date}</span>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
