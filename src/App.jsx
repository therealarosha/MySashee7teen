import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AMBIENT_THEMES, WRAPPED_DATA } from "./data/wrappedData.js";
import { StoryProgress } from "./components/StoryProgress.jsx";
import {
  AuraSlide,
  CoverSlide,
  FinaleSlide,
  MomentsSlide,
  SoundtrackSlide,
  StatsSlide,
  TopFiveSlide
} from "./components/Slides.jsx";
import { SummaryModal } from "./components/SummaryModal.jsx";

const SLIDE_DURATION_MS = 7500;
const TOTAL_SLIDES = 7;

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);

  const elapsedRef = useRef(0);
  const audioCtxRef = useRef(null);
  const touchStartXRef = useRef(0);

  const playChime = useCallback(
    (slideIdx) => {
      if (!isSoundOn) return;
      try {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        const notes = [523.25, 587.33, 659.25, 783.99, 880, 987.77, 1046.5];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(
          notes[slideIdx % notes.length],
          ctx.currentTime
        );
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.36);
      } catch {
        // Ignore if audio playback is blocked
      }
    },
    [isSoundOn]
  );

  const fireConfetti = useCallback(() => {
    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff4d8d", "#ffd166", "#00bbf9", "#9b5de5", "#ffffff", "#7bf1a8"]
    });
  }, []);

  const goToSlide = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(nextIdx, TOTAL_SLIDES - 1));
      elapsedRef.current = 0;
      setProgressPct(clamped === TOTAL_SLIDES - 1 ? 100 : 0);
      setCurrentIndex(clamped);
      playChime(clamped);
      if (clamped === TOTAL_SLIDES - 1) {
        fireConfetti();
      }
    },
    [playChime, fireConfetti]
  );

  const nextSlide = useCallback(() => {
    if (currentIndex < TOTAL_SLIDES - 1) {
      if (isPaused && currentIndex === 0) {
        setIsPaused(false);
      }
      goToSlide(currentIndex + 1);
    }
  }, [currentIndex, isPaused, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    } else {
      elapsedRef.current = 0;
      setProgressPct(0);
    }
  }, [currentIndex, goToSlide]);

  // Auto-advance timer
  useEffect(() => {
    if (isPaused || currentIndex >= TOTAL_SLIDES - 1) return;

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = now - lastTime;
      lastTime = now;
      elapsedRef.current += dt;
      const pct = Math.min((elapsedRef.current / SLIDE_DURATION_MS) * 100, 100);
      setProgressPct(pct);

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        goToSlide(currentIndex + 1);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, currentIndex, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
      if (e.key === "Escape") setIsSummaryOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextSlide, prevSlide]);

  const handleStart = () => {
    setIsPaused(false);
    goToSlide(1);
  };

  const handleReplay = () => {
    setIsPaused(false);
    goToSlide(0);
  };

  const handleOpenSummary = () => {
    setIsPaused(true);
    setIsSummaryOpen(true);
    fireConfetti();
  };

  const renderCurrentSlide = () => {
    switch (currentIndex) {
      case 0:
        return <CoverSlide data={WRAPPED_DATA} onStart={handleStart} />;
      case 1:
        return <StatsSlide data={WRAPPED_DATA} />;
      case 2:
        return <MomentsSlide data={WRAPPED_DATA} />;
      case 3:
        return <TopFiveSlide data={WRAPPED_DATA} />;
      case 4:
        return <AuraSlide data={WRAPPED_DATA} />;
      case 5:
        return <SoundtrackSlide data={WRAPPED_DATA} isPaused={isPaused} />;
      case 6:
        return (
          <FinaleSlide
            data={WRAPPED_DATA}
            onOpenSummary={handleOpenSummary}
            onReplay={handleReplay}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div
        className="ambient-bg"
        style={{ background: AMBIENT_THEMES[currentIndex] }}
        aria-hidden="true"
      />

      <main
        className="stage"
        role="application"
        aria-label="Sashee's Sweet 17th Wrapped"
      >
        <div
          className="story-shell"
          onTouchStart={(e) => {
            touchStartXRef.current = e.changedTouches[0].screenX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].screenX - touchStartXRef.current;
            if (Math.abs(dx) > 45) {
              if (dx < 0) nextSlide();
              else prevSlide();
            }
          }}
        >
          <StoryProgress
            total={TOTAL_SLIDES}
            currentIndex={currentIndex}
            progressPct={progressPct}
            brandLabel={WRAPPED_DATA.brandLabel}
            isPaused={isPaused}
            isSoundOn={isSoundOn}
            onSelectSlide={goToSlide}
            onTogglePause={() => setIsPaused((p) => !p)}
            onToggleSound={() => setIsSoundOn((s) => !s)}
          />

          <div
            className="tap-zone tap-prev"
            onClick={prevSlide}
            aria-label="Previous slide"
          />
          <div
            className="tap-zone tap-next"
            onClick={nextSlide}
            aria-label="Next slide"
          />

          <section className="slides-viewport">
            <AnimatePresence mode="wait">
              <motion.article
                key={currentIndex}
                className="slide-motion"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {renderCurrentSlide()}
              </motion.article>
            </AnimatePresence>
          </section>

          <footer className="story-footer">
            <button
              type="button"
              className="nav-pill"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="slide-counter">
              {currentIndex + 1} / {TOTAL_SLIDES}
            </span>
            <button
              type="button"
              className="nav-pill"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </footer>
        </div>
      </main>

      <SummaryModal
        isOpen={isSummaryOpen}
        data={WRAPPED_DATA}
        onClose={() => setIsSummaryOpen(false)}
      />
    </>
  );
}
