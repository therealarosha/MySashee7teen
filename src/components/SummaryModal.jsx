import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function SummaryModal({ isOpen, data, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="summary-card"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close summary"
            >
              <X size={16} />
            </button>

            <div className="summary-kicker">
              MY SASHEE 7TEEN • {data.year}
            </div>
            <h2 className="summary-title">
              {data.recipientName}&apos;s
              <br />
              Sweet {data.age}th
            </h2>

            <div className="summary-grid">
              <div className="summary-box">
                <div className="summary-box-label">Turning</div>
                <div className="summary-box-val">Sweet {data.age} 🎂</div>
              </div>
              <div className="summary-box">
                <div className="summary-box-label">Top Trait</div>
                <div className="summary-box-val">
                  {data.topFive.tracks[0].title}
                </div>
              </div>
              <div className="summary-box">
                <div className="summary-box-label">Aura</div>
                <div className="summary-box-val">Radiant ✨</div>
              </div>
              <div className="summary-box">
                <div className="summary-box-label">Anthem</div>
                <div className="summary-box-val">
                  {data.soundtrack.songTitle.split("(")[0].trim()}
                </div>
              </div>
            </div>

            <div className="summary-tags">
              {data.finale.summaryTags.map((tag) => (
                <span className="summary-tag" key={tag}>
                  #{tag.replace(/\s+/g, "")}
                </span>
              ))}
            </div>

            <p className="summary-footer-note">
              Screenshot to keep this card forever 📸
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
