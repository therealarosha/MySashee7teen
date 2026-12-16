import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Compass,
  Heart,
  Lock,
  Puzzle,
  Sparkles,
  Unlock
} from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { RubberOverscroll } from "./RubberOverscroll.jsx";
import { MaskReveal } from "./MotionPrimitives.jsx";

const GUIDE_CHAPTERS = [
  { id: "love", label: "How Love Was Poured", icon: Heart },
  { id: "secrets", label: "Hidden Easter Eggs", icon: Sparkles },
  { id: "universes", label: "17 Universes Guide", icon: Compass },
  { id: "treasures", label: "Treasures & Puzzle", icon: BookOpen }
];

const LOCKED_TEASERS = [
  "31 Poem Secrets",
  "6 Typed Magic Words",
  "Hidden Video Clue",
  "How Love Was Poured"
];

const CRAFT_STATS = [
  { num: "17", label: "Handcrafted Universes", note: "One for every year of your life" },
  { num: "9", label: "Minimal 2-Tone Palettes", note: "Every single color combo you adore" },
  { num: "31", label: "Complete Love Poems", note: "Each hiding its own animated secret" },
  { num: "86", label: "Curated Real Photos", note: "Every chapter from Baby Sashee to us" },
  { num: "5 + 4", label: "Songs & Voice Notes", note: "Naadagam Geeya + 4 personal recordings" },
  { num: "1M+", label: "Reasons I Love You", note: "An infinite stream of unique reasons" }
];

const SECRET_WORDS = [
  { word: "iloveyou", desc: "A shower of fireworks & Arosha's vow until the sun rises from the west ♡" },
  { word: "angel", desc: "A glowing tribute to the Angel shining brighter than any star" },
  { word: "jan1 / sweet17", desc: "New Year's Day & Sweet 17th birthday celebration burst" },
  { word: "queen", desc: "A line straight from 'My View' — simply the person I love" },
  { word: "star", desc: "The Evening Star Easter egg — never missing when you're here" },
  { word: "babyprince", desc: "A secret whisper from your little Baby Prince guide" }
];

const CLICK_SECRETS = [
  {
    where: "Universe 01 · Cover",
    hint: "Tap the main title or the giant '17' watermark in the background for hidden birthday whispers."
  },
  {
    where: "Universe 02 · Baby Sashee",
    hint: "Open the hidden 'Letter from 2010 Baby Sashee to 17-Year-Old Sashee' right beside your baby photos."
  },
  {
    where: "Universe 04 · Head Prefect",
    hint: "Wrapped in Light Blue & White just for your legacy — open Arosha's full original HP Day letter."
  },
  {
    where: "Universe 08 · 3D Poetry Book",
    hint: "Every single one of the 31 poems hides a secret clickable word or line that explodes into 12 hearts — and watch Poem #12's glowing L-O-V-E acrostic!"
  },
  {
    where: "Bottom Motto Bar",
    hint: "Tap 'from universe to universe, my universe is always my Sashee' 3 times for a hidden surprise."
  },
  {
    where: "Universe 17 · The Ultimate Secret ♡",
    hint: "At the very end of Arosha's final letter, look closely at the tiny heart (♡) right next to 'Arosha' — click it to unlock a secret video note filmed just for you."
  },
  {
    where: "Even the 404 Page",
    hint: "Visit any random link like mysashee.is-cool.dev/lost — even getting lost here leaves you a love note."
  }
];

const UNIVERSE_TIPS = [
  {
    title: "Click Any Floating Photo",
    detail: "Every photo drifting across the top & bottom strips — and inside every slide — can be clicked to enlarge with falling roses."
  },
  {
    title: "Hyperspace Navigation",
    detail: "Use your Left/Right arrow keys, swipe, or click the arrows to jump across universes in Star Wars hyperspace. Press Spacebar anytime to pause/play."
  },
  {
    title: "Universe 10 · Off Every Chart",
    detail: "Watch every meter fill past 100%, explode hearts, and shoot straight past the edge of the screen to ∞."
  },
  {
    title: "Universe 14 · 17 'Open When…' Letters",
    detail: "Break the wax seals on all 17 envelopes whenever you need a hug, a laugh, or a reminder of how loved you are."
  },
  {
    title: "Universe 15 · Vouchers & Flip Cards",
    detail: "Redeem all 17 Sweet 17 Love Vouchers and flip all 17 'Who's More Likely To…' 3D cards."
  },
  {
    title: "Universe 16 · Best Memory Spin",
    detail: "IMG_5779 has its own dedicated universe — hit 'Replay' anytime to watch it spin 7 times and explode into 48 hearts."
  },
  {
    title: "Universe 17 · Candles & Keepsake Card",
    detail: "Blow out all 17 candles using your real microphone (with the live breath meter) or the virtual wind button, then download your Keepsake Card as a PNG."
  }
];

