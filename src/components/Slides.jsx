import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight, Mail, Mic, RotateCcw, Sparkles, X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { PhotoFrame } from "./PhotoFrame.jsx";
import { MagneticButton, MaskReveal } from "./MotionPrimitives.jsx";
import { POEM_STATS, POEMS } from "../data/poems.js";
import { getUniqueReason } from "../data/loveReasons.js";
import { SONGS } from "../data/songs.js";
import {
  BirthdayCandles,
  OpenWhenEnvelopes,
  SecretNoteModal,
  VouchersAndFlipCards
} from "./InteractiveExtras.jsx";

const softRise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
  }
});

function AnimatedNumber({ target, suffix = "" }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf;
    const duration = 1250;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <>
      {val.toLocaleString()}
      {suffix}
    </>
  );
}

function HeartDivider({ delay = 0.2 }) {
  return (
    <motion.div className="heart-divider" {...softRise(delay)} aria-hidden="true">
      <span className="divider-line" />
      <HeartSvg size={13} />
      <span className="divider-line" />
    </motion.div>
  );
}

const SCALE_BURST_HEARTS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  dx: (i % 2 === 0 ? 1 : -0.4) * (18 + (i * 11) % 62),
  dy: -16 - ((i * 13) % 52) + (i % 3 === 0 ? 34 : 0),
  size: 9 + (i % 3) * 4,
  outline: i % 2 === 1,
  rot: (i % 2 === 0 ? 1 : -1) * (12 + i * 5)
}));

