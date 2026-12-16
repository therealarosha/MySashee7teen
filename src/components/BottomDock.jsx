import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  X
} from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { BlurCrossfadeIcon, MagneticButton } from "./MotionPrimitives.jsx";

const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 30 };

function VinylDiscSvg({ size = 38, isSpinning = false, showGrooves = true }) {
  return (
    <div
      className={`vinyl-disc-rotor ${isSpinning ? "is-spinning" : ""}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" width={size} height={size} className="vinyl-svg">
        {/* Outer vinyl record body */}
        <circle cx="50" cy="50" r="48" fill="currentColor" opacity="0.92" />
        <circle cx="50" cy="50" r="47.5" fill="none" stroke="var(--bg)" strokeWidth="1" opacity="0.25" />

        {/* Concentric vintage grooves */}
        {showGrooves && (
          <>
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg)" strokeWidth="0.6" opacity="0.18" />
            <circle cx="50" cy="50" r="37" fill="none" stroke="var(--bg)" strokeWidth="0.6" opacity="0.16" />
            <circle cx="50" cy="50" r="32" fill="none" stroke="var(--bg)" strokeWidth="0.6" opacity="0.18" />
            <circle cx="50" cy="50" r="27" fill="none" stroke="var(--bg)" strokeWidth="0.6" opacity="0.14" />
            <circle cx="50" cy="50" r="22" fill="none" stroke="var(--bg)" strokeWidth="0.6" opacity="0.18" />
            {/* Subtle vintage specular light reflection */}
            <path
              d="M 16 32 A 38 38 0 0 1 34 15"
              fill="none"
              stroke="var(--bg)"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.24"
            />
            <path
              d="M 84 68 A 38 38 0 0 1 66 85"
              fill="none"
              stroke="var(--bg)"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.18"
            />
          </>
        )}

        {/* Center paper record label */}
        <circle cx="50" cy="50" r="17" fill="var(--bg)" />
        <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
        {/* Tiny center spindle hole */}
        <circle cx="50" cy="50" r="3.4" fill="currentColor" />
      </svg>
    </div>
  );
}

export function BottomDock({
  slides,
  currentIndex,
  totalSlides,
  songs,
  currentSong,
  isSoundOn,
  volume,
  onVolumeChange,
  onToggleSound,
  onPrevSong,
  onNextSong,
  onSelectSong,
  onPrevSlide,
  onNextSlide,
  onSelectSlide,
  onMottoTap
}) {
  const [turntableOpen, setTurntableOpen] = useState(false);

  const VolumeIcon = !isSoundOn || volume <= 0.01 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <footer className="bottom-bar" onClick={(e) => e.stopPropagation()}>
      {/* Expandable Origin-Aware Vintage Vinyl Turntable Deck Popover */}
      <AnimatePresence>
        {turntableOpen && (
          <motion.div
            className="turntable-popover"
            style={{ transformOrigin: "bottom left" }}
            initial={{ opacity: 0, y: 14, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.88 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            <div className="turntable-head">
              <div className="turntable-title">
                <Disc3 size={13} />
                <span>vintage vinyl deck · sashee&apos;s soundtrack</span>
              </div>
              <button
                type="button"
                className="quiet-btn is-clickable"
                onClick={() => setTurntableOpen(false)}
                aria-label="Close vinyl deck"
              >
                <X size={14} />
              </button>
            </div>

            <div className="turntable-body">
              {/* Platter + Spinning Vinyl + Animated Tonearm Needle */}
              <div className="turntable-platter-wrap">
                <div className="turntable-platter">
                  <VinylDiscSvg size={138} isSpinning={isSoundOn} />
                  {/* Vintage Tonearm Needle */}
                  <motion.div
                    className="turntable-tonearm"
                    animate={{ rotate: isSoundOn ? 23 : 2 }}
                    transition={{ type: "spring", stiffness: 180, damping: 20 }}
                    aria-hidden="true"
                  >
                    <span className="tonearm-pivot" />
                    <span className="tonearm-rod" />
                    <span className="tonearm-head" />
                  </motion.div>
                </div>

                <div className="turntable-now-label">
                  <strong>{currentSong?.shortTitle || "Soundtrack"}</strong>
                  <span>{currentSong?.artist || "for sashee ♡"}</span>
                </div>

                {/* Volume Slider */}
                <div className="turntable-volume-row">
                  <button
                    type="button"
                    className="vinyl-ctrl-btn is-clickable"
                    onClick={onToggleSound}
                    aria-label={isSoundOn ? "Mute music" : "Unmute music"}
                  >
                    <BlurCrossfadeIcon iconKey={!isSoundOn || volume <= 0.01 ? "mute" : volume < 0.5 ? "low" : "high"}>
                      <VolumeIcon size={14} />
                    </BlurCrossfadeIcon>
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={isSoundOn ? volume : 0}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      onVolumeChange?.(v);
                      if (v > 0 && !isSoundOn) onToggleSound?.();
                    }}
                    className="turntable-slider is-clickable"
                    aria-label="Music volume"
                  />
                  <span className="turntable-vol-pct">
                    {Math.round((isSoundOn ? volume : 0) * 100)}%
                  </span>
                </div>
              </div>

              {/* 5-Song Vinyl Tracklist */}
              <div className="turntable-tracklist">
                {songs.map((song, idx) => {
                  const active = currentSong?.id === song.id;
                  return (
                    <motion.button
                      key={song.id}
                      type="button"
                      className={`turntable-track-btn is-clickable ${active ? "is-active" : ""}`}
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_SNAPPY}
                      onClick={() => onSelectSong?.(song.id)}
                    >
                      <span className="track-num">0{idx + 1}</span>
                      <span className="track-meta">
                        <span className="track-name">
                          {song.shortTitle}
                          {song.isFavorite ? " ♡" : ""}
                        </span>
                        <small className="track-artist">{song.artist}</small>
                      </span>
                      {active && isSoundOn && (
                        <span className="mini-eq" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT: Mini Vintage Vinyl Player + Music Controls */}
      <div className="dock-music-capsule">
        <button
          type="button"
          className={`mini-vinyl-trigger is-clickable ${turntableOpen ? "is-open" : ""}`}
          onClick={() => setTurntableOpen((v) => !v)}
          title="Open Vintage Vinyl Record Player"
          aria-label="Open Vintage Vinyl Record Player"
        >
          <VinylDiscSvg size={34} isSpinning={isSoundOn} />
          <motion.span
            className="mini-tonearm"
            animate={{ rotate: isSoundOn ? 22 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          className="dock-track-info is-clickable"
          onClick={() => setTurntableOpen((v) => !v)}
          title="Click to open vinyl record deck"
        >
          <span className="dock-track-title">
            {currentSong?.shortTitle || "Naadagam Geeya"}
          </span>
          <span className="dock-track-sub">
            {isSoundOn ? "spinning · tap record" : "paused · tap record"}
          </span>
        </button>

        <div className="dock-music-btns">
          <button
            type="button"
            className="vinyl-ctrl-btn is-clickable"
            onClick={onPrevSong}
            aria-label="Previous song"
            title="Previous song"
          >
            <SkipBack size={13} />
          </button>
          <button
            type="button"
            className={`vinyl-ctrl-btn is-play-btn is-clickable ${isSoundOn ? "is-playing" : ""}`}
            onClick={onToggleSound}
            aria-label={isSoundOn ? "Pause music" : "Play music"}
            title={isSoundOn ? "Pause music" : "Play music"}
          >
            <BlurCrossfadeIcon iconKey={isSoundOn ? "pause" : "play"}>
              {isSoundOn ? <Pause size={13} /> : <Play size={13} />}
            </BlurCrossfadeIcon>
          </button>
          <button
            type="button"
            className="vinyl-ctrl-btn is-clickable"
            onClick={onNextSong}
            aria-label="Next song"
            title="Next song"
          >
            <SkipForward size={13} />
          </button>
        </div>
      </div>

      {/* CENTER: 17-Universe Heart Timeline (with Pill Glide) + Motto */}
      <div className="bottom-center-group">
        <div className="bottom-hearts-nav" aria-label="Universe navigation">
          {slides.map((t, i) => {
            const isActive = i === currentIndex;
            return (
              <button
                key={t.id}
                type="button"
                className={`heart-dot-btn is-clickable ${isActive ? "active" : ""}`}
                onClick={() => onSelectSlide(i)}
                aria-label={`Jump to Universe ${i + 1}: ${t.name}`}
                title={`Universe ${i + 1}: ${t.name}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="bottomHeartGlide"
                    className="heart-dot-glide-ring"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                  />
                )}
                <HeartSvg size={isActive ? 13 : 8.5} outline={!isActive} />
              </button>
            );
          })}
        </div>
        <div className="universe-motto is-clickable" onClick={onMottoTap}>
          from universe to universe, my universe is always my Sashee ♡
        </div>
      </div>

      {/* RIGHT: Magnetic Previous / Next Universe Controls */}
      <div className="dock-nav-group">
        <MagneticButton
          type="button"
          className="nav-arrow-btn is-clickable"
          disabled={currentIndex === 0}
          onClick={onPrevSlide}
          aria-label="Previous universe"
        >
          <ChevronLeft size={16} />
          <span>prev</span>
        </MagneticButton>

        <MagneticButton
          type="button"
          className="nav-arrow-btn is-next is-clickable"
          disabled={currentIndex === totalSlides - 1}
          onClick={onNextSlide}
          aria-label="Next universe"
        >
          <span>next</span>
          <ChevronRight size={16} />
        </MagneticButton>
      </div>
    </footer>
  );
}