const TREASURE_MAP = [
  { name: "Time Together", what: "A live counter ticking every single second since our story began." },
  { name: "Our World (3D Globe)", what: "Spin our two-tone 3D globe from Sri Lanka to Russia & future dream places — and stamp any city you want Arosha to take you to someday ♡" },
  { name: "Jan 1, 2010 Sky", what: "The exact stars over Colombo the night my favorite star was born." },
  { name: "Constellation", what: "Click all 10 stars to connect our memories into a glowing heart." },
  { name: "Us Quiz", what: "10 playful questions about us, our songs, and our memories." },
  { name: "Scratch Cards", what: "Hold & rub across the 4 cards with your heart cursor to uncover hidden photos." },
  { name: "Best Memory Puzzle", what: "Click any two tiles to swap them until IMG_5779 snaps together — solving it unlocks this entire Secret Guide!" },
  { name: "18th Capsule", what: "A sealed letter waiting for you when you return on January 1st, 2028." },
  { name: "Wish Jar", what: "Type your Sweet 17 wishes and watch each one fold into a falling star." },
  { name: "Voice Notes", what: "4 personal voice notes from Arosha — Good Morning, Goodnight, Proud of You & When You Miss Me." }
];

const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 30 };

const listContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.045, delayChildren: 0.04 }
  }
};

const listItem = {
  hidden: { opacity: 0, y: 10, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: [0.23, 1, 0.32, 1] }
  }
};