function OverflowHeartScale({ label, delay = 0.35 }) {
  const [phase, setPhase] = useState("filling"); // filling -> burst -> beyond
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    let raf;
    let t1;
    let t2;
    const startTimer = setTimeout(() => {
      const duration = 850;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 2.5);
        setDisplayPct(Math.round(eased * 100));
        if (p < 1) {
          raf = requestAnimationFrame(step);
        } else {
          setPhase("burst");
          t1 = setTimeout(() => setPhase("beyond"), 120);
        }
      };
      raf = requestAnimationFrame(step);
    }, delay * 1000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(t1);
      clearTimeout(t2);
      cancelAnimationFrame(raf);
    };
  }, [delay]);

  const isOver = phase === "burst" || phase === "beyond";

  return (
    <motion.div className="essence-row" {...softRise(delay)}>
      <div className="essence-head">
        <span>{label}</span>
        <span className={`essence-pct ${isOver ? "is-infinite" : ""}`}>
          {isOver ? "100% → ∞ ♡" : `${displayPct}%`}
        </span>
      </div>
      <div className="essence-track overflow-visible">
        <motion.div
          className={`essence-fill ${phase === "beyond" ? "beyond-screen" : ""}`}
          initial={{ width: "0%" }}
          animate={{
            width:
              phase === "beyond"
                ? "165vw"
                : phase === "burst"
                  ? "100%"
                  : `${displayPct}%`
          }}
          transition={
            phase === "beyond"
              ? { duration: 1.15, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.08, ease: "linear" }
          }
        />

        {/* Heart explosion right at the 100% mark */}
        {isOver && (
          <div className="scale-heart-burst" aria-hidden="true">
            {SCALE_BURST_HEARTS.map((h) => (
              <motion.span
                key={h.id}
                className="scale-burst-heart"
                initial={{ opacity: 0.95, scale: 0.3, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: 0,
                  scale: 1.15,
                  x: h.dx,
                  y: h.dy,
                  rotate: h.rot
                }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <HeartSvg size={h.size} outline={h.outline} />
              </motion.span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* Jan 1st Midnight Countdown / Celebration Pill */
function JanFirstPill() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      // Target next Jan 1st 00:00:00 (or celebrate if it's Jan 1st!)
      if (now.getMonth() === 0 && now.getDate() === 1) {
        setLabel("january 1st · happy sweet 17th & happy new year ♡");
        return;
      }
      const nextJan1 = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
      const diff = Math.max(0, nextJan1.getTime() - now.getTime());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hrs = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setLabel(
        `jan 1st countdown · ${days}d ${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`
      );
    };
    compute();
    const id = setInterval(compute, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div className="jan-first-pill" {...softRise(0.02)}>
      <Sparkles size={12} />
      <span>{label}</span>
    </motion.div>
  );
}

/* 1. Navy Blue & White — Jan 1st Cover Split */
export function CoverSlide({ data, onStart, onEasterEgg }) {
  const c = data.cover;
  return (
    <div className="spread spread-cover">
      <div className="spread-text">
        <JanFirstPill />
        <motion.div className="kicker" {...softRise(0.08)}>
          <HeartSvg size={11} />
          <span>{c.kicker}</span>
        </motion.div>
        <MaskReveal delay={0.1}>
          <h1
            className="display-title display-hero is-clickable"
            onClick={(e) => {
              e.stopPropagation();
              onEasterEgg?.("cover-title", "Happy 17th Birthday, Babygirl — forever yours, Arosha ♡");
            }}
          >
            {c.title}
          </h1>
        </MaskReveal>
        <motion.p className="handwritten-lead" {...softRise(0.24)}>
          {c.handwritten}
        </motion.p>
        <HeartDivider delay={0.3} />
        <motion.p className="body-note" {...softRise(0.36)}>
          {c.note}
        </motion.p>
        <MagneticButton
          type="button"
          className="outline-cta is-clickable"
          onClick={(e) => {
            e.stopPropagation();
            onStart();
          }}
        >
          <span>{c.cta}</span>
          <ArrowRight size={16} />
        </MagneticButton>
      </div>

      <div className="spread-visual visual-cover">
        <span
          className="watermark-num"
          style={{ pointerEvents: "auto" }}
          onClick={(e) => {
            e.stopPropagation();
            onEasterEgg?.("watermark-17", "17 years ago on Jan 1st, 2010 — my whole universe began ♡");
          }}
        >
          17
        </span>
        <PhotoFrame
          src={c.heroPhoto.src}
          caption={c.heroPhoto.caption}
          date={c.heroPhoto.date}
          aspect="tall"
          tilt={-2.2}
          delay={0.2}
          className="cover-hero-photo"
        />
        <PhotoFrame
          src={c.miniPhoto.src}
          caption={c.miniPhoto.caption}
          aspect="square"
          tilt={4}
          delay={0.38}
          className="cover-mini-photo"
        />
      </div>
    </div>
  );
}

/* 2. Maroon & Beige — Baby Sashee Scrapbook (6 Baby Photo Slots + Letter from 2010 Baby Sashee) */
export function BabySasheeSlide({ data }) {
  const s = data.babySashee;
  const [babyLetterOpen, setBabyLetterOpen] = useState(false);

  return (
    <>
      <div className="spread spread-hp">
        <div className="spread-text">
          <motion.div className="kicker" {...softRise(0.06)}>
            <HeartSvg size={11} />
            <span>{s.kicker}</span>
          </motion.div>
          <motion.h2 className="display-title" {...softRise(0.14)}>
            {s.title}
          </motion.h2>
          <motion.p className="handwritten-lead" {...softRise(0.22)}>
            “{s.handwritten}”
          </motion.p>
          <HeartDivider delay={0.28} />
          <motion.p className="body-note" {...softRise(0.34)}>
            {s.note}
          </motion.p>
          <motion.div className="handwritten-sig" {...softRise(0.4)}>
            {s.signature}
          </motion.div>

          <motion.button
            type="button"
            className="outline-cta"
            {...softRise(0.46)}
            onClick={(e) => {
              e.stopPropagation();
              setBabyLetterOpen(true);
            }}
          >
            <Mail size={14} />
            <span>letter from 2010 baby sashee ♡</span>
          </motion.button>
        </div>

        <div className="spread-visual visual-hp-6">
          {s.photos.map((p, i) => (
            <PhotoFrame
              key={p.date}
              src={p.src}
              caption={p.caption}
              date={p.date}
              aspect="square"
              tilt={i % 2 === 0 ? -2.2 : 2.2}
              delay={0.16 + i * 0.07}
              className="hp-photo-tile"
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {babyLetterOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setBabyLetterOpen(false);
            }}
          >
            <motion.div
              className="envelope-letter-modal"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setBabyLetterOpen(false)}
                aria-label="Close letter"
              >
                <X size={16} />
              </button>
              <div className="kicker" style={{ marginBottom: 8 }}>
                <HeartSvg size={11} />
                <span>from january 1st, 2010 → january 1st, 2027</span>
              </div>
              <h3 className="envelope-modal-title">Dear 17-Year-Old Me ♡</h3>
              <div className="heart-divider" style={{ margin: "14px 0 18px" }}>
                <span className="divider-line" />
                <HeartSvg size={12} />
                <span className="divider-line" />
              </div>
              <p className="envelope-modal-body">
                Hi big me!! Look at us — we actually made it to Sweet 17! I heard you won a whole Russian Christmas All-Star dancing competition, survived 364 days as the strongest Head Prefect ever, and still make everyone smile the second you walk into a room. Don&apos;t ever lose our tiny laugh, okay? Keep being kind, keep being brave, and keep letting the people who adore you love you with their whole hearts. I&apos;m so proud of who we grew up to be! ♡
              </p>
              <div className="handwritten-sig" style={{ marginTop: 18 }}>
                — love, tiny 2010 Sashee ♡
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* 15. Pink & White — Split Portrait + Handwritten Note */
export function ChapterOneSlide({ data }) {
  const s = data.chapterOne;
  return (
    <div className="spread spread-reverse">
      <div className="spread-visual visual-duo">
        <PhotoFrame
          src={s.photos[0].src}
          caption={s.photos[0].caption}
          date={s.photos[0].date}
          aspect="portrait"
          tilt={-3}
          delay={0.18}
          className="duo-primary"
        />
        <PhotoFrame
          src={s.photos[1].src}
          caption={s.photos[1].caption}
          date={s.photos[1].date}
          aspect="portrait"
          tilt={3.2}
          delay={0.32}
          className="duo-secondary"
        />
      </div>

      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.24)}>
          “{s.handwritten}”
        </motion.p>
        <HeartDivider delay={0.3} />
        <motion.p className="body-note" {...softRise(0.36)}>
          {s.note}
        </motion.p>
        <motion.div className="handwritten-sig" {...softRise(0.46)}>
          {s.signature}
        </motion.div>
      </div>
    </div>
  );
}

/* 3. Maroon & White — Russian Christmas All-Star Dancing Competition Champion */
export function DancingTributeSlide({ data }) {
  const s = data.dancing;
  return (
    <div className="spread spread-tribute">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <Sparkles size={12} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>
        <HeartDivider delay={0.28} />
        <motion.p className="body-note" {...softRise(0.34)}>
          {s.note}
        </motion.p>
        <motion.div className="tribute-badge-pill" {...softRise(0.44)}>
          <Award size={15} />
          <span>{s.highlightStat}</span>
        </motion.div>
      </div>

      <div className="spread-visual visual-dance-5">
        <PhotoFrame
          src={s.photos[0].src}
          caption={s.photos[0].caption}
          date={s.photos[0].date}
          aspect="portrait"
          tilt={-2}
          delay={0.18}
          className="dance-hero"
        />
        <div className="dance-grid-4">
          {s.photos.slice(1).map((p, i) => (
            <PhotoFrame
              key={p.date}
              src={p.src}
              caption={p.caption}
              date={p.date}
              aspect="square"
              tilt={i % 2 === 0 ? -2.2 : 2.2}
              delay={0.26 + i * 0.08}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4. Light Blue & White — Head Prefect of the School (364 Days of Resilience + 6 Photos + Arosha's Full Letter) */
export function HeadPrefectSlide({ data }) {
  const s = data.headPrefect;
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <>
      <div className="spread spread-hp">
        <div className="spread-text">
          <motion.div className="kicker" {...softRise(0.06)}>
            <Award size={12} />
            <span>{s.kicker}</span>
          </motion.div>
          <motion.h2 className="display-title" {...softRise(0.14)}>
            {s.title}
          </motion.h2>
          <motion.p className="handwritten-lead" {...softRise(0.22)}>
            “{s.handwritten}”
          </motion.p>
          <HeartDivider delay={0.28} />
          <motion.p className="body-note" {...softRise(0.34)}>
            {s.excerpt}
          </motion.p>

          <motion.button
            type="button"
            className="solid-cta"
            {...softRise(0.44)}
            onClick={(e) => {
              e.stopPropagation();
              setLetterOpen(true);
            }}
          >
            <Mail size={15} />
            <span>read Arosha&apos;s HP day message ♡</span>
          </motion.button>
        </div>

        <div className="spread-visual visual-hp-6">
          {s.photos.map((p, i) => (
            <PhotoFrame
              key={p.date}
              src={p.src}
              caption={p.caption}
              date={p.date}
              aspect="square"
              tilt={i % 2 === 0 ? -1.8 : 1.8}
              delay={0.16 + i * 0.07}
              className="hp-photo-tile"
            />
          ))}
        </div>
      </div>

      {/* Full Heartfelt HP Day Letter Modal */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setLetterOpen(false);
            }}
          >
            <motion.div
              className="hp-letter-modal"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setLetterOpen(false)}
                aria-label="Close letter"
              >
                <X size={16} />
              </button>

              <div className="kicker" style={{ marginBottom: 8 }}>
                <HeartSvg size={11} />
                <span>the morning you stepped out as head prefect</span>
              </div>
              <h3 className="hp-letter-title">For My Resilient Head Prefect ♡</h3>
              <div className="heart-divider" style={{ margin: "14px 0 18px" }}>
                <span className="divider-line" />
                <HeartSvg size={12} />
                <span className="divider-line" />
              </div>

              <div className="hp-letter-scroll">
                <p className="hp-letter-body">{s.fullLetter}</p>
                <div className="hp-letter-hearts-row" aria-hidden="true">
                  {Array.from({ length: 18 }, (_, i) => (
                    <HeartSvg key={i} size={13} />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* 5. Dark Brown & Light — Incredible Speaker Tribute */
export function SpeakerTributeSlide({ data }) {
  const s = data.speaker;
  return (
    <div className="spread spread-reverse">
      <div className="spread-visual visual-quad">
        {s.photos.map((p, i) => (
          <PhotoFrame
            key={p.date}
            src={p.src}
            caption={p.caption}
            date={p.date}
            aspect="square"
            tilt={i % 2 === 0 ? -2.2 : 2.2}
            delay={0.18 + i * 0.09}
          />
        ))}
      </div>

      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <Mic size={12} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>
        <HeartDivider delay={0.28} />
        <motion.p className="body-note" {...softRise(0.34)}>
          {s.note}
        </motion.p>

        <motion.div className="speaker-wave-pill" {...softRise(0.44)}>
          <Mic size={14} />
          <span>{s.badge}</span>
          <div className="speaker-mini-wave" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* 8. Dark Brown & Light — By The Numbers + 3 Polaroids */
export function StatsSlide({ data, onOpenPoems }) {
  const s = data.stats;
  return (
    <div className="spread">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>

        <motion.div className="stats-minimal-grid" {...softRise(0.32)}>
          {s.items.map((item) => (
            <div className="stat-minimal" key={item.label}>
              <div className="stat-big">
                <AnimatedNumber target={item.value} suffix={item.suffix} />
              </div>
              <div className="stat-sub">{item.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.button
          type="button"
          className="outline-cta"
          {...softRise(0.42)}
          onClick={(e) => {
            e.stopPropagation();
            onOpenPoems(0);
          }}
        >
          <BookOpen size={15} />
          <span>read all {POEM_STATS.totalPoems} poems</span>
        </motion.button>
      </div>

      <div className="spread-visual visual-trio-fan">
        <PhotoFrame
          src={s.photos[0].src}
          caption={s.photos[0].caption}
          aspect="portrait"
          tilt={-5}
          delay={0.2}
          className="fan-left"
        />
        <PhotoFrame
          src={s.photos[1].src}
          caption={s.photos[1].caption}
          aspect="portrait"
          tilt={0.8}
          delay={0.32}
          className="fan-center"
        />
        <PhotoFrame
          src={s.photos[2].src}
          caption={s.photos[2].caption}
          aspect="portrait"
          tilt={5.5}
          delay={0.44}
          className="fan-right"
        />
      </div>
    </div>
  );
}

/* 4. Pink & White — 4-Photo Collage + Handwritten Note */
export function GallerySlide({ data }) {
  const s = data.gallery;
  return (
    <div className="spread spread-gallery">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.24)}>
          {s.handwritten}
        </motion.p>
        <HeartDivider delay={0.3} />
        <motion.p className="body-note" {...softRise(0.36)}>
          {s.note}
        </motion.p>
      </div>

      <div className="spread-visual visual-quad">
        {s.photos.map((p, i) => (
          <PhotoFrame
            key={p.date}
            src={p.src}
            caption={p.caption}
            date={p.date}
            aspect="square"
            tilt={i % 2 === 0 ? -2.2 : 2.2}
            delay={0.18 + i * 0.09}
          />
        ))}
      </div>
    </div>
  );
}

/* 4. Pink & White — Us Stats (Calls, Texting, Arguments) */
export function UsStatsSlide({ data }) {
  const s = data.usStats;
  return (
    <div className="spread spread-reverse">
      <div className="spread-visual visual-duo">
        <PhotoFrame
          src={s.photos[0].src}
          caption={s.photos[0].caption}
          date={s.photos[0].date}
          aspect="portrait"
          tilt={-2.8}
          delay={0.2}
          className="duo-primary"
        />
        <PhotoFrame
          src={s.photos[1].src}
          caption={s.photos[1].caption}
          date={s.photos[1].date}
          aspect="portrait"
          tilt={3}
          delay={0.34}
          className="duo-secondary"
        />
      </div>

      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>

        <div className="us-stats-stack">
          {s.cards.map((card, i) => (
            <motion.div
              className="us-stat-card"
              key={card.label}
              {...softRise(0.28 + i * 0.1)}
            >
              <div className="us-stat-top">
                <span className="us-stat-label">{card.label}</span>
                <span className="us-stat-value">
                  {card.display === "1,000,000" ? (
                    <AnimatedNumber target={1000000} />
                  ) : (
                    card.display
                  )}
                </span>
              </div>
              <p className="us-stat-answer">{card.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5. Maroon & Black — Infinite Scrolling Unique Reasons I Love My Babygirl */
export function InfiniteLoveSlide({ data }) {
  const s = data.infiniteLove;
  const [loadedCount, setLoadedCount] = useState(40);
  const [isHovering, setIsHovering] = useState(false);
  const scrollRef = useRef(null);

  // Gentle auto-scroll that pauses on hover and infinitely loads unique reasons
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let rafId;

    const autoScroll = () => {
      if (!isHovering) {
        el.scrollTop += 0.55;
        if (el.scrollHeight - el.scrollTop - el.clientHeight < 260) {
          setLoadedCount((c) => Math.min(c + 35, 1000000));
        }
      }
      rafId = requestAnimationFrame(autoScroll);
    };

    rafId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(rafId);
  }, [isHovering]);

  const handleManualScroll = (e) => {
    const el = e.currentTarget;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 300) {
      setLoadedCount((c) => Math.min(c + 40, 1000000));
    }
  };

  return (
    <div className="spread spread-infinite-love">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>

        <div className="love-mini-photos">
          <PhotoFrame
            src={s.photos[0].src}
            caption={s.photos[0].caption}
            aspect="square"
            tilt={-2.5}
            delay={0.3}
            className="love-mini-card"
          />
          <PhotoFrame
            src={s.photos[1].src}
            caption={s.photos[1].caption}
            aspect="square"
            tilt={2.5}
            delay={0.4}
            className="love-mini-card"
          />
        </div>
      </div>

      <motion.div
        className="infinite-love-panel"
        {...softRise(0.24)}
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="infinite-love-head">
          <span>
            loaded {loadedCount.toLocaleString()} of 1,000,000+ unique reasons
          </span>
          <span className="infinite-status">
            {isHovering ? "paused to read · scroll down ♡" : "scrolling endlessly ♡"}
          </span>
        </div>

        <div
          className="infinite-love-scroll"
          ref={scrollRef}
          onScroll={handleManualScroll}
        >
          {Array.from({ length: loadedCount }, (_, i) => (
            <div className="infinite-reason-row" key={i}>
              <span className="infinite-reason-num">
                #{String(i + 1).padStart(3, "0")}
              </span>
              <span className="infinite-reason-text">{getUniqueReason(i)}</span>
              <HeartSvg size={11} outline className="infinite-reason-heart" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* 14. Olive Green & White — Promises + "Open When..." Wax-Sealed Envelopes */
export function PromisesSlide({ data }) {
  const s = data.promises;
  return (
    <div className="spread spread-envelopes">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>

        <ul className="promises-list">
          {s.items.map((promise, i) => (
            <motion.li
              className="promise-item"
              key={i}
              {...softRise(0.28 + i * 0.08)}
            >
              <HeartSvg size={13} className="promise-heart" />
              <span>{promise}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div className="spread-visual" {...softRise(0.26)}>
        <OpenWhenEnvelopes />
      </motion.div>
    </div>
  );
}

/* 11. Maroon & Beige — Dream Night & Sunset Memories */
export function DreamNightSlide({ data }) {
  const s = data.dreamNight;
  return (
    <div className="spread spread-reverse">
      <div className="spread-visual visual-quad">
        {s.photos.map((p, i) => (
          <PhotoFrame
            key={p.date}
            src={p.src}
            caption={p.caption}
            date={p.date}
            aspect="square"
            tilt={i % 2 === 0 ? -2.4 : 2.4}
            delay={0.18 + i * 0.09}
          />
        ))}
      </div>

      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.24)}>
          {s.handwritten}
        </motion.p>
        <HeartDivider delay={0.3} />
        <motion.p className="body-note" {...softRise(0.36)}>
          {s.note}
        </motion.p>
      </div>
    </div>
  );
}

/* 6. Olive Green & White — Interactive 31-Poem Keepsake Spread */
export function MemoriesSlide({ data, onOpenPoems }) {
  const [previewIdx, setPreviewIdx] = useState(6); // Starts on "The Angel in My Life."
  const [flipDir, setFlipDir] = useState(1);
  const poem = POEMS[previewIdx];

  const handleTurn = (delta) => {
    setFlipDir(delta);
    setPreviewIdx((i) => (i + delta + POEMS.length) % POEMS.length);
  };

  return (
    <div className="spread spread-poems">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{POEM_STATS.totalPoems} poems written for you</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {"Every word\nI wrote\nfor you"}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {POEM_STATS.totalLines} lines · {POEM_STATS.totalWords.toLocaleString()} words from my heart ♡
        </motion.p>
        <HeartDivider delay={0.28} />
        <motion.p className="body-note" {...softRise(0.34)}>
          Whenever words weren&apos;t enough out loud, I wrote them down for you. Turn pages right here, or open the full two-page poetry book to read all {POEM_STATS.totalPoems}.
        </motion.p>

        <motion.div className="poem-slide-actions" {...softRise(0.42)}>
          <button
            type="button"
            className="solid-cta"
            onClick={(e) => {
              e.stopPropagation();
              onOpenPoems(previewIdx);
            }}
          >
            <BookOpen size={15} />
            <span>open poetry book</span>
          </button>
        </motion.div>

        <motion.div className="poem-mini-photo-row" {...softRise(0.48)}>
          <PhotoFrame
            src={data.memories.photos[0].src}
            caption={data.memories.photos[0].caption}
            aspect="landscape"
            tilt={-1.5}
            delay={0.48}
            className="poem-accent-photo"
          />
        </motion.div>
      </div>

      <motion.div
        className="poem-preview-card poem-preview-3d"
        {...softRise(0.24)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="poem-preview-header">
          <span className="poem-preview-count">
            page {String(previewIdx + 1).padStart(2, "0")} / {POEMS.length}
          </span>
          <div className="poem-preview-controls">
            <button
              type="button"
              className="quiet-btn"
              onClick={() => handleTurn(-1)}
              aria-label="Turn page back"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="quiet-btn"
              onClick={() => handleTurn(1)}
              aria-label="Turn to next page"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="poem-preview-3d-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={poem.id}
              className="poem-preview-page-leaf"
              initial={{
                opacity: 0,
                rotateY: flipDir > 0 ? 42 : -42,
                transformOrigin: flipDir > 0 ? "left center" : "right center"
              }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{
                opacity: 0,
                rotateY: flipDir > 0 ? -48 : 48,
                transformOrigin: flipDir > 0 ? "left center" : "right center"
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="poem-preview-title">{poem.title}</h3>
              <div className="poem-preview-scroll">
                <p className="poem-preview-body">{poem.body}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="poem-preview-footer">
          <span className="poem-preview-hint">turn pages or open the full open book</span>
          <button
            type="button"
            className="poem-expand-link"
            onClick={() => onOpenPoems(previewIdx)}
          >
            open book ♡
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* 7. Dark Brown & Light — Her Essence */
export function EssenceSlide({ data }) {
  const s = data.essence;
  return (
    <div className="spread spread-reverse">
      <div className="spread-visual visual-duo">
        <PhotoFrame
          src={s.photos[0].src}
          caption={s.photos[0].caption}
          aspect="portrait"
          tilt={-2.2}
          delay={0.18}
          className="duo-primary"
        />
        <PhotoFrame
          src={s.photos[1].src}
          caption={s.photos[1].caption}
          aspect="portrait"
          tilt={2.8}
          delay={0.32}
          className="duo-secondary"
        />
      </div>

      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>
        <motion.p className="body-note" {...softRise(0.28)}>
          {s.note}
        </motion.p>

        <div className="essence-bars">
          {s.traits.map((tr, i) => (
            <OverflowHeartScale
              key={tr.label}
              label={tr.label}
              delay={0.35 + i * 0.32}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 12. Navy Blue & White — Soundtrack Vinyl Jukebox (Her #1 Favorite: Naadagam Geeya!) */
export function SoundtrackSlide({
  data,
  isSoundOn,
  currentSong,
  onSelectSong,
  onToggleSound
}) {
  const s = data.soundtrack;
  const activeSong = currentSong || SONGS[0];

  return (
    <div className="spread">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>

        <motion.div
          className="vinyl-minimal-card is-clickable"
          {...softRise(0.3)}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSound?.();
          }}
          title={isSoundOn ? "Click to pause music" : "Click to play music"}
        >
          <div className={`minimal-disc ${!isSoundOn ? "paused" : ""}`}>
            <div className="minimal-disc-ring" />
            <div className="minimal-disc-center">
              <HeartSvg size={16} />
            </div>
          </div>
          <div className="vinyl-meta">
            <div className="vinyl-song">{activeSong.title}</div>
            <div className="vinyl-artist">{activeSong.artist}</div>
            <div className="minimal-eq" aria-hidden="true">
              <span className={!isSoundOn ? "paused" : ""} />
              <span className={!isSoundOn ? "paused" : ""} />
              <span className={!isSoundOn ? "paused" : ""} />
              <span className={!isSoundOn ? "paused" : ""} />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="jukebox-list"
          {...softRise(0.38)}
          onClick={(e) => e.stopPropagation()}
        >
          {SONGS.map((song, idx) => {
            const isCurrent = activeSong.id === song.id;
            return (
              <button
                key={song.id}
                type="button"
                className={`jukebox-track ${isCurrent ? "is-active" : ""}`}
                onClick={() => onSelectSong?.(song.id)}
              >
                <span className="jukebox-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="jukebox-title">
                  {song.shortTitle}
                  {song.isFavorite && " · #1 favorite ♡"}
                </span>
                <span className="jukebox-play-tag">
                  {isCurrent && isSoundOn ? "playing ♪" : "play best part"}
                </span>
              </button>
            );
          })}
        </motion.div>
      </div>

      <div className="spread-visual visual-duo">
        <PhotoFrame
          src={s.albumPhoto.src}
          caption={s.albumPhoto.caption}
          aspect="square"
          tilt={-2.5}
          delay={0.22}
          className="duo-primary"
        />
        <PhotoFrame
          src={s.sidePhoto.src}
          caption={s.sidePhoto.caption}
          aspect="portrait"
          tilt={3}
          delay={0.36}
          className="duo-secondary"
        />
      </div>
    </div>
  );
}

/* 15. Pink & White — Just You & Me: Sweet 17 Love Vouchers & Playful 3D Flip Cards */
export function OurWorldSlide({ data }) {
  const s = data.ourWorld;
  return (
    <div className="spread spread-extras">
      <div className="spread-text">
        <motion.div className="kicker" {...softRise(0.06)}>
          <HeartSvg size={11} />
          <span>{s.kicker}</span>
        </motion.div>
        <motion.h2 className="display-title" {...softRise(0.14)}>
          {s.title}
        </motion.h2>
        <motion.p className="handwritten-lead" {...softRise(0.22)}>
          {s.handwritten}
        </motion.p>
        <HeartDivider delay={0.28} />
        <motion.p className="body-note" {...softRise(0.34)}>
          {s.note}
        </motion.p>
        <motion.div className="handwritten-sig" {...softRise(0.42)}>
          {s.signature}
        </motion.div>
      </div>

      <motion.div className="spread-visual" {...softRise(0.24)}>
        <VouchersAndFlipCards />
      </motion.div>
    </div>
  );
}

const BEST_MEM_EXPLOSION = Array.from({ length: 48 }, (_, i) => {
  const wave = i % 3;
  const angle = (i / 48) * Math.PI * 2 + wave * 0.19;
  const dist =
    wave === 0
      ? 130 + (i % 5) * 34
      : wave === 1
        ? 270 + (i % 6) * 48
        : 430 + (i % 7) * 65;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist * 0.72,
    size: 12 + (i % 4) * 7,
    outline: i % 3 === 1,
    delay: wave * 0.045,
    rot: (i % 2 === 0 ? 1 : -1) * (20 + (i % 6) * 24)
  };
});

/* 16. Maroon & White — Super-Fast Spin -> Heart Explosion -> Grand Reveal (IMG_5779) */
export function BestMemorySlide({ data }) {
  const s = data.bestMemory;
  const [stage, setStage] = useState("spinning"); // spinning -> exploding -> revealed
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    setStage("spinning");
    const t1 = setTimeout(() => setStage("exploding"), 1350);
    const t2 = setTimeout(() => setStage("revealed"), 1950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [runId]);

  const replaySequence = (e) => {
    e.stopPropagation();
    setRunId((n) => n + 1);
  };

  return (
    <div className="best-mem-stage" key={runId}>
      {/* PHASE 1 & 2: Centered Super-Fast Spinning Photo -> Explodes into 48 Hearts */}
      <AnimatePresence>
        {stage !== "revealed" && (
          <motion.div
            className="best-mem-intro-layer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {stage === "spinning" && (
              <motion.div
                className="best-mem-spinner"
                initial={{ scale: 0.45, rotate: 0, opacity: 0.9 }}
                animate={{
                  scale: [0.45, 0.85, 1.05, 1.18],
                  rotate: [0, 360, 1260, 2520],
                  opacity: [0.9, 1, 1, 1]
                }}
                transition={{
                  duration: 1.35,
                  times: [0, 0.35, 0.72, 1],
                  ease: [0.55, 0.05, 0.85, 0.1]
                }}
              >
                <img src={s.photo.src} alt={s.photo.caption} />
              </motion.div>
            )}

            {stage === "exploding" && (
              <>
                <motion.div
                  className="best-mem-flash"
                  initial={{ opacity: 0.92 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  aria-hidden="true"
                />
                <motion.span
                  className="best-mem-shockwave"
                  initial={{ scale: 0.25, opacity: 0.9 }}
                  animate={{ scale: 6, opacity: 0 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                />
                <div className="best-mem-explosion-center" aria-hidden="true">
                  {BEST_MEM_EXPLOSION.map((h) => (
                    <motion.span
                      key={h.id}
                      className="best-mem-burst-heart"
                      initial={{ opacity: 1, scale: 0.2, x: 0, y: 0, rotate: 0 }}
                      animate={{
                        opacity: [1, 1, 0],
                        scale: [0.25, 1.35, 0.85],
                        x: h.x,
                        y: h.y,
                        rotate: h.rot
                      }}
                      transition={{
                        duration: 0.95,
                        delay: h.delay,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                    >
                      <HeartSvg size={h.size} outline={h.outline} />
                    </motion.span>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 3: Grand Reveal of BOTH the Image & THE BEST MEMORY SO FAR IN OUR LIVES */}
      {stage === "revealed" && (
        <div className="spread spread-best-memory">
          <div className="spread-text">
            <motion.div
              className="kicker best-mem-kicker"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <Sparkles size={13} />
              <span>{s.kicker}</span>
              <Sparkles size={13} />
            </motion.div>

            <motion.h2
              className="display-title best-mem-title"
              initial={{ opacity: 0, scale: 1.22, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 165, damping: 15, delay: 0.14 }}
            >
              {s.title}
            </motion.h2>

            <motion.p
              className="handwritten-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
            >
              {s.handwritten}
            </motion.p>

            <HeartDivider delay={0.42} />

            <motion.p
              className="body-note"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48 }}
            >
              {s.note}
            </motion.p>

            <motion.button
              type="button"
              className="outline-cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              onClick={replaySequence}
            >
              <RotateCcw size={14} />
              <span>replay reveal</span>
            </motion.button>
          </div>

          <div className="spread-visual best-mem-visual">
            <div className="best-mem-starburst" aria-hidden="true" />
            <motion.div
              className="best-mem-ring"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
            <motion.div
              className="best-mem-frame-wrap"
              initial={{ opacity: 0, scale: 0.55, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -1.2 }}
              transition={{ type: "spring", stiffness: 155, damping: 14, delay: 0.1 }}
            >
              <PhotoFrame
                src={s.photo.src}
                caption={s.photo.caption}
                date={s.photo.date}
                aspect="portrait"
                tilt={0}
                delay={0}
                className="best-mem-hero-photo"
              />
              <span className="best-mem-shimmer" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

/* 17. Light Blue & White — Jan 1st Finale: 17 Blow-Out Candles, Letter & Hidden Secret Video Note */
export function FinaleSlide({ data, onOpenSummary, onReplay, onDuckMusic }) {
  const s = data.finale;
  const [secretOpen, setSecretOpen] = useState(false);

  // Split trailing heart from signature so the ♡ next to "Arosha" is the secret unnoticeable trigger!
  const sigBase = s.signature.replace(/\s*♡\s*$/, "");

  return (
    <>
      <div className="spread spread-finale">
        <div className="spread-text finale-letter-col">
          <motion.div className="kicker" {...softRise(0.06)}>
            <HeartSvg size={11} />
            <span>{s.kicker}</span>
          </motion.div>
          <motion.h2 className="display-title" {...softRise(0.14)}>
            {s.title}
          </motion.h2>
          <motion.p className="handwritten-lead" {...softRise(0.22)}>
            {s.handwritten}
          </motion.p>

          <BirthdayCandles />

          <motion.p className="body-note finale-letter-body" {...softRise(0.34)}>
            {s.letter}
          </motion.p>
          <motion.div className="handwritten-sig" {...softRise(0.42)}>
            <span>{sigBase} </span>
            <span
              className="secret-sig-heart"
              onClick={(e) => {
                e.stopPropagation();
                setSecretOpen(true);
              }}
            >
              ♡
            </span>
          </motion.div>

          <motion.div className="finale-btn-row" {...softRise(0.48)}>
            <button
              type="button"
              className="solid-cta"
              onClick={(e) => {
                e.stopPropagation();
                onOpenSummary();
              }}
            >
              <HeartSvg size={14} />
              <span>keepsake card</span>
            </button>
            <button
              type="button"
              className="outline-cta"
              onClick={(e) => {
                e.stopPropagation();
                onReplay();
              }}
            >
              <RotateCcw size={14} />
              <span>read again</span>
            </button>
          </motion.div>
        </div>

        <div className="spread-visual visual-quad">
          {s.photos.map((p, i) => (
            <PhotoFrame
              key={i}
              src={p.src}
              caption={p.caption}
              aspect="square"
              tilt={i % 2 === 0 ? -2.4 : 2.4}
              delay={0.2 + i * 0.09}
            />
          ))}
        </div>
      </div>

      <SecretNoteModal
        isOpen={secretOpen}
        onClose={() => setSecretOpen(false)}
        onDuckMusic={onDuckMusic}
      />
    </>
  );
}
