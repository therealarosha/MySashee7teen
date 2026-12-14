import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import confetti from "canvas-confetti";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  ANSWERS_WEBHOOK_URL,
  BACKGROUND_FLOW_PHOTOS,
  LOCK_QUESTIONS,
  SLIDE_THEMES,
  WRAPPED_DATA
} from "./data/wrappedData.js";
import { getSongById, SONGS, UNIVERSE_SONG_MAP } from "./data/songs.js";
import { HeartAtmosphere, HeartSvg } from "./components/HeartAtmosphere.jsx";
import { FallingRoses } from "./components/FallingRoses.jsx";
import { HeartCursor } from "./components/HeartCursor.jsx";
import { AmbientPhotoFlow } from "./components/AmbientPhotoFlow.jsx";
import { PhotoLightbox } from "./components/PhotoLightbox.jsx";
import { PhotoModalContext } from "./context/PhotoModalContext.jsx";
import {
  AnswersViewerModal,
  loadSavedAnswers,
  SecretLockScreen
} from "./components/SecretLockScreen.jsx";
import { TopBar } from "./components/TopBar.jsx";
import {
  BabySasheeSlide,
  BestMemorySlide,
  CoverSlide,
  DancingTributeSlide,
  DreamNightSlide,
  EssenceSlide,
  FinaleSlide,
  GallerySlide,
  HeadPrefectSlide,
  InfiniteLoveSlide,
  MemoriesSlide,
  OurWorldSlide,
  PromisesSlide,
  SoundtrackSlide,
  SpeakerTributeSlide,
  StatsSlide,
  UsStatsSlide
} from "./components/Slides.jsx";
import { SummaryModal } from "./components/SummaryModal.jsx";
import { PoemBookModal } from "./components/PoemBookModal.jsx";
import { HeartLoader } from "./components/HeartLoader.jsx";
import { BabyPrinceGuide, TourTeaserOverlay } from "./components/BabyPrinceGuide.jsx";
import { isBeforeMidnightUnlock, MidnightGate } from "./components/MidnightGate.jsx";
import { TreasuresModal } from "./components/TreasuresModal.jsx";
import { RubberOverscroll } from "./components/RubberOverscroll.jsx";
import {
  JUMP_SWITCH_MS,
  JUMP_TOTAL_MS,
  UniverseTransition
} from "./components/UniverseTransition.jsx";

