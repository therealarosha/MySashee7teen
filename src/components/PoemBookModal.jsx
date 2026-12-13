import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { POEM_STATS, POEMS } from "../data/poems.js";
import { HeartSvg } from "./HeartAtmosphere.jsx";

export function PoemBookModal({ isOpen, activePoemIndex, onSelectPoem, onClose }) {
  const poem = POEMS[activePoemIndex] || POEMS[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.stopPropagation();
        onSelectPoem(Math.min(activePoemIndex + 1, POEMS.length - 1));
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.stopPropagation();
        onSelectPoem(Math.max(activePoemIndex - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [isOpen, activePoemIndex, onSelectPoem]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop poem-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="poem-book-shell"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Index */}
            <aside className="poem-index-col">
              <div className="poem-index-head">
                <div className="kicker" style={{ marginBottom: 6 }}>
                  <HeartSvg size={11} />
                  <span>for sashee</span>
                </div>
                <h2 className="poem-book-title">The Poetry Book</h2>
                <p className="poem-book-stats">
                  {POEM_STATS.totalPoems} poems · {POEM_STATS.totalLines} lines ·{" "}
                  {POEM_STATS.totalWords.toLocaleString()} words
                </p>
              </div>

              <div className="poem-index-list">
                {POEMS.map((p, idx) => {
                  const isActive = idx === activePoemIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`poem-index-item ${isActive ? "active" : ""}`}
                      onClick={() => onSelectPoem(idx)}
                    >
                      <span className="poem-index-num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="poem-index-name">{p.title}</span>
                      {isActive && <HeartSvg size={11} />}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Reading Page */}
            <section className="poem-reader-col">
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close poetry book"
              >
                <X size={16} />
              </button>

              <div className="poem-reader-scroll">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={poem.id}
                    className="poem-page"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="poem-page-num">
                      poem {String(activePoemIndex + 1).padStart(2, "0")} of{" "}
                      {POEMS.length}
                    </div>
                    <h3 className="poem-page-title">{poem.title}</h3>
                    <div className="heart-divider" style={{ margin: "16px 0 22px" }}>
                      <span className="divider-line" />
                      <HeartSvg size={12} />
                      <span className="divider-line" />
                    </div>
                    <div className="poem-page-body">{poem.body}</div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="poem-reader-footer">
                <button
                  type="button"
                  className="nav-arrow-btn"
                  disabled={activePoemIndex === 0}
                  onClick={() => onSelectPoem(activePoemIndex - 1)}
                >
                  <ChevronLeft size={16} />
                  <span>previous poem</span>
                </button>
                <span className="poem-reader-hint">♡</span>
                <button
                  type="button"
                  className="nav-arrow-btn"
                  disabled={activePoemIndex === POEMS.length - 1}
                  onClick={() => onSelectPoem(activePoemIndex + 1)}
                >
                  <span>next poem</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
