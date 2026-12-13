import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { POEM_STATS } from "../data/poems.js";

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
            className="keepsake-modal"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close keepsake card"
            >
              <X size={16} />
            </button>

            <div className="modal-kicker">
              <HeartSvg size={12} />
              <span>january 1st · sweet {data.age} keepsake</span>
              <HeartSvg size={12} />
            </div>

            <h2 className="modal-title">
              Happy 17th, {data.recipientName}
            </h2>
            <p className="modal-handwritten">
              “you are so deeply, endlessly loved — today and every single day.”
            </p>

            <div className="modal-facts">
              <div className="modal-fact">
                <span className="modal-fact-label">Celebrating</span>
                <span className="modal-fact-value">Sweet {data.age} ♡</span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Poems Written</span>
                <span className="modal-fact-value">
                  {POEM_STATS.totalPoems} poems ({POEM_STATS.totalLines} lines)
                </span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Our Song</span>
                <span className="modal-fact-value">{data.soundtrack.songTitle}</span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Always</span>
                <span className="modal-fact-value">My {data.nickname} ♡</span>
              </div>
            </div>

            <p className="modal-footnote">
              save a screenshot of this little card whenever you want a reminder ♡
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
