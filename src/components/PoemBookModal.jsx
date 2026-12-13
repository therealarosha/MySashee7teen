import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, List, X } from "lucide-react";
import { POEM_STATS, POEMS } from "../data/poems.js";
import { POEM_EASTER_EGGS } from "../data/poemEasterEggs.js";
import { HeartSvg } from "./HeartAtmosphere.jsx";

/**
 * Builds book pages:
 * Page 0 (left of spread 0): Title / Dedication page
 * Pages 1..31: Poems 1..31
 * Page 32 (right of last spread): Closing dedication page
 * Total = 33 -> padded to 32 (16 spreads) or 34 (17 spreads) — here 33 pages -> wait:
 * Page 0 (Title) + 31 poems = 32 pages = 16 exact two-page spreads!
 * Spread 0: [Title Page, Poem 1]
 * Spread 1: [Poem 2, Poem 3]
 * ...
 * Spread 15: [Poem 30, Poem 31]
 */
function buildPages() {
  return [
    {
      type: "cover",
      pageNum: "i",
      title: "31 Poems\nfor Sashee",
      subtitle: "every word written with you in my heart ♡"
    },
    ...POEMS.map((p, idx) => ({
      type: "poem",
      poemId: p.id,
      poemIndex: idx,
      pageNum: String(idx + 1).padStart(2, "0"),
      title: p.title,
      body: p.body
    }))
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
                  className={`secret-poem-word ${isFound ? "is-discovered" : ""}`}
                  onClick={triggerDiscovery}
                  animate={
                    justDiscovered
                      ? { scale: [1, 1.28, 1.05] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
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
              className="poem-line-row"
              key={lineIdx}
              onClick={triggerDiscovery}
            >
              <motion.span
                className={`acrostic-letter ${isFound ? "is-glowing" : ""}`}
                animate={
                  isFound
                    ? { scale: [1, 1.45, 1.2], y: [0, -3, 0] }
                    : { scale: 1 }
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
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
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

function BookPageContent({
  page,
  side,
  onOpenContents,
  foundEggs,
  onDiscoverEgg
}) {
  if (!page) return <div className="book-page-inner" />;

  if (page.type === "cover") {
    return (
      <div className="book-page-inner book-title-page">
        <div className="book-page-top">
          <span>keepsake anthology</span>
          <HeartSvg size={12} />
        </div>
        <div className="book-title-center">
          <HeartSvg size={28} outline className="book-emblem-heart" />
          <h2 className="book-cover-heading">{page.title}</h2>
          <p className="book-cover-handwritten">{page.subtitle}</p>
          <div className="book-cover-stats">
            <span>{POEM_STATS.totalPoems} poems</span>
            <span>·</span>
            <span>{POEM_STATS.totalLines} lines</span>
            <span>·</span>
            <span>{POEM_STATS.totalWords.toLocaleString()} words</span>
          </div>
          <button
            type="button"
            className="outline-cta book-toc-btn"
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
          <span>sweet 17th edition</span>
          <span>{page.pageNum}</span>
        </div>
      </div>
    );
  }

  return (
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

      <div className="book-poem-scroll" onClick={(e) => e.stopPropagation()}>
        <InteractivePoemBody
          poemId={page.poemId}
          body={page.body}
          isFound={Boolean(foundEggs?.has(page.poemId))}
          onDiscover={onDiscoverEgg}
        />
      </div>

      <div className="book-page-bottom">
        <span>{side === "left" ? "for sashee ♡" : "turn page →"}</span>
        <span>{page.pageNum}</span>
      </div>
    </div>
  );
}

export function PoemBookModal({ isOpen, activePoemIndex, onSelectPoem, onClose }) {
  const pages = useMemo(() => buildPages(), []);
  const totalSpreads = pages.length / 2; // 16 spreads

  const spreadForPoem = useCallback((poemIdx) => {
    const pageIdx = poemIdx + 1; // offset by cover page 0
    return Math.floor(pageIdx / 2);
  }, []);

  const [spread, setSpread] = useState(() => spreadForPoem(activePoemIndex));
  const [flipping, setFlipping] = useState(null); // { dir: 'next' | 'prev', from: number, to: number }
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

  // Sync spread when opened with a specific poem
  useEffect(() => {
    if (isOpen) {
      setSpread(spreadForPoem(activePoemIndex));
      setFlipping(null);
      setShowToc(false);
    }
  }, [isOpen, activePoemIndex, spreadForPoem]);

  const turnNext = useCallback(() => {
    if (flipping || spread >= totalSpreads - 1) return;
    const next = spread + 1;
    setFlipping({ dir: "next", from: spread, to: next });
  }, [flipping, spread, totalSpreads]);

  const turnPrev = useCallback(() => {
    if (flipping || spread <= 0) return;
    const prev = spread - 1;
    setFlipping({ dir: "prev", from: spread, to: prev });
  }, [flipping, spread]);

  const finishFlip = useCallback(() => {
    if (!flipping) return;
    const target = flipping.to;
    setSpread(target);
    setFlipping(null);
    const rightPage = pages[target * 2 + 1];
    if (rightPage?.type === "poem") {
      onSelectPoem(rightPage.poemIndex);
    }
  }, [flipping, pages, onSelectPoem]);

  const jumpToPoem = (poemIdx) => {
    setFlipping(null);
    setSpread(spreadForPoem(poemIdx));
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

  // Determine what sits statically on left & right under the turning leaf
  const baseLeftIdx =
    flipping?.dir === "prev" ? flipping.to * 2 : spread * 2;
  const baseRightIdx =
    flipping?.dir === "next" ? flipping.to * 2 + 1 : spread * 2 + 1;

  // Front & back of the 3D turning leaf
  const leafFrontIdx =
    flipping?.dir === "next"
      ? flipping.from * 2 + 1
      : flipping?.dir === "prev"
        ? flipping.to * 2 + 1
        : null;
  const leafBackIdx =
    flipping?.dir === "next"
      ? flipping.to * 2
      : flipping?.dir === "prev"
        ? flipping.from * 2
        : null;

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
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Book Top Controls */}
            <div className="book-toolbar">
              <button
                type="button"
                className="poems-pill-btn"
                onClick={() => setShowToc((v) => !v)}
              >
                <List size={13} />
                <span>{showToc ? "hide contents" : "contents (31)"}</span>
              </button>

              <span className="book-spread-indicator">
                spread {spread + 1} / {totalSpreads} · secret eggs found: {foundEggs.size} / {POEMS.length} ♡
              </span>

              <button
                type="button"
                className="quiet-btn"
                onClick={onClose}
                aria-label="Close poetry book"
              >
                <X size={16} />
              </button>
            </div>

            {/* 3D Open Book */}
            <div className="book-3d-wrapper">
              <div className="book-cover-board">
                {/* Subtle stacked paper edge effect */}
                <div className="book-paper-stack stack-left" aria-hidden="true" />
                <div className="book-paper-stack stack-right" aria-hidden="true" />

                {/* Ribbon Bookmark */}
                <div className="book-ribbon" aria-hidden="true">
                  <HeartSvg size={10} />
                </div>

                {/* Static Base Left Page */}
                <div
                  className={`book-sheet sheet-left ${spread > 0 ? "is-clickable" : ""}`}
                  onClick={turnPrev}
                  title={spread > 0 ? "Turn page back" : undefined}
                >
                  <BookPageContent
                    page={pages[baseLeftIdx]}
                    side="left"
                    onOpenContents={() => setShowToc(true)}
                    foundEggs={foundEggs}
                    onDiscoverEgg={handleDiscoverEgg}
                  />
                  <div className="spine-shadow shadow-left" aria-hidden="true" />
                </div>

                {/* Static Base Right Page */}
                <div
                  className={`book-sheet sheet-right ${spread < totalSpreads - 1 ? "is-clickable" : ""}`}
                  onClick={turnNext}
                  title={spread < totalSpreads - 1 ? "Turn to next page" : undefined}
                >
                  <BookPageContent
                    page={pages[baseRightIdx]}
                    side="right"
                    onOpenContents={() => setShowToc(true)}
                    foundEggs={foundEggs}
                    onDiscoverEgg={handleDiscoverEgg}
                  />
                  <div className="spine-shadow shadow-right" aria-hidden="true" />
                  {spread < totalSpreads - 1 && (
                    <span className="page-corner-curl" aria-hidden="true" />
                  )}
                </div>

                {/* 3D Turning Page Leaf */}
                {flipping && (
                  <motion.div
                    key={`${flipping.dir}-${flipping.from}-${flipping.to}`}
                    className="book-turning-leaf"
                    initial={{
                      rotateY: flipping.dir === "next" ? 0 : -180
                    }}
                    animate={{
                      rotateY: flipping.dir === "next" ? -180 : 0
                    }}
                    transition={{
                      duration: 0.72,
                      ease: [0.42, 0.0, 0.2, 1.0]
                    }}
                    onAnimationComplete={finishFlip}
                  >
                    {/* Front side of turning page (visible 0deg -> -90deg) */}
                    <div className="leaf-face leaf-front">
                      <BookPageContent
                        page={pages[leafFrontIdx]}
                        side="right"
                        onOpenContents={() => setShowToc(true)}
                        foundEggs={foundEggs}
                        onDiscoverEgg={handleDiscoverEgg}
                      />
                      <div className="spine-shadow shadow-right" aria-hidden="true" />
                      <motion.div
                        className="leaf-lighting"
                        initial={{ opacity: flipping.dir === "next" ? 0 : 0.25 }}
                        animate={{ opacity: flipping.dir === "next" ? 0.25 : 0 }}
                        transition={{ duration: 0.72 }}
                      />
                    </div>

                    {/* Back side of turning page (visible -90deg -> -180deg) */}
                    <div className="leaf-face leaf-back">
                      <BookPageContent
                        page={pages[leafBackIdx]}
                        side="left"
                        onOpenContents={() => setShowToc(true)}
                        foundEggs={foundEggs}
                        onDiscoverEgg={handleDiscoverEgg}
                      />
                      <div className="spine-shadow shadow-left" aria-hidden="true" />
                      <motion.div
                        className="leaf-lighting"
                        initial={{ opacity: flipping.dir === "next" ? 0.25 : 0 }}
                        animate={{ opacity: flipping.dir === "next" ? 0 : 0.25 }}
                        transition={{ duration: 0.72 }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* Center Spine Crease */}
                <div className="book-spine-crease" aria-hidden="true" />
              </div>

              {/* Slide-over Table of Contents Drawer */}
              <AnimatePresence>
                {showToc && (
                  <motion.aside
                    className="book-toc-drawer"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="toc-drawer-head">
                      <span>all 31 poems</span>
                      <button
                        type="button"
                        className="quiet-btn"
                        onClick={() => setShowToc(false)}
                        aria-label="Close contents"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="poem-index-list">
                      {POEMS.map((p, idx) => {
                        const isOnCurrentSpread =
                          spreadForPoem(idx) === spread;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            className={`poem-index-item ${isOnCurrentSpread ? "active" : ""}`}
                            onClick={() => jumpToPoem(idx)}
                          >
                            <span className="poem-index-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="poem-index-name">{p.title}</span>
                            {isOnCurrentSpread && <HeartSvg size={10} />}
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
              <button
                type="button"
                className="nav-arrow-btn"
                disabled={spread === 0 || Boolean(flipping)}
                onClick={turnPrev}
              >
                <ChevronLeft size={16} />
                <span>turn back</span>
              </button>

              <span className="book-bottom-heart">♡</span>

              <button
                type="button"
                className="nav-arrow-btn"
                disabled={spread >= totalSpreads - 1 || Boolean(flipping)}
                onClick={turnNext}
              >
                <span>turn page</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
