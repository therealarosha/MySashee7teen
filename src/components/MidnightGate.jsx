import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";

// Unlocks automatically at 12:00 AM on January 1st, 2027 (local time)
export const MIDNIGHT_TARGET = new Date(2027, 0, 1, 0, 0, 0);

export function isBeforeMidnightUnlock() {
  return Date.now() < MIDNIGHT_TARGET.getTime();
}

export function MidnightGate({ onUnlock }) {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const tick = () => {
      const diff = MIDNIGHT_TARGET.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
        if (!celebrating) {
          setCelebrating(true);
          // Midnight fireworks + hearts celebration!
          confetti({
            particleCount: 110,
            spread: 95,
            origin: { y: 0.55 },
            colors: ["#ffffff", "#ffd166", "#ff8fab", "#a8dadc"]
          });
          setTimeout(() => {
            confetti({
              particleCount: 80,
              spread: 110,
              origin: { y: 0.45 },
              colors: ["#ffffff", "#ffd166", "#ff8fab"]
            });
          }, 450);
          setTimeout(() => onUnlock(), 2200);
        }
        return;
      }

      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [celebrating, onUnlock]);

  return (
    <motion.div
      className="midnight-gate-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="midnight-card">
        <div className="midnight-kicker">
          <Sparkles size={12} />
          <span>january 1st · 12:00 am</span>
          <Sparkles size={12} />
        </div>

        <h1 className="midnight-title">
          {celebrating
            ? "Happy 17th Birthday, Sashee ♡"
            : "Waiting for Midnight"}
        </h1>

        <p className="midnight-handwritten">
          {celebrating
            ? "welcome to your sweet 17th & a brand new year, my babygirl ♡"
            : "while the whole world counts down to a new year, my whole world counts down to you ♡"}
        </p>

        {!celebrating && (
          <div className="midnight-clock" aria-label="Countdown to January 1st">
            <div className="clock-unit">
              <span className="clock-num">{String(timeLeft.d).padStart(2, "0")}</span>
              <span className="clock-lbl">days</span>
            </div>
            <span className="clock-sep">:</span>
            <div className="clock-unit">
              <span className="clock-num">{String(timeLeft.h).padStart(2, "0")}</span>
              <span className="clock-lbl">hours</span>
            </div>
            <span className="clock-sep">:</span>
            <div className="clock-unit">
              <span className="clock-num">{String(timeLeft.m).padStart(2, "0")}</span>
              <span className="clock-lbl">mins</span>
            </div>
            <span className="clock-sep">:</span>
            <div className="clock-unit">
              <span className="clock-num">{String(timeLeft.s).padStart(2, "0")}</span>
              <span className="clock-lbl">secs</span>
            </div>
          </div>
        )}

        <div className="midnight-seal">
          <HeartSvg size={14} />
          <span>sealed until your birthday begins</span>
          <HeartSvg size={14} />
        </div>
      </div>
    </motion.div>
  );
}
