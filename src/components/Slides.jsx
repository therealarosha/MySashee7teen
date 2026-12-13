import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
  }
});

function AnimatedNumber({ target, suffix = "" }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <>
      {value.toLocaleString()}
      {suffix}
    </>
  );
}

export function CoverSlide({ data, onStart }) {
  return (
    <div className="slide-inner theme-cover">
      <div className="cover-num" aria-hidden="true">
        {data.age}
      </div>
      <motion.div className="cover-badge" {...fadeUp(0.05)}>
        {data.cover.badge}
      </motion.div>
      <motion.h1 className="headline headline-xl" {...fadeUp(0.15)}>
        {data.cover.headline}
      </motion.h1>
      <motion.p className="subcopy" {...fadeUp(0.26)}>
        {data.cover.tagline}
      </motion.p>
      <motion.button
        type="button"
        className="cta-btn"
        {...fadeUp(0.38)}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={(e) => {
          e.stopPropagation();
          onStart();
        }}
      >
        <span>{data.cover.cta}</span>
        <Sparkles size={16} />
      </motion.button>
    </div>
  );
}

export function StatsSlide({ data }) {
  return (
    <div className="slide-inner theme-stats">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.stats.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.stats.headline}
      </motion.h2>
      <motion.div className="stats-grid" {...fadeUp(0.24)}>
        {data.stats.items.map((item) => (
          <div className="stat-card" key={item.label}>
            <div className="stat-value">
              <AnimatedNumber target={item.value} suffix={item.suffix} />
            </div>
            <div className="stat-label">{item.label}</div>
          </div>
        ))}
      </motion.div>
      <motion.p className="stats-footnote" {...fadeUp(0.36)}>
        {data.stats.footnote}
      </motion.p>
    </div>
  );
}

export function MomentsSlide({ data }) {
  return (
    <div className="slide-inner theme-moments">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.moments.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.moments.headline}
      </motion.h2>
      <div className="moments-stack">
        {data.moments.cards.map((card, i) => (
          <motion.div
            className="moment-card"
            key={card.date}
            {...fadeUp(0.22 + i * 0.1)}
          >
            <div
              className="moment-thumb"
              style={{ background: card.placeholderGradient }}
            >
              {card.image ? (
                <img src={card.image} alt={card.caption} />
              ) : (
                <span>{card.emoji}</span>
              )}
            </div>
            <div>
              <div className="moment-date">{card.date}</div>
              <div className="moment-caption">{card.caption}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.p className="photo-hint" {...fadeUp(0.55)}>
        Sample photo slots — ready for your real memories 📸
      </motion.p>
    </div>
  );
}

export function TopFiveSlide({ data }) {
  return (
    <div className="slide-inner theme-top5">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.topFive.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.topFive.headline}
      </motion.h2>
      <div className="track-list">
        {data.topFive.tracks.map((track, i) => (
          <motion.div
            className="track-row"
            key={track.rank}
            {...fadeUp(0.2 + i * 0.08)}
          >
            <div className="track-rank">{track.rank}</div>
            <div className="track-art" style={{ background: track.color }}>
              {track.icon}
            </div>
            <div className="track-info">
              <div className="track-title">{track.title}</div>
              <div className="track-sub">{track.subtitle}</div>
            </div>
            <div className="track-dur">{track.duration}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function AuraSlide({ data }) {
  return (
    <div className="slide-inner theme-aura">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.aura.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.aura.headline}
      </motion.h2>
      <motion.div className="aura-orb-wrap" {...fadeUp(0.22)}>
        <div className="aura-orb" />
      </motion.div>
      <motion.p className="subcopy" {...fadeUp(0.3)}>
        {data.aura.description}
      </motion.p>
      <motion.div className="aura-bars" {...fadeUp(0.38)}>
        {data.aura.traits.map((trait, i) => (
          <div className="aura-row" key={trait.label}>
            <div className="aura-row-head">
              <span>{trait.label}</span>
              <span>{trait.pct}%</span>
            </div>
            <div className="aura-track">
              <motion.div
                className="aura-fill"
                style={{ background: trait.color }}
                initial={{ width: "0%" }}
                animate={{ width: `${trait.pct}%` }}
                transition={{
                  duration: 0.9,
                  delay: 0.42 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function SoundtrackSlide({ data, isPaused }) {
  return (
    <div className="slide-inner theme-soundtrack">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.soundtrack.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.soundtrack.headline}
      </motion.h2>
      <motion.div className="vinyl-card" {...fadeUp(0.24)}>
        <div className={`vinyl-disc ${isPaused ? "paused" : ""}`}>
          <div className="vinyl-center">
            {data.soundtrack.albumImage ? (
              <img src={data.soundtrack.albumImage} alt="Album cover" />
            ) : (
              "🎵"
            )}
          </div>
        </div>
        <div className="song-title">{data.soundtrack.songTitle}</div>
        <div className="song-artist">{data.soundtrack.artist}</div>
        <div className="eq-row" aria-hidden="true">
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
          <span className="eq-bar" />
        </div>
        <span className="play-badge">{data.soundtrack.playCount}</span>
        <p className="song-quote">{data.soundtrack.quote}</p>
      </motion.div>
    </div>
  );
}

export function FinaleSlide({ data, onOpenSummary, onReplay }) {
  return (
    <div className="slide-inner theme-finale">
      <motion.div className="eyebrow" {...fadeUp(0.05)}>
        {data.finale.eyebrow}
      </motion.div>
      <motion.h2 className="headline" {...fadeUp(0.14)}>
        {data.finale.headline}
      </motion.h2>
      <motion.div className="letter-card" {...fadeUp(0.24)}>
        <p className="letter-text">{data.finale.message}</p>
        <div className="letter-sig">{data.finale.signature}</div>
      </motion.div>
      <motion.div className="finale-actions" {...fadeUp(0.36)}>
        <button
          type="button"
          className="btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            onOpenSummary();
          }}
        >
          <Sparkles size={15} />
          <span>Summary Card</span>
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={(e) => {
            e.stopPropagation();
            onReplay();
          }}
        >
          <RotateCcw size={15} />
          <span>Replay</span>
        </button>
      </motion.div>
    </div>
  );
}
