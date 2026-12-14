import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Flame, Heart, Image, Mail, Sparkles } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";

const PRINCE_WHISPERS = [
  "hi my princess! i'm your little baby prince guide — click anywhere to leave hearts ♡",
  "look at tiny Sashee!! click any baby photo (or the ones floating past!) to zoom in ♡",
  "our All-Star Dance Champion!! you literally owned that stage ♡",
  "364 days of pure resilience — don't forget to open Arosha's HP day letter ♡",
  "the whole hall goes quiet whenever you hold a mic ♡",
  "who counts hours when the world stops around you? ♡",
  "hover the list to pause, or scroll down forever — every single reason is unique!",
  "psst… open the 3D Poetry Book! Arosha hid a secret Easter egg inside EVERY poem ♡",
  "31 poems, hundreds of lines — all written just for you ♡",
  "watch the scales break right past 100% — because no chart can hold you!",
  "click any Polaroid to enlarge it under falling roses ♡",
  "tap any track on the vinyl jukebox to jump straight to its best part ♪",
  "under the endless sky, the two brightest stars are right beside me ♡",
  "break the wax seals on the 'Open When…' envelopes whenever you need me ♡",
  "flip the cheeky cards & claim your Sweet 17 love vouchers — just between us ♡",
  "THIS ONE!! THE BEST MEMORY SO FAR IN OUR LIVES — click to see it up close ♡",
  "make a Jan 1st wish and hit the wind button to blow out all 17 candles! 🌬️🕯️"
];

export function TourTeaserOverlay({ onBegin }) {
  return (
    <motion.div
      className="teaser-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="teaser-card">
        <div className="teaser-prince-row">
          <div className="prince-avatar-lg">
            <img src="./assets/baby-prince.jpg" alt="Baby Prince Guide" />
          </div>
          <div className="teaser-intro-text">
            <div className="kicker" style={{ marginBottom: 6 }}>
              <Sparkles size={11} />
              <span>your little guide before we begin</span>
            </div>
            <h2 className="teaser-title">Welcome to Your 17 Universes, Sashee ♡</h2>
            <p className="teaser-handwritten">
              “i&apos;m your little baby prince — here&apos;s everything you can play with inside!”
            </p>
          </div>
        </div>

        <div className="teaser-grid">
          <div className="teaser-item">
            <Image size={17} />
            <div>
              <strong>Click Any Photo</strong>
              <span>Tap any Polaroid — or catch photos floating in the background — to enlarge with falling roses.</span>
            </div>
          </div>
          <div className="teaser-item">
            <BookOpen size={17} />
            <div>
              <strong>3D Poetry Book + 31 Secret Eggs</strong>
              <span>Turn all 31 poems like a real book — and hunt for a hidden clickable secret in every single poem!</span>
            </div>
          </div>
          <div className="teaser-item">
            <Mail size={17} />
            <div>
              <strong>Envelopes, Vouchers &amp; Flip Cards</strong>
              <span>Break wax seals on “Open When…” letters, flip inside-joke cards &amp; claim Sweet 17 vouchers.</span>
            </div>
          </div>
          <div className="teaser-item">
            <Flame size={17} />
            <div>
              <strong>Blow Out 17 Candles on Jan 1st</strong>
              <span>Make your Sweet 17 wish at the end by clicking or blowing into your laptop mic!</span>
            </div>
          </div>
        </div>

        <div className="teaser-footer">
          <span className="teaser-tip">
            <Heart size={13} /> tip: click anywhere on any screen to leave floating hearts
          </span>
          <button
            type="button"
            className="solid-cta teaser-begin-btn"
            onClick={(e) => {
              e.stopPropagation();
              onBegin();
            }}
          >
            <span>begin the tour</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function BabyPrinceGuide({ universeIndex, onEasterEgg }) {
  const [open, setOpen] = useState(true);
  const [taps, setTaps] = useState(0);
  const whisper = PRINCE_WHISPERS[universeIndex] || PRINCE_WHISPERS[0];

  // Show whisper on each new universe, then tuck away gently after 6.5s so view stays unobstructed
  useEffect(() => {
    setOpen(true);
    const t = setTimeout(() => setOpen(false), 6500);
    return () => clearTimeout(t);
  }, [universeIndex]);

  return (
    <div
      className="prince-guide-dock"
      onClick={(e) => e.stopPropagation()}
    >
      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            key={universeIndex}
            className="prince-bubble"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.35 }}
          >
            <div className="prince-bubble-head">
              <span>baby prince</span>
              <HeartSvg size={10} />
            </div>
            <p className="prince-bubble-text">{whisper}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="prince-avatar-btn is-clickable"
        onClick={() => {
          setOpen((v) => !v);
          setTaps((n) => {
            const next = n + 1;
            if (next === 3) {
              onEasterEgg?.("baby-prince-tickle", "hey! that tickles, my princess! your little baby prince loves you ♡");
              return 0;
            }
            return next;
          });
        }}
        title={open ? "Hide Baby Prince note" : "Hear from Baby Prince ♡"}
        aria-label="Toggle Baby Prince guide message"
      >
        <img src="./assets/baby-prince.jpg" alt="Baby Prince" />
        <span className="prince-crown-dot" aria-hidden="true">♡</span>
      </button>
    </div>
  );
}
