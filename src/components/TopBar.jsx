import { BookOpen, Music, Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { POEM_STATS } from "../data/poems.js";
import { BlurCrossfadeIcon, MagneticButton } from "./MotionPrimitives.jsx";

export function TopBar({
  total,
  currentIndex,
  progressPct,
  brandLabel,
  themeName,
  isPaused,
  isSoundOn,
  currentSong,
  onSelectSlide,
  onTogglePause,
  onToggleSound,
  onNextSong,
  onOpenPoems,
  onOpenTreasures,
  onOpenAnswersVault
}) {
  return (
    <header className="top-bar">
      <div className="progress-row" role="tablist" aria-label="Chapters">
        {Array.from({ length: total }).map((_, i) => {
          const width =
            i < currentIndex ? 100 : i === currentIndex ? progressPct : 0;
          return (
            <button
              key={i}
              type="button"
              className={`progress-line ${i === currentIndex ? "is-active" : ""}`}
              role="tab"
              aria-selected={i === currentIndex}
              aria-label={`Page ${i + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSlide(i);
              }}
            >
              <span className="progress-line-fill" style={{ width: `${width}%` }} />
            </button>
          );
        })}
      </div>

      <div className="top-bar-meta">
        <div
          className="brand-signature"
          onDoubleClick={(e) => {
            e.stopPropagation();
            onOpenAnswersVault?.();
          }}
          title="for sashee ♡"
        >
          <HeartSvg size={13} className="brand-heart" />
          <span>{brandLabel}</span>
        </div>

        <div className="top-bar-right">
          <span className="palette-tag" title="Current two-tone universe">
            universe {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {themeName}
          </span>
          {currentSong && (
            <button
              type="button"
              className={`now-playing-pill ${isSoundOn ? "is-playing" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                if (!isSoundOn) onToggleSound();
                else onNextSong?.();
              }}
              title={
                isSoundOn
                  ? `Playing: ${currentSong.title} (click for next song)`
                  : `Click to play ${currentSong.title}`
              }
            >
              <Music size={12} />
              <span>{currentSong.shortTitle}</span>
            </button>
          )}
          <MagneticButton
            type="button"
            className="poems-pill-btn is-clickable"
            onClick={(e) => {
              e.stopPropagation();
              onOpenTreasures?.();
            }}
            title="Open Sashee's Secret Treasures (3D World Globe, Quiz, Sky Map, Scratch Cards, Wish Jar & more!)"
          >
            <Sparkles size={13} />
            <span>treasures</span>
          </MagneticButton>
          <MagneticButton
            type="button"
            className="poems-pill-btn is-clickable"
            onClick={(e) => {
              e.stopPropagation();
              onOpenPoems(0);
            }}
            title="Read all 31 poems written for Sashee"
          >
            <BookOpen size={13} />
            <span>{POEM_STATS.totalPoems} poems</span>
          </MagneticButton>
          <button
            type="button"
            className="quiet-btn is-clickable"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePause();
            }}
            aria-label={isPaused ? "Auto-play pages" : "Pause auto-play"}
            title={isPaused ? "Auto-play" : "Pause"}
          >
            <BlurCrossfadeIcon iconKey={isPaused ? "play" : "pause"}>
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </BlurCrossfadeIcon>
          </button>
          <button
            type="button"
            className="quiet-btn is-clickable"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            aria-label={isSoundOn ? "Mute music" : "Play music"}
            title={isSoundOn ? "Mute music" : "Play music"}
          >
            <BlurCrossfadeIcon iconKey={isSoundOn ? "on" : "off"}>
              {isSoundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </BlurCrossfadeIcon>
          </button>
        </div>
      </div>
    </header>
  );
}
