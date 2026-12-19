import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HTMLFlipBook from "react-pageflip";
import { ChevronLeft, ChevronRight, List, X } from "lucide-react";
import { POEM_STATS, POEMS } from "../data/poems.js";
import { POEM_EASTER_EGGS } from "../data/poemEasterEggs.js";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { MagneticButton } from "./MotionPrimitives.jsx";

/**
 * Builds physical FlipHTML-style book pages (34 total = Front Cover + Dedication + 31 Poems + Back Cover):
 * Page 0: Hard Front Cover ("31 Poems for Sashee")
 * Page 1: Opening Dedication / Contents Intro
 * Pages 2..32: Poems 01..31
 * Page 33: Hard Back Cover ("Forever yours, Arosha ♡")
 */
function buildPages() {
  return [
    {
      type: "front-cover",
      density: "hard",
      pageNum: "cover",
      title: "31 Poems\nfor Sashee",
      subtitle: "every word written with you in my heart ♡"
    },
    {
      type: "dedication",
      density: "soft",
      pageNum: "i",
      title: "For My Babygirl",
      subtitle:
        "Drag any corner to curl the page like a real book — and tap carefully inside every poem to uncover all 31 hidden secrets ♡"
    },
    ...POEMS.map((p, idx) => ({
      type: "poem",
      density: "soft",
      poemId: p.id,
      poemIndex: idx,
      pageNum: String(idx + 1).padStart(2, "0"),
      title: p.title,
      body: p.body
    })),
    {
      type: "back-cover",
      density: "hard",
      pageNum: "∞",
      title: "Always Yours,\nArosha ♡",
      subtitle: "from universe to universe, my universe is always my Sashee"
    }
  ];
}

const EGG_BURST = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const dist = 34 + (i % 3) * 18;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 12,
    size: 8 + (i % 3) * 3,
    outline: i % 2 === 1
  };
});