const SLIDE_DURATION_MS = 10000;
const TOTAL_SLIDES = SLIDE_THEMES.length;

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(true); // Unhurried by default so she can read at her own pace
  const [isSoundOn, setIsSoundOn] = useState(true); // Starts right from the 15-question lock screen!
  const [currentSongId, setCurrentSongId] = useState(UNIVERSE_SONG_MAP[0]);
  const [progressPct, setProgressPct] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isMidnightSealed, setIsMidnightSealed] = useState(() => isBeforeMidnightUnlock());
  const [isLocked, setIsLocked] = useState(true);
  const [showTeaser, setShowTeaser] = useState(true);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [isTreasuresOpen, setIsTreasuresOpen] = useState(false);
  const [easterToast, setEasterToast] = useState(null);
  const [foundSiteEggs, setFoundSiteEggs] = useState(() => new Set());
  const [mottoTaps, setMottoTaps] = useState(0);
  const keyBufferRef = useRef("");
  const toastTimerRef = useRef(null);
  const [savedAnswers, setSavedAnswers] = useState(() => loadSavedAnswers());
  const [isAnswersVaultOpen, setIsAnswersVaultOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get("answers") === "1";
    } catch {
      return false;
    }
  });
  const [jumpState, setJumpState] = useState(null);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [isPoemBookOpen, setIsPoemBookOpen] = useState(false);
  const [activePoemIndex, setActivePoemIndex] = useState(0);
  const [enlargedPhoto, setEnlargedPhoto] = useState(null);
  const [clickHearts, setClickHearts] = useState([]);

  const jumpTimersRef = useRef([]);
  const jumpCounterRef = useRef(0);

  const openPoemBook = useCallback((idx = 0) => {
    setIsPaused(true);
    setActivePoemIndex(idx);
    setIsPoemBookOpen(true);
  }, []);

  const elapsedRef = useRef(0);
  const decksRef = useRef([null, null]);
  const activeDeckIdxRef = useRef(0);
  const activeSongIdRef = useRef(null);
  const crossfadeRafRef = useRef(null);
  const isSoundOnRef = useRef(true);
  const heartIdRef = useRef(0);
  const touchStartXRef = useRef(0);

  const TARGET_VOLUME = 0.55;
  const CROSSFADE_MS = 2200;

  const theme = SLIDE_THEMES[currentIndex];
  const currentSong = getSongById(currentSongId);

  useEffect(() => {
    isSoundOnRef.current = isSoundOn;
  }, [isSoundOn]);

  // Dual-deck equal-power crossfader (zero silence gap, cinema-smooth transitions)
  const ensureDecks = useCallback(() => {
    if (!decksRef.current[0]) {
      const a = new Audio();
      const b = new Audio();
      a.preload = "auto";
      b.preload = "auto";
      a.volume = 0;
      b.volume = 0;
      decksRef.current = [a, b];
    }
    return decksRef.current;
  }, []);

  const crossfadeToSong = useCallback(
    (songId) => {
      const song = getSongById(songId);
      const [deckA, deckB] = ensureDecks();
      const outIdx = activeDeckIdxRef.current;
      const inIdx = outIdx === 0 ? 1 : 0;
      const outDeck = outIdx === 0 ? deckA : deckB;
      const inDeck = inIdx === 0 ? deckA : deckB;

      // If same song is already loaded on active deck, just gently fade it up
      if (activeSongIdRef.current === song.id && outDeck.src) {
        if (outDeck.paused) {
          outDeck.play().catch(() => {});
        }
        cancelAnimationFrame(crossfadeRafRef.current);
        const startVol = outDeck.volume;
        const startTime = performance.now();
        const rampUp = (now) => {
          const p = Math.min((now - startTime) / 900, 1);
          outDeck.volume = startVol + (TARGET_VOLUME - startVol) * p;
          if (p < 1 && isSoundOnRef.current) {
            crossfadeRafRef.current = requestAnimationFrame(rampUp);
          }
        };
        crossfadeRafRef.current = requestAnimationFrame(rampUp);
        return;
      }

      // Prepare incoming deck at the song's best part (`startTime`)
      inDeck.pause();
      inDeck.src = song.src;
      inDeck.volume = 0;

      const beginEqualPowerCrossfade = () => {
        if (!isSoundOnRef.current) return;
        try {
          if (song.startTime && inDeck.duration && song.startTime < inDeck.duration - 8) {
            inDeck.currentTime = song.startTime;
          }
        } catch {
          // Ignore seek errors
        }

        inDeck
          .play()
          .then(() => {
            activeDeckIdxRef.current = inIdx;
            activeSongIdRef.current = song.id;

            cancelAnimationFrame(crossfadeRafRef.current);
            const outStartVol = outDeck.paused ? 0 : outDeck.volume;
            const startTime = performance.now();

            const step = (now) => {
              const p = Math.min((now - startTime) / CROSSFADE_MS, 1);
              // Equal-power sine/cosine curve for butter-smooth loudness
              const inGain = Math.sin(p * Math.PI * 0.5);
              const outGain = Math.cos(p * Math.PI * 0.5);

              inDeck.volume = Math.min(TARGET_VOLUME, inGain * TARGET_VOLUME);
              if (outStartVol > 0) {
                outDeck.volume = Math.max(0, outGain * outStartVol);
              }

              if (p < 1 && isSoundOnRef.current) {
                crossfadeRafRef.current = requestAnimationFrame(step);
              } else {
                if (outStartVol > 0) {
                  outDeck.pause();
                  outDeck.volume = 0;
                }
              }
            };

            crossfadeRafRef.current = requestAnimationFrame(step);
          })
          .catch(() => {
            // Will auto-start on the very first click/keypress!
          });
      };

      if (inDeck.readyState >= 1) {
        beginEqualPowerCrossfade();
      } else {
        inDeck.addEventListener("loadedmetadata", beginEqualPowerCrossfade, {
          once: true
        });
      }
    },
    [ensureDecks]
  );

  // Sync audio with isSoundOn & currentSongId
  useEffect(() => {
    const [deckA, deckB] = ensureDecks();
    if (isSoundOn) {
      crossfadeToSong(currentSongId);
    } else {
      cancelAnimationFrame(crossfadeRafRef.current);
      const startA = deckA.volume;
      const startB = deckB.volume;
      const startTime = performance.now();
      const fadeOutBoth = (now) => {
        const p = Math.min((now - startTime) / 700, 1);
        const mult = Math.cos(p * Math.PI * 0.5);
        deckA.volume = Math.max(0, startA * mult);
        deckB.volume = Math.max(0, startB * mult);
        if (p < 1 && !isSoundOnRef.current) {
          crossfadeRafRef.current = requestAnimationFrame(fadeOutBoth);
        } else if (!isSoundOnRef.current) {
          deckA.pause();
          deckB.pause();
        }
      };
      crossfadeRafRef.current = requestAnimationFrame(fadeOutBoth);
    }
  }, [isSoundOn, currentSongId, crossfadeToSong, ensureDecks]);

  // Unlock browser autoplay on the very first click, tap, or keypress (even on the loader or Q1!)
  useEffect(() => {
    const unlockAudio = () => {
      if (!isSoundOnRef.current) return;
      const [deckA, deckB] = ensureDecks();
      const active = activeDeckIdxRef.current === 0 ? deckA : deckB;
      if (active.paused) {
        crossfadeToSong(currentSongId);
      }
    };
    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [currentSongId, crossfadeToSong, ensureDecks]);

  // When active track ends naturally, crossfade smoothly into the next track's best part
  useEffect(() => {
    const [deckA, deckB] = ensureDecks();
    const onEnded = () => {
      const idx = SONGS.findIndex((s) => s.id === currentSongId);
      const next = SONGS[(idx + 1) % SONGS.length];
      setCurrentSongId(next.id);
    };
    deckA.addEventListener("ended", onEnded);
    deckB.addEventListener("ended", onEnded);
    return () => {
      deckA.removeEventListener("ended", onEnded);
      deckB.removeEventListener("ended", onEnded);
    };
  }, [currentSongId, ensureDecks]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cancelAnimationFrame(crossfadeRafRef.current);
      decksRef.current.forEach((d) => d && d.pause());
    };
  }, []);

  const handleSelectSong = useCallback((songId) => {
    setCurrentSongId(songId);
    setIsSoundOn(true);
  }, []);

  const handleNextSong = useCallback(() => {
    const idx = SONGS.findIndex((s) => s.id === currentSongId);
    const next = SONGS[(idx + 1) % SONGS.length];
    setCurrentSongId(next.id);
    setIsSoundOn(true);
  }, [currentSongId]);

  const spawnClickHearts = useCallback((clientX, clientY) => {
    const burst = Array.from({ length: 3 }, (_, i) => {
      heartIdRef.current += 1;
      return {
        id: heartIdRef.current,
        x: clientX - 8 + (i - 1) * 14,
        y: clientY - 8,
        driftX: (Math.random() - 0.5) * 44,
        size: 12 + Math.floor(Math.random() * 10),
        rotate: (Math.random() - 0.5) * 28,
        outline: i === 1
      };
    });
    setClickHearts((prev) => [...prev.slice(-18), ...burst]);
    setTimeout(() => {
      const ids = new Set(burst.map((b) => b.id));
      setClickHearts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 1350);
  }, []);

  const goToSlide = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(nextIdx, TOTAL_SLIDES - 1));
      if (clamped === currentIndex || jumpState) return;

      jumpTimersRef.current.forEach((t) => clearTimeout(t));
      jumpTimersRef.current = [];

      jumpCounterRef.current += 1;
      const fromTheme = SLIDE_THEMES[currentIndex];
      const targetTheme = SLIDE_THEMES[clamped];

      setJumpState({
        key: jumpCounterRef.current,
        targetIndex: clamped,
        targetName: targetTheme.name,
        fromBg: fromTheme.bg,
        fromInk: fromTheme.ink,
        toBg: targetTheme.bg,
        toInk: targetTheme.ink
      });

      const targetSong = UNIVERSE_SONG_MAP[clamped];
      if (targetSong && targetSong !== currentSongId) {
        setCurrentSongId(targetSong);
      }

      const switchTimer = setTimeout(() => {
        elapsedRef.current = 0;
        setProgressPct(clamped === TOTAL_SLIDES - 1 ? 100 : 0);
        setCurrentIndex(clamped);
      }, JUMP_SWITCH_MS);

      const endTimer = setTimeout(() => {
        setJumpState(null);
      }, JUMP_TOTAL_MS);

      jumpTimersRef.current = [switchTimer, endTimer];
    },
    [currentIndex, currentSongId, jumpState]
  );

  useEffect(() => {
    return () => {
      jumpTimersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const nextSlide = useCallback(() => {
    if (currentIndex < TOTAL_SLIDES - 1) {
      goToSlide(currentIndex + 1);
    }
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    } else {
      elapsedRef.current = 0;
      setProgressPct(0);
    }
  }, [currentIndex, goToSlide]);

  // Gentle auto-play when enabled (pauses during hyperspace jumps)
  useEffect(() => {
    if (isPaused || jumpState || currentIndex >= TOTAL_SLIDES - 1) return;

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

  const triggerSiteEasterEgg = useCallback((id, message, withFireworks = false) => {
    setFoundSiteEggs((prev) => {
      const next = new Set(prev);
      next.add(id);
      setEasterToast({ count: next.size, message });
      return next;
    });
    if (withFireworks) {
      confetti({
        particleCount: 85,
        spread: 85,
        origin: { y: 0.55 },
        colors: ["#ffffff", "#ffd166", "#ff8fab", "#a8dadc"]
      });
    }
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setEasterToast(null), 4200);
  }, []);

  // Global keyboard shortcuts:
  // 1) Type "mysashee" anywhere (NOT in a text field) -> silent Arosha unlock past Midnight Gate & Lock!
  // 2) Secret typed Easter eggs: iloveyou, angel, jan1, sweet17, queen, star, babyprince
  // 3) Ctrl+Shift+A -> Arosha's Answers & Wish Jar Vault
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setSavedAnswers(loadSavedAnswers());
        setIsAnswersVaultOpen((v) => !v);
        return;
      }

      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTypingInField = tag === "input" || tag === "textarea";

      if (!isTypingInField && e.key.length === 1 && /^[a-z0-9]$/i.test(e.key)) {
        keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-16);
        const buf = keyBufferRef.current;

        if (buf.endsWith("mysashee")) {
          keyBufferRef.current = "";
          setAdminUnlocked(true);
          setIsMidnightSealed(false);
          setIsLocked(false);
          setShowTeaser(false);
          return;
        }
        if (buf.endsWith("iloveyou")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-iloveyou", "I love you until the sun rises from the west and sets in the east ♡", true);
        } else if (buf.endsWith("angel")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-angel", "My Angel in every single universe — shining brighter than any star ♡", true);
        } else if (buf.endsWith("jan1") || buf.endsWith("sweet17")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-jan1", "January 1st · Happy Sweet 17th & Happy New Year, Sashee ♡", true);
        } else if (buf.endsWith("queen")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-queen", "She is no conqueror, no queen — simply the person I love ♡");
        } else if (buf.endsWith("star")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-star", "The Evening Star is never missing when you're here ♡", true);
        } else if (buf.endsWith("babyprince")) {
          keyBufferRef.current = "";
          triggerSiteEasterEgg("word-prince", "Your little Baby Prince is always right here by your side ♡");
        }
      }

      if (isMidnightSealed || isLocked || isTypingInField) return;
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
      if (e.key === "Escape") {
        setIsSummaryOpen(false);
        setIsPoemBookOpen(false);
        setIsTreasuresOpen(false);
        setIsAnswersVaultOpen(false);
        setEnlargedPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMidnightSealed, isLocked, nextSlide, prevSlide, triggerSiteEasterEgg]);

  const themeVars = {
    "--bg": theme.bg,
    "--ink": theme.ink,
    "--muted": theme.muted,
    "--surface": theme.surface,
    "--border": theme.border,
    "--polaroid-bg": theme.polaroidBg,
    "--polaroid-ink": theme.polaroidInk,
    "--heart-color": theme.heart
  };

  const handleDuckMusic = useCallback((duck) => {
    const [deckA, deckB] = decksRef.current;
    const active = activeDeckIdxRef.current === 0 ? deckA : deckB;
    if (active && !active.paused) {
      active.volume = duck ? 0.1 : TARGET_VOLUME;
    }
  }, []);

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return (
          <CoverSlide
            data={WRAPPED_DATA}
            onStart={() => goToSlide(1)}
            onEasterEgg={triggerSiteEasterEgg}
          />
        );
      case 1:
        return <BabySasheeSlide data={WRAPPED_DATA} />;
      case 2:
        return <DancingTributeSlide data={WRAPPED_DATA} />;
      case 3:
        return <HeadPrefectSlide data={WRAPPED_DATA} />;
      case 4:
        return <SpeakerTributeSlide data={WRAPPED_DATA} />;
      case 5:
        return <UsStatsSlide data={WRAPPED_DATA} />;
      case 6:
        return <InfiniteLoveSlide data={WRAPPED_DATA} />;
      case 7:
        return <MemoriesSlide data={WRAPPED_DATA} onOpenPoems={openPoemBook} />;
      case 8:
        return <StatsSlide data={WRAPPED_DATA} onOpenPoems={openPoemBook} />;
      case 9:
        return <EssenceSlide data={WRAPPED_DATA} />;
      case 10:
        return <GallerySlide data={WRAPPED_DATA} />;
      case 11:
        return (
          <SoundtrackSlide
            data={WRAPPED_DATA}
            isSoundOn={isSoundOn}
            currentSong={currentSong}
            onSelectSong={handleSelectSong}
            onToggleSound={() => setIsSoundOn((s) => !s)}
          />
        );
      case 12:
        return <DreamNightSlide data={WRAPPED_DATA} />;
      case 13:
        return <PromisesSlide data={WRAPPED_DATA} />;
      case 14:
        return <OurWorldSlide data={WRAPPED_DATA} />;
      case 15:
        return <BestMemorySlide data={WRAPPED_DATA} />;
      case 16:
        return (
          <FinaleSlide
            data={WRAPPED_DATA}
            onOpenSummary={() => {
              setIsPaused(true);
              setIsSummaryOpen(true);
            }}
            onReplay={() => goToSlide(0)}
            onDuckMusic={handleDuckMusic}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <PhotoModalContext.Provider value={{ openPhoto: (p) => setEnlargedPhoto(p) }}>
      <div
        className="canvas-root"
        style={themeVars}
        onClick={(e) => spawnClickHearts(e.clientX, e.clientY)}
        onTouchStart={(e) => {
          touchStartXRef.current = e.changedTouches[0].screenX;
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].screenX - touchStartXRef.current;
          if (Math.abs(dx) > 48) {
            if (dx < 0) nextSlide();
            else prevSlide();
          }
        }}
      >
        <HeartCursor />

        {isLoading && <HeartLoader onComplete={() => setIsLoading(false)} />}

        <AnimatePresence>
          {!isLoading && isMidnightSealed && (
            <MidnightGate onUnlock={() => setIsMidnightSealed(false)} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isLoading && !isMidnightSealed && isLocked && (
            <SecretLockScreen
              questions={LOCK_QUESTIONS}
              webhookUrl={ANSWERS_WEBHOOK_URL}
              isSoundOn={isSoundOn}
              currentSong={currentSong}
              onToggleSound={() => setIsSoundOn((s) => !s)}
              onUnlock={(answers) => {
                setSavedAnswers(answers);
                setIsLocked(false);
              }}
              onAdminBypass={(openVault) => {
                setAdminUnlocked(true);
                setIsLocked(false);
                setShowTeaser(false);
                if (openVault) {
                  setSavedAnswers(loadSavedAnswers());
                  setIsAnswersVaultOpen(true);
                }
              }}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!isLoading && !isMidnightSealed && !isLocked && showTeaser && (
            <TourTeaserOverlay onBegin={() => setShowTeaser(false)} />
          )}
        </AnimatePresence>

        {!isLoading && !isMidnightSealed && !isLocked && (
          <>
            <UniverseTransition jumpState={jumpState} />

            <AmbientPhotoFlow photos={BACKGROUND_FLOW_PHOTOS} />

            <FallingRoses />

            <HeartAtmosphere
              clickHearts={clickHearts}
              extraDense={currentIndex === TOTAL_SLIDES - 1}
            />

            <TopBar
              total={TOTAL_SLIDES}
              currentIndex={currentIndex}
              progressPct={progressPct}
              brandLabel={WRAPPED_DATA.brandLabel}
              themeName={theme.name}
              isPaused={isPaused}
              isSoundOn={isSoundOn}
              currentSong={currentSong}
              onSelectSlide={goToSlide}
              onTogglePause={() => setIsPaused((p) => !p)}
              onToggleSound={() => setIsSoundOn((s) => !s)}
              onNextSong={handleNextSong}
              onOpenPoems={openPoemBook}
              onOpenTreasures={() => {
                setIsPaused(true);
                setIsTreasuresOpen(true);
              }}
              onOpenAnswersVault={() => {
                setSavedAnswers(loadSavedAnswers());
                setIsAnswersVaultOpen(true);
              }}
            />

            <RubberOverscroll as="main" className="main-stage" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.section
                  key={currentIndex}
                  className="slide-container"
                  initial={{ opacity: 0, scale: 0.94, filter: "blur(5px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.04, filter: "blur(5px)" }}
                  transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
                >
                  {renderSlide()}
                </motion.section>
              </AnimatePresence>
            </RubberOverscroll>

            <footer className="bottom-bar">
              <button
                type="button"
                className="nav-arrow-btn"
                disabled={currentIndex === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
                <span>previous</span>
              </button>

              <div className="bottom-center-group">
                <div className="bottom-hearts-nav" aria-label="Universe navigation">
                  {SLIDE_THEMES.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`heart-dot-btn ${i === currentIndex ? "active" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(i);
                      }}
                      aria-label={`Jump to Universe ${i + 1}: ${t.name}`}
                      title={`Universe ${i + 1}: ${t.name}`}
                    >
                      <HeartSvg size={i === currentIndex ? 14 : 9} outline={i !== currentIndex} />
                    </button>
                  ))}
                </div>
                <div
                  className="universe-motto"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMottoTaps((n) => {
                      const next = n + 1;
                      if (next === 3) {
                        triggerSiteEasterEgg("motto-secret", "17 universes, 31 poems, 86 photos — all for one girl: my Sashee ♡", true);
                        return 0;
                      }
                      return next;
                    });
                  }}
                >
                  from universe to universe, my universe is always my Sashee ♡
                </div>
              </div>

              <button
                type="button"
                className="nav-arrow-btn is-next"
                disabled={currentIndex === TOTAL_SLIDES - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
                aria-label="Next page"
              >
                <span>next</span>
                <ChevronRight size={18} />
              </button>
            </footer>
          </>
        )}

      {!isLoading && !isMidnightSealed && !isLocked && !showTeaser && (
        <BabyPrinceGuide
          universeIndex={currentIndex}
          onEasterEgg={triggerSiteEasterEgg}
        />
      )}

      {/* Subtle Floating Easter Egg Discovery Toast */}
      <AnimatePresence>
        {easterToast && (
          <motion.div
            className="easter-toast"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <span className="easter-toast-badge">secret #{easterToast.count} found ✨</span>
            <span className="easter-toast-msg">{easterToast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <TreasuresModal
        isOpen={isTreasuresOpen}
        onClose={() => setIsTreasuresOpen(false)}
        webhookUrl={ANSWERS_WEBHOOK_URL}
        adminUnlocked={adminUnlocked}
        onDuckMusic={handleDuckMusic}
      />

      <SummaryModal
        isOpen={isSummaryOpen}
        data={WRAPPED_DATA}
        onClose={() => setIsSummaryOpen(false)}
      />

      <PoemBookModal
        isOpen={isPoemBookOpen}
        activePoemIndex={activePoemIndex}
        onSelectPoem={setActivePoemIndex}
        onClose={() => setIsPoemBookOpen(false)}
      />

        <AnswersViewerModal
          isOpen={isAnswersVaultOpen}
          answers={savedAnswers}
          onClose={() => setIsAnswersVaultOpen(false)}
        />

        <PhotoLightbox
          photo={enlargedPhoto}
          onClose={() => setEnlargedPhoto(null)}
        />
      </div>
    </PhotoModalContext.Provider>
    </MotionConfig>
  );
}
