import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export function StoryProgress({
  total,
  currentIndex,
  progressPct,
  brandLabel,
  isPaused,
  isSoundOn,
  onSelectSlide,
  onTogglePause,
  onToggleSound
}) {
  return (
    <header className="story-header">
      <div className="progress-track" role="tablist" aria-label="Story slides">
        {Array.from({ length: total }).map((_, i) => {
          const width =
            i < currentIndex ? 100 : i === currentIndex ? progressPct : 0;
          return (
            <button
              key={i}
              type="button"
              className="progress-seg"
              role="tab"
              aria-selected={i === currentIndex}
              aria-label={`Go to slide ${i + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectSlide(i);
              }}
            >
              <span className="progress-fill" style={{ width: `${width}%` }} />
            </button>
          );
        })}
      </div>

      <div className="header-bar">
        <div className="brand-pill">
          <span className="brand-dot" />
          <span>{brandLabel}</span>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePause();
            }}
            aria-label={isPaused ? "Play story" : "Pause story"}
            title={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSound();
            }}
            aria-label={isSoundOn ? "Mute sound" : "Enable sound"}
            title={isSoundOn ? "Mute" : "Enable chimes"}
          >
            {isSoundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
}