export function SecretGuideTab({ isUnlocked, onJumpToPuzzle }) {
  const [chapter, setChapter] = useState("love");
  const [expandedRow, setExpandedRow] = useState(null);
  const scrollWrapRef = useRef(null);

  useEffect(() => {
    setExpandedRow(null);
    if (scrollWrapRef.current) {
      scrollWrapRef.current.scrollTop = 0;
    }
  }, [chapter]);

  if (!isUnlocked) {
    return (
      <div className="treasure-pane center-pane guide-locked-pane">
        <div className="guide-lock-orbit-wrap" aria-hidden="true">
          <motion.div
            className="guide-lock-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <span className="orbit-heart h1"><HeartSvg size={10} /></span>
            <span className="orbit-heart h2"><HeartSvg size={8} outline /></span>
            <span className="orbit-heart h3"><HeartSvg size={10} /></span>
          </motion.div>
          <motion.div
            className="guide-lock-seal"
            animate={{ scale: [1, 1.055, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Lock size={24} />
          </motion.div>
        </div>

        <div className="kicker">
          <Sparkles size={12} />
          <span>locked behind our best memory</span>
        </div>
        <h3 className="treasure-heading">Arosha&apos;s Complete Secret Guide</h3>
        <p className="treasure-sub guide-locked-copy">
          “There is so much love hidden inside this site — every secret word, all 31 poem Easter eggs, a hidden video note, and how every detail was poured into your Sweet 17th. Piece together our <strong>Best Memory Puzzle</strong> to break the seal and unlock the full guide ♡”
        </p>

        <div className="guide-locked-chips" aria-label="Locked contents preview">
          {LOCKED_TEASERS.map((label, i) => (
            <motion.span
              key={label}
              className="guide-locked-chip"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.78, y: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              <Lock size={10} />
              <span>{label}</span>
            </motion.span>
          ))}
        </div>

        <motion.button
          type="button"
          className="solid-cta is-clickable pulse-cta"
          style={{ marginTop: 18 }}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={SPRING_SNAPPY}
          onClick={onJumpToPuzzle}
        >
          <Puzzle size={15} />
          <span>solve best memory puzzle to unlock ♡</span>
        </motion.button>
      </div>
    );
  }

  return (
    <div className="treasure-pane guide-unlocked-pane">
      <MaskReveal className="guide-banner">
        <div className="guide-banner-badge">
          <Unlock size={12} />
          <span>seal broken · complete field guide unlocked</span>
        </div>
        <h3 className="treasure-heading-sm">
          Every Secret &amp; Every Bit of Love Poured Into MySashee7teen ♡
        </h3>
      </MaskReveal>

      <div className="guide-chapter-tabs" role="tablist" aria-label="Secret guide chapters">
        {GUIDE_CHAPTERS.map((ch) => {
          const Icon = ch.icon;
          const isActive = chapter === ch.id;
          return (
            <motion.button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`guide-ch-btn is-clickable ${isActive ? "active" : ""}`}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_SNAPPY}
              onClick={() => setChapter(ch.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="guideActiveTabPill"
                  className="guide-ch-pill-bg"
                  transition={{ type: "spring", stiffness: 440, damping: 34 }}
                />
              )}
              <span className="guide-ch-btn-inner">
                <Icon size={13} />
                <span>{ch.label}</span>
              </span>
            </motion.button>
          );
        })}
      </div>

      <div ref={scrollWrapRef} className="guide-scroll-viewport">
        <RubberOverscroll className="guide-scroll-inner" maxPull={26}>
          <AnimatePresence mode="wait">
            {chapter === "love" && (
          <motion.div
            key="love"
            className="guide-section"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="guide-story-note">
              <HeartSvg size={13} /> Every line, every animation, every song crossfade, and every quiet two-tone palette in this site was crafted from scratch by Arosha — not to look corporate or flashy, but to feel like a warm little universe made strictly for my babygirl&apos;s Sweet 17th on January 1st.
            </p>

            <motion.div
              className="guide-stats-grid"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {CRAFT_STATS.map((st) => (
                <motion.div
                  key={st.label}
                  className="guide-stat-card"
                  variants={listItem}
                  whileHover={{ y: -2, scale: 1.015 }}
                  transition={SPRING_SNAPPY}
                >
                  <span className="guide-stat-num">{st.num}</span>
                  <strong className="guide-stat-label">{st.label}</strong>
                  <span className="guide-stat-note">{st.note}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {chapter === "secrets" && (
          <motion.div
            key="secrets"
            className="guide-section"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="guide-subhead">
              1. Type these secret words anywhere on the page (outside text inputs):
            </div>
            <motion.div
              className="guide-words-grid"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {SECRET_WORDS.map((item) => (
                <motion.div
                  key={item.word}
                  className="guide-word-card"
                  variants={listItem}
                  whileHover={{ y: -2 }}
                  transition={SPRING_SNAPPY}
                >
                  <code className="guide-word-pill">{item.word}</code>
                  <span>{item.desc}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="guide-subhead" style={{ marginTop: 12 }}>
              2. Hidden clickable treasures across the site:
            </div>
            <motion.div
              className="guide-list focus-staged-grid"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {CLICK_SECRETS.map((item) => {
                const isExp = expandedRow === item.where;
                return (
                  <motion.div
                    key={item.where}
                    layout
                    className={`guide-list-row is-clickable ${isExp ? "is-expanded" : ""}`}
                    variants={listItem}
                    whileHover={{ x: 3 }}
                    transition={SPRING_SNAPPY}
                    onClick={() => setExpandedRow(isExp ? null : item.where)}
                  >
                    <motion.span layout="position" className="guide-row-tag">
                      {item.where} {isExp ? "♡" : "· tap to expand"}
                    </motion.span>
                    <motion.span layout="position" className="guide-row-text">
                      {item.hint}
                    </motion.span>
                    {isExp && (
                      <motion.span
                        className="guide-expanded-tip"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.18 }}
                      >
                        Keep exploring — every hidden secret you find lights up your secret counter toast ✨
                      </motion.span>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}

        {chapter === "universes" && (
          <motion.div
            key="universes"
            className="guide-section"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              className="guide-list"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {UNIVERSE_TIPS.map((tip) => (
                <motion.div
                  key={tip.title}
                  className="guide-list-row"
                  variants={listItem}
                  whileHover={{ x: 3 }}
                  transition={SPRING_SNAPPY}
                >
                  <span className="guide-row-tag">{tip.title}</span>
                  <span className="guide-row-text">{tip.detail}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {chapter === "treasures" && (
          <motion.div
            key="treasures"
            className="guide-section"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="guide-story-note">
              <Puzzle size={13} /> You unlocked this guide by piecing together <strong>IMG_5779</strong> in the Best Memory Puzzle! Here&apos;s everything else waiting for you right here inside <strong>Treasures</strong>:
            </p>
            <motion.div
              className="guide-list"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {TREASURE_MAP.map((t) => (
                <motion.div
                  key={t.name}
                  className="guide-list-row"
                  variants={listItem}
                  whileHover={{ x: 3 }}
                  transition={SPRING_SNAPPY}
                >
                  <span className="guide-row-tag">{t.name}</span>
                  <span className="guide-row-text">{t.what}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
          </AnimatePresence>
        </RubberOverscroll>
      </div>
    </div>
  );
}
