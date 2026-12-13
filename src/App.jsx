import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  ChapterOneSlide,
  CoverSlide,
  DancingTributeSlide,
  DreamNightSlide,
  EssenceSlide,
  FinaleSlide,
  FriendWishesSlide,
  GallerySlide,
  HeadPrefectSlide,
  InfiniteLoveSlide,
  MemoriesSlide,
  PromisesSlide,
  SoundtrackSlide,
  SpeakerTributeSlide,
  StatsSlide,
  UsStatsSlide
} from "./components/Slides.jsx";
import { SummaryModal } from "./components/SummaryModal.jsx";
import { PoemBookModal } from "./components/PoemBookModal.jsx";
import { HeartLoader } from "./components/HeartLoader.jsx";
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
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [currentSongId, setCurrentSongId] = useState(UNIVERSE_SONG_MAP[0]);
  const [progressPct, setProgressPct] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(true);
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
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const loadedSongIdRef = useRef(null);
  const heartIdRef = useRef(0);
  const touchStartXRef = useRef(0);

  const theme = SLIDE_THEMES[currentIndex];
  const currentSong = getSongById(currentSongId);

  // Smooth HTML5 audio cross-fade to the best part (`startTime`) of any song
  const playTrackBestPart = useCallback((songId) => {
    const song = getSongById(songId);
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = "auto";
      el.volume = 0;
      audioRef.current = el;
    }
    const audio = audioRef.current;

    const startNewTrack = () => {
      loadedSongIdRef.current = song.id;
      audio.src = song.src;
      audio.volume = 0;

      const seekAndFadeIn = () => {
        try {
          if (song.startTime && audio.duration && song.startTime < audio.duration - 8) {
            audio.currentTime = song.startTime;
          }
        } catch {
          // Ignore seek errors before metadata
        }
        audio
          .play()
          .then(() => {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = setInterval(() => {
              if (audio.volume < 0.52) {
                audio.volume = Math.min(0.55, audio.volume + 0.045);
              } else {
                clearInterval(fadeIntervalRef.current);
              }
            }, 65);
          })
          .catch(() => {
            // Browser blocked autoplay until user clicks
          });
      };

      if (audio.readyState >= 1) {
        seekAndFadeIn();
      } else {
        audio.addEventListener("loadedmetadata", seekAndFadeIn, { once: true });
      }
    };

    // If switching songs while currently playing, smoothly fade out first
    if (!audio.paused && loadedSongIdRef.current && loadedSongIdRef.current !== song.id) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume = Math.max(0, audio.volume - 0.07);
        } else {
          clearInterval(fadeIntervalRef.current);
          audio.pause();
          startNewTrack();
        }
      }, 45);
    } else if (loadedSongIdRef.current === song.id) {
      // Resume same song gently
      audio
        .play()
        .then(() => {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = setInterval(() => {
            if (audio.volume < 0.52) {
              audio.volume = Math.min(0.55, audio.volume + 0.05);
            } else {
              clearInterval(fadeIntervalRef.current);
            }
          }, 60);
        })
        .catch(() => {});
    } else {
      startNewTrack();
    }
  }, []);

  // Keep audio synced with isSoundOn & currentSongId
  useEffect(() => {
    if (isSoundOn) {
      playTrackBestPart(currentSongId);
    } else if (audioRef.current) {
      clearInterval(fadeIntervalRef.current);
      const audio = audioRef.current;
      fadeIntervalRef.current = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume = Math.max(0, audio.volume - 0.08);
        } else {
          clearInterval(fadeIntervalRef.current);
          audio.pause();
        }
      }, 40);
    }
  }, [isSoundOn, currentSongId, playTrackBestPart]);

  // When a song finishes, seamlessly play the next song's best part
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => {
      const idx = SONGS.findIndex((s) => s.id === currentSongId);
      const next = SONGS[(idx + 1) % SONGS.length];
      setCurrentSongId(next.id);
    };
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, [currentSongId, isSoundOn]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      clearInterval(fadeIntervalRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
      }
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
      const targetTheme = SLIDE_THEMES[clamped];

      setJumpState({
        key: jumpCounterRef.current,
        targetIndex: clamped,
        targetName: targetTheme.name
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

  // Keyboard navigation + Ctrl+Shift+A secret shortcut for Arosha's Answers Vault
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setSavedAnswers(loadSavedAnswers());
        setIsAnswersVaultOpen((v) => !v);
        return;
      }
      if (isLocked) return;
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
      if (e.key === "Escape") {
        setIsSummaryOpen(false);
        setIsPoemBookOpen(false);
        setIsAnswersVaultOpen(false);
        setEnlargedPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLocked, nextSlide, prevSlide]);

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

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return <CoverSlide data={WRAPPED_DATA} onStart={() => goToSlide(1)} />;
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
        return <FriendWishesSlide data={WRAPPED_DATA} />;
      case 15:
        return <ChapterOneSlide data={WRAPPED_DATA} />;
      case 16:
        return (
          <FinaleSlide
            data={WRAPPED_DATA}
            onOpenSummary={() => {
              setIsPaused(true);
              setIsSummaryOpen(true);
            }}
            onReplay={() => goToSlide(0)}
          />
        );
      default:
        return null;
    }
  };

  return (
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
          {!isLoading && isLocked && (
            <SecretLockScreen
              questions={LOCK_QUESTIONS}
              webhookUrl={ANSWERS_WEBHOOK_URL}
              onUnlock={(answers) => {
                setSavedAnswers(answers);
                setIsLocked(false);
                setIsSoundOn(true);
              }}
              onSkipPreview={() => {
                setIsLocked(false);
                setIsSoundOn(true);
              }}
            />
          )}
        </AnimatePresence>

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
        onOpenAnswersVault={() => {
          setSavedAnswers(loadSavedAnswers());
          setIsAnswersVaultOpen(true);
        }}
      />

      <main className="main-stage" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentIndex}
            className="slide-container"
            initial={{ opacity: 0, scale: 0.93, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {renderSlide()}
          </motion.section>
        </AnimatePresence>
      </main>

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
          <div className="universe-motto">
            from universe to universe, my universe is always my Sashee ♡
          </div>
        </div>

        <button
          type="button"
          className="nav-arrow-btn"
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
  );
}