function InteractivePoemBody({ poemId, body, isFound, onDiscover }) {
  const egg = POEM_EASTER_EGGS[poemId];
  const [justDiscovered, setJustDiscovered] = useState(false);

  if (!egg) {
    return <p className="book-poem-body">{body}</p>;
  }

  const triggerDiscovery = (e) => {
    e.stopPropagation();
    setJustDiscovered(true);
    onDiscover(poemId);
    setTimeout(() => setJustDiscovered(false), 1100);
  };

  const lines = body.split("\n");
  let triggerMatched = false;

  return (
    <div className="book-poem-body">
      {lines.map((line, lineIdx) => {
        const isAcrosticLine = egg.isAcrostic && lineIdx < 4 && line.length > 0;
        const lowerLine = line.toLowerCase();
        const lowerTrigger = egg.trigger.toLowerCase();
        const matchIdx = !triggerMatched ? lowerLine.indexOf(lowerTrigger) : -1;

        if (matchIdx !== -1) {
          triggerMatched = true;
          const before = line.slice(0, matchIdx);
          const matched = line.slice(matchIdx, matchIdx + egg.trigger.length);
          const after = line.slice(matchIdx + egg.trigger.length);

          return (
            <div className="poem-line-row" key={lineIdx}>
              {before}
              <span className="secret-word-anchor">
                <motion.button
                  type="button"
                  className={`secret-poem-word is-clickable ${isFound ? "is-discovered" : ""}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={triggerDiscovery}
                  animate={justDiscovered ? { scale: [1, 1.28, 1.05] } : { scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                >
                  {matched}
                </motion.button>
                {justDiscovered && (
                  <span className="egg-burst-layer" aria-hidden="true">
                    {EGG_BURST.map((h) => (
                      <motion.span
                        key={h.id}
                        className="egg-burst-heart"
                        initial={{ opacity: 1, scale: 0.2, x: 0, y: 0 }}
                        animate={{
                          opacity: 0,
                          scale: 1.15,
                          x: h.x,
                          y: h.y
                        }}
                        transition={{ duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <HeartSvg size={h.size} outline={h.outline} />
                      </motion.span>
                    ))}
                  </span>
                )}
              </span>
              {after}
            </div>
          );
        }

        if (isAcrosticLine) {
          return (
            <div
              className="poem-line-row is-clickable"
              key={lineIdx}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={triggerDiscovery}
            >
              <motion.span
                className={`acrostic-letter ${isFound ? "is-glowing" : ""}`}
                animate={
                  isFound ? { scale: [1, 1.45, 1.2], y: [0, -3, 0] } : { scale: 1 }
                }
                transition={{ duration: 0.55, delay: lineIdx * 0.14 }}
              >
                {line[0]}
              </motion.span>
              {line.slice(1)}
            </div>
          );
        }

        return (
          <div className="poem-line-row" key={lineIdx}>
            {line || "\u00A0"}
          </div>
        );
      })}

      <AnimatePresence>
        {isFound && (
          <motion.div
            className="poem-easter-reveal"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <motion.span
              animate={{ scale: [1, 1.28, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ display: "inline-flex" }}
            >
              <HeartSvg size={13} />
            </motion.span>
            <span>{egg.secret}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * ForwardRef Physical Book Page required by react-pageflip (StPageFlip)
 */
const FlipPage = forwardRef(function FlipPage(
  { page, pageIndex, onOpenContents, foundEggs, onDiscoverEgg },
  ref
) {
  const isHard = page.density === "hard";
  const side = pageIndex % 2 === 1 ? "left" : "right";

  return (
    <div
      ref={ref}
      className={`flip-page-sheet ${isHard ? "is-hard-cover" : ""} flip-side-${side}`}
      data-density={page.density}
    >
      {page.type === "front-cover" && (
        <div className="book-page-inner book-title-page flip-hard-inner">
          <div className="book-page-top">
            <span>keepsake anthology · jan 1st</span>
            <HeartSvg size={12} />
          </div>
          <div className="book-title-center">
            <HeartSvg size={32} outline className="book-emblem-heart" />
            <h2 className="book-cover-heading">{page.title}</h2>
            <p className="book-cover-handwritten">{page.subtitle}</p>
            <div className="book-cover-stats">
              <span>{POEM_STATS.totalPoems} poems</span>
              <span>·</span>
              <span>{POEM_STATS.totalLines} lines</span>
              <span>·</span>
              <span>{POEM_STATS.totalWords.toLocaleString()} words</span>
            </div>
            <span className="flip-drag-hint">drag corner or tap to open →</span>
          </div>
          <div className="book-page-bottom">
            <span>sweet 17th edition</span>
            <span>♡</span>
          </div>
        </div>
      )}

      {page.type === "dedication" && (
        <div className="book-page-inner book-title-page">
          <div className="book-page-top">
            <span>dedication</span>
            <HeartSvg size={11} outline />
          </div>
          <div className="book-title-center">
            <HeartSvg size={24} className="book-emblem-heart" />
            <h3 className="book-poem-title" style={{ fontSize: 34 }}>{page.title}</h3>
            <p className="book-cover-handwritten" style={{ maxWidth: 320 }}>
              {page.subtitle}
            </p>
            <button
              type="button"
              className="outline-cta book-toc-btn is-clickable"
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onOpenContents();
              }}
            >
              <List size={14} />
              <span>browse all 31 poems</span>
            </button>
          </div>
          <div className="book-page-bottom">
            <span>for sashee ♡</span>
            <span>{page.pageNum}</span>
          </div>
        </div>
      )}

      {page.type === "poem" && (
        <div className={`book-page-inner book-page-${side}`}>
          <div className="book-page-top">
            <span>poem {page.pageNum}</span>
            <HeartSvg size={11} outline />
          </div>

          <h3 className="book-poem-title">{page.title}</h3>
          <div className="book-mini-divider" aria-hidden="true">
            <span />
            <HeartSvg size={10} />
            <span />
          </div>

          <div
            className="book-poem-scroll"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
          >
            <InteractivePoemBody
              poemId={page.poemId}
              body={page.body}
              isFound={Boolean(foundEggs?.has(page.poemId))}
              onDiscover={onDiscoverEgg}
            />
          </div>

          <div className="book-page-bottom">
            <span>{side === "left" ? "for sashee ♡" : "drag corner to turn →"}</span>
            <span>{page.pageNum}</span>
          </div>
        </div>
      )}

      {page.type === "back-cover" && (
        <div className="book-page-inner book-title-page flip-hard-inner">
          <div className="book-page-top">
            <span>end of anthology</span>
            <HeartSvg size={12} />
          </div>
          <div className="book-title-center">
            <HeartSvg size={30} className="book-emblem-heart" />
            <h2 className="book-cover-heading">{page.title}</h2>
            <p className="book-cover-handwritten">{page.subtitle}</p>
          </div>
          <div className="book-page-bottom">
            <span>mysashee.is-cool.dev</span>
            <span>∞</span>
          </div>
        </div>
      )}
    </div>
  );
});

export function PoemBookModal({ isOpen, activePoemIndex, onSelectPoem, onClose }) {
  const pages = useMemo(() => buildPages(), []);
  const flipBookRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [showToc, setShowToc] = useState(false);
  const [foundEggs, setFoundEggs] = useState(() => new Set());

  const handleDiscoverEgg = useCallback((poemId) => {
    setFoundEggs((prev) => {
      if (prev.has(poemId)) return prev;
      const next = new Set(prev);
      next.add(poemId);
      return next;
    });
  }, []);

  // Page index in pages[] for a given poemIndex (0..30) is poemIndex + 2
  const startPage = useMemo(() => {
    if (activePoemIndex > 0) return activePoemIndex + 2;
    return 0;
  }, [activePoemIndex]);

  useEffect(() => {
    if (isOpen) {
      setCurrentPage(startPage);
      setShowToc(false);
    }
  }, [isOpen, startPage]);

  const turnNext = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipNext("bottom");
  }, []);

  const turnPrev = useCallback(() => {
    flipBookRef.current?.pageFlip()?.flipPrev("bottom");
  }, []);

  const jumpToPoem = (poemIdx) => {
    const targetPage = poemIdx + 2;
    flipBookRef.current?.pageFlip()?.flip(targetPage, "bottom");
    onSelectPoem(poemIdx);
    setShowToc(false);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        e.stopPropagation();
        turnNext();
      }
      if (e.key === "ArrowLeft") {
        e.stopPropagation();
        turnPrev();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [isOpen, turnNext, turnPrev]);

  const handleFlip = useCallback(
    (e) => {
      const idx = typeof e?.data === "number" ? e.data : 0;
      setCurrentPage(idx);
      const p = pages[idx];
      if (p?.type === "poem") {
        onSelectPoem(p.poemIndex);
      }
    },
    [pages, onSelectPoem]
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop book-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="book-stage"
            style={{ transformOrigin: "top right" }}
            initial={{ opacity: 0, y: -14, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Book Top Controls */}
            <div className="book-toolbar">
              <MagneticButton
                type="button"
                className="poems-pill-btn is-clickable"
                onClick={() => setShowToc((v) => !v)}
              >
                <List size={13} />
                <span>{showToc ? "hide contents" : "contents (31)"}</span>
              </MagneticButton>

              <span className="book-spread-indicator">
                page {currentPage + 1} / {pages.length} · drag any page corner to curl · secret eggs: {foundEggs.size} / {POEMS.length} ♡
              </span>

              <button
                type="button"
                className="quiet-btn is-clickable"
                onClick={onClose}
                aria-label="Close poetry book"
              >
                <X size={16} />
              </button>
            </div>

            {/* Real Curling FlipHTML-style Book (react-pageflip / StPageFlip MIT) */}
            <div className="book-3d-wrapper flipbook-stage">
              <HTMLFlipBook
                ref={flipBookRef}
                width={430}
                height={555}
                size="stretch"
                minWidth={280}
                maxWidth={470}
                minHeight={400}
                maxHeight={590}
                maxShadowOpacity={0.48}
                showCover={true}
                mobileScrollSupport={true}
                drawShadow={true}
                flippingTime={820}
                usePortrait={true}
                startZIndex={2}
                autoSize={true}
                clickEventForward={false}
                useMouseEvents={true}
                swipeDistance={28}
                showPageCorners={true}
                startPage={startPage}
                onFlip={handleFlip}
                className="sashee-flipbook"
              >
                {pages.map((page, idx) => (
                  <FlipPage
                    key={page.poemId || page.type}
                    page={page}
                    pageIndex={idx}
                    onOpenContents={() => setShowToc(true)}
                    foundEggs={foundEggs}
                    onDiscoverEgg={handleDiscoverEgg}
                  />
                ))}
              </HTMLFlipBook>

              {/* Slide-over Table of Contents Drawer */}
              <AnimatePresence>
                {showToc && (
                  <motion.aside
                    className="book-toc-drawer"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <div className="toc-drawer-head">
                      <span>all 31 poems</span>
                      <button
                        type="button"
                        className="quiet-btn is-clickable"
                        onClick={() => setShowToc(false)}
                        aria-label="Close contents"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="poem-index-list">
                      {POEMS.map((p, idx) => {
                        const pageNum = idx + 2;
                        const isCurrent =
                          currentPage === pageNum || currentPage + 1 === pageNum;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            className={`poem-index-item is-clickable ${isCurrent ? "active" : ""}`}
                            onClick={() => jumpToPoem(idx)}
                          >
                            <span className="poem-index-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="poem-index-name">{p.title}</span>
                            {isCurrent && <HeartSvg size={10} />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.aside>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Page Turn Buttons */}
            <div className="book-bottom-nav">
              <MagneticButton
                type="button"
                className="nav-arrow-btn is-clickable"
                disabled={currentPage <= 0}
                onClick={turnPrev}
              >
                <ChevronLeft size={16} />
                <span>turn back</span>
              </MagneticButton>

              <span className="book-bottom-heart">♡</span>

              <MagneticButton
                type="button"
                className="nav-arrow-btn is-next is-clickable"
                disabled={currentPage >= pages.length - 1}
                onClick={turnNext}
              >
                <span>turn page</span>
                <ChevronRight size={16} />
              </MagneticButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
