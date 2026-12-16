import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Clock,
  HelpCircle,
  Lock,
  Mic,
  Puzzle,
  Sparkles,
  Star,
  Volume2,
  X
} from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { SecretGuideTab } from "./SecretGuideTab.jsx";
import { RubberOverscroll } from "./RubberOverscroll.jsx";
import { OurWorldGlobeTab } from "./OurWorldGlobeTab.jsx";
import { MorphActionButton } from "./MotionPrimitives.jsx";

export const WISH_JAR_STORAGE_KEY = "sashee_17_wish_jar_v2";
const GUIDE_UNLOCK_STORAGE_KEY = "sashee_17_guide_unlocked_v2";

function loadGuideUnlocked() {
  try {
    return localStorage.getItem(GUIDE_UNLOCK_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function loadSavedWishes() {
  try {
    const raw = localStorage.getItem(WISH_JAR_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/* -----------------------------------------------------------
   1. Live "Our Time Together" Counter
----------------------------------------------------------- */
const TOGETHER_SINCE = new Date(2025, 2, 9, 0, 0, 0); // Editable in code anytime

function TimeTogetherTab() {
  const [elapsed, setElapsed] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, Date.now() - TOGETHER_SINCE.getTime());
      setElapsed({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / (1000 * 60)) % 60),
        s: Math.floor((diff / 1000) % 60)
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="treasure-pane center-pane">
      <div className="kicker">
        <Clock size={12} />
        <span>every single second with you</span>
      </div>
      <h3 className="treasure-heading">Our Time Together</h3>
      <p className="treasure-sub">
        “counting every second — yet somehow it still feels like we just started ♡”
      </p>
      <div className="midnight-clock compact-clock">
        <div className="clock-unit">
          <span className="clock-num">{elapsed.d}</span>
          <span className="clock-lbl">days</span>
        </div>
        <span className="clock-sep">:</span>
        <div className="clock-unit">
          <span className="clock-num">{String(elapsed.h).padStart(2, "0")}</span>
          <span className="clock-lbl">hours</span>
        </div>
        <span className="clock-sep">:</span>
        <div className="clock-unit">
          <span className="clock-num">{String(elapsed.m).padStart(2, "0")}</span>
          <span className="clock-lbl">mins</span>
        </div>
        <span className="clock-sep">:</span>
        <div className="clock-unit">
          <span className="clock-num">{String(elapsed.s).padStart(2, "0")}</span>
          <span className="clock-lbl">secs</span>
        </div>
      </div>
      <p className="treasure-footnote">
        …and lifetimes beyond time still ahead of us ♡
      </p>
    </div>
  );
}

/* -----------------------------------------------------------
   2. Night Sky on January 1st, 2010 (Birth Star Map)
----------------------------------------------------------- */
const SKY_STARS = [
  // Orion belt & shoulders
  { x: 162, y: 122, r: 2.6, name: "Betelgeuse" },
  { x: 202, y: 128, r: 2.0 },
  { x: 176, y: 164, r: 2.1 },
  { x: 186, y: 168, r: 2.1 },
  { x: 196, y: 172, r: 2.1 },
  { x: 168, y: 206, r: 2.0 },
  { x: 208, y: 212, r: 2.8, name: "Rigel" },
  // Sirius (brightest star on Jan 1 evening sky!)
  { x: 248, y: 224, r: 3.4, name: "Sirius" },
  // Taurus / Aldebaran & Pleiades
  { x: 118, y: 112, r: 2.5, name: "Aldebaran" },
  { x: 90, y: 92, r: 1.8, name: "Pleiades" },
  // Gemini (Castor & Pollux)
  { x: 222, y: 84, r: 2.4, name: "Pollux" },
  { x: 208, y: 72, r: 2.1, name: "Castor" },
  // Ambient background stars
  ...Array.from({ length: 42 }, (_, i) => ({
    x: 42 + ((i * 59 + 17) % 276),
    y: 42 + ((i * 43 + 23) % 276),
    r: 0.9 + (i % 3) * 0.45
  }))
];

const SKY_LINES = [
  [0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6],
  [4, 7], [0, 8], [8, 9], [1, 10], [10, 11]
];

function BirthdaySkyTab() {
  return (
    <div className="treasure-pane sky-pane">
      <div className="sky-map-wrap">
        <svg viewBox="0 0 360 360" className="sky-svg" aria-label="Night sky on January 1st, 2010">
          <circle cx="180" cy="180" r="168" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
          <circle cx="180" cy="180" r="158" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.35" />
          {/* Constellation lines */}
          {SKY_LINES.map(([a, b], idx) => (
            <line
              key={idx}
              x1={SKY_STARS[a].x}
              y1={SKY_STARS[a].y}
              x2={SKY_STARS[b].x}
              y2={SKY_STARS[b].y}
              stroke="currentColor"
              strokeWidth="0.75"
              opacity="0.35"
            />
          ))}
          {/* Stars */}
          {SKY_STARS.map((st, idx) => (
            <g key={idx}>
              <circle cx={st.x} cy={st.y} r={st.r} fill="currentColor" opacity={st.name ? 0.95 : 0.6} />
              {st.name && (
                <text
                  x={st.x + 6}
                  y={st.y + 3}
                  fill="currentColor"
                  fontSize="8.5"
                  opacity="0.75"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {st.name}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className="sky-info">
        <div className="kicker">
          <Star size={12} />
          <span>january 1st, 2010 · colombo, sri lanka</span>
        </div>
        <h3 className="treasure-heading">The Sky The Night My Universe Began</h3>
        <p className="treasure-sub">
          “Sirius, Orion, and the winter stars aligned on January 1st, 2010 — the exact night my favorite star was born ♡”
        </p>
        <div className="sky-coords">6.9271° N · 79.8612° E · 01.01.2010</div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   3. Interactive Constellation of Us (Click Stars -> Heart!)
----------------------------------------------------------- */
const HEART_STARS = [
  { x: 180, y: 112, memory: "The first time your smile caught my eye ♡" },
  { x: 142, y: 74, memory: "Late-night calls where the whole world stops" },
  { x: 96, y: 90, memory: "Watching you own the stage as All-Star Dance Champion" },
  { x: 86, y: 142, memory: "364 days of watching the most resilient Head Prefect" },
  { x: 120, y: 196, memory: "Listening to your voice hold an entire hall still" },
  { x: 180, y: 244, memory: "31 poems poured straight from my heart" },
  { x: 240, y: 196, memory: "A million arguments — a million times growing stronger" },
  { x: 274, y: 142, memory: "Singing Naadagam Geeya & thinking of you" },
  { x: 264, y: 90, memory: "IMG_5779 — the best memory so far in our lives" },
  { x: 218, y: 74, memory: "From universe to universe, always my Sashee ♡" }
];

function ConstellationTab() {
  const [lit, setLit] = useState([]);
  const [activeMem, setActiveMem] = useState("Click the stars to connect our heart constellation ♡");

  const toggleStar = (idx) => {
    setActiveMem(HEART_STARS[idx].memory);
    setLit((prev) => {
      if (prev.includes(idx)) return prev;
      const next = [...prev, idx];
      if (next.length === HEART_STARS.length) {
        confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 } });
      }
      return next;
    });
  };

  return (
    <div className="treasure-pane sky-pane">
      <div className="constellation-wrap">
        <svg viewBox="0 0 360 300" className="constellation-svg">
          {/* Connect consecutive lit stars in heart order */}
          {HEART_STARS.map((st, idx) => {
            const nextIdx = (idx + 1) % HEART_STARS.length;
            const bothLit = lit.includes(idx) && lit.includes(nextIdx);
            if (!bothLit) return null;
            return (
              <motion.line
                key={`line-${idx}`}
                x1={st.x}
                y1={st.y}
                x2={HEART_STARS[nextIdx].x}
                y2={HEART_STARS[nextIdx].y}
                stroke="currentColor"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {HEART_STARS.map((st, idx) => {
            const isLit = lit.includes(idx);
            return (
              <g
                key={idx}
                className="is-clickable"
                onClick={() => toggleStar(idx)}
              >
                <circle cx={st.x} cy={st.y} r="15" fill="transparent" />
                <circle
                  cx={st.x}
                  cy={st.y}
                  r={isLit ? 6.5 : 4.5}
                  fill={isLit ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.6"
                  opacity={isLit ? 1 : 0.6}
                />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="sky-info">
        <div className="kicker">
          <Sparkles size={12} />
          <span>stars lit: {lit.length} / {HEART_STARS.length}</span>
        </div>
        <h3 className="treasure-heading">Constellation of Us</h3>
        <p className="treasure-sub">“{activeMem}”</p>
        {lit.length === HEART_STARS.length && (
          <div className="constellation-done">
            You connected our whole heart ♡
          </div>
        )}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   4. "How Well Do You Know Us?" 10-Question Quiz
----------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  { q: "Who falls asleep like a baby on call first?", options: ["Sashee", "Arosha (100%)", "Neither of us"], correct: 1 },
  { q: "How many poems did Arosha write for you?", options: ["12 poems", "21 poems", "31 complete poems ♡"], correct: 2 },
  { q: "Which song is your #1 favorite in our soundtrack?", options: ["Naadagam Geeya", "Pandama", "Kuweni"], correct: 0 },
  { q: "How many days did you shine as Head Prefect?", options: ["300 days", "364 days of pure resilience", "180 days"], correct: 1 },
  { q: "What did the first 4 letters of Poem #12 spell?", options: ["STAR", "L-O-V-E ♡", "DAWN"], correct: 1 },
  { q: "How many times have we argued?", options: ["Never", "A million times (and grew a million times!)", "Twice"], correct: 1 },
  { q: "Which competition kicked off your amazing year?", options: ["Russian Christmas All-Star Dance", "Chess Nationals", "Debate Finals"], correct: 0 },
  { q: "What kind of aesthetic is unmistakably Sashee?", options: ["Neon rainbow", "Minimal elegant two-tone ♡", "Glitter explosion"], correct: 1 },
  { q: "What flower did Arosha compare your kindness to?", options: ["Scabiosa", "Cactus", "Dandelion"], correct: 0 },
  { q: "From universe to universe, who is Arosha's universe?", options: ["Always his Sashee ♡", "Mars", "The Moon"], correct: 0 }
];

function UsQuizTab() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);

  const cur = QUIZ_QUESTIONS[idx];

  const handlePick = (optIdx) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const isRight = optIdx === cur.correct;
    if (isRight) setScore((s) => s + 1);

    setTimeout(() => {
      if (idx < QUIZ_QUESTIONS.length - 1) {
        setIdx((i) => i + 1);
        setPicked(null);
      } else {
        setFinished(true);
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      }
    }, 650);
  };

  if (finished) {
    return (
      <div className="treasure-pane center-pane">
        <div className="kicker">
          <HeartSvg size={11} />
          <span>quiz complete</span>
        </div>
        <h3 className="treasure-heading">
          {score} / {QUIZ_QUESTIONS.length} — Certified Arosha Expert ♡
        </h3>
        <p className="treasure-sub">
          “honestly even if you got 0 you'd still be 100% my favorite person ♡”
        </p>
        <button
          type="button"
          className="outline-cta"
          onClick={() => {
            setIdx(0);
            setScore(0);
            setPicked(null);
            setFinished(false);
          }}
        >
          play again ♡
        </button>
      </div>
    );
  }

  return (
    <div className="treasure-pane center-pane">
      <div className="kicker">
        <HelpCircle size={12} />
        <span>question {idx + 1} of {QUIZ_QUESTIONS.length}</span>
      </div>
      <h3 className="treasure-heading quiz-q">{cur.q}</h3>
      <div className="quiz-options">
        {cur.options.map((opt, i) => {
          let cls = "quiz-opt-btn is-clickable";
          if (picked !== null) {
            if (i === cur.correct) cls += " is-right";
            else if (i === picked) cls += " is-wrong";
          }
          return (
            <button key={i} type="button" className={cls} onClick={() => handlePick(i)}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   5. Memory Scratch Cards (Rub away with Heart Cursor!)
----------------------------------------------------------- */
const SCRATCH_PHOTOS = [
  { src: "./photos/me-n-her/me-n-her-01.jpg", caption: "secret memory #01 ♡" },
  { src: "./photos/just-her/just-her-16.jpg", caption: "my favorite smile ♡" },
  { src: "./photos/russia/russia-01.jpg", caption: "all-star champion ♡" },
  { src: "./photos/prefect/prefect-01.jpg", caption: "our head prefect ♡" }
];

function ScratchCardItem({ photo, forceReveal }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (forceReveal) {
      setRevealed(true);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const ink = getComputedStyle(canvas).getPropertyValue("--ink").trim() || "#15233E";
    const bg = getComputedStyle(canvas).getPropertyValue("--bg").trim() || "#FFFFFF";
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.font = "italic 16px 'Cormorant Garamond', Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("rub to reveal ♡", canvas.width / 2, canvas.height / 2 + 5);
  }, [forceReveal]);

  const scratchAt = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="scratch-card">
      <div className="scratch-window">
        <img src={photo.src} alt={photo.caption} />
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={220}
            height={165}
            className="scratch-canvas is-clickable"
            onMouseDown={(e) => {
              drawingRef.current = true;
              scratchAt(e);
            }}
            onMouseMove={(e) => {
              if (drawingRef.current) scratchAt(e);
            }}
            onMouseUp={() => (drawingRef.current = false)}
            onMouseLeave={() => (drawingRef.current = false)}
            onTouchStart={scratchAt}
            onTouchMove={scratchAt}
          />
        )}
      </div>
      <div className="scratch-caption">{photo.caption}</div>
    </div>
  );
}

function ScratchCardsTab() {
  const [revealAll, setRevealAll] = useState(false);
  return (
    <div className="treasure-pane">
      <div className="treasure-top-row">
        <div>
          <h3 className="treasure-heading-sm">Memory Scratch Cards</h3>
          <p className="treasure-mini-sub">Hold &amp; rub with your heart cursor to uncover hidden photos ♡</p>
        </div>
        <button
          type="button"
          className="candle-mini-btn is-clickable"
          onClick={() => setRevealAll(true)}
        >
          reveal all ♡
        </button>
      </div>
      <div className="scratch-grid">
        {SCRATCH_PHOTOS.map((p, i) => (
          <ScratchCardItem key={i} photo={p} forceReveal={revealAll} />
        ))}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   6. 9-Piece Best Memory Jigsaw Puzzle (IMG_5779) -> Unlocks Secret Guide!
----------------------------------------------------------- */
function makeShuffledTiles() {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, i) => v === i)) [arr[0], arr[1]] = [arr[1], arr[0]];
  return arr;
}

function JigsawTab({ guideUnlocked, onSolved, onOpenGuide }) {
  const [tiles, setTiles] = useState(() =>
    guideUnlocked ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : makeShuffledTiles()
  );
  const [selected, setSelected] = useState(null);

  const solved = useMemo(() => tiles.every((v, i) => v === i), [tiles]);
  const correctCount = useMemo(
    () => tiles.reduce((acc, v, i) => acc + (v === i ? 1 : 0), 0),
    [tiles]
  );

  useEffect(() => {
    if (solved && !guideUnlocked) {
      confetti({ particleCount: 95, spread: 90, origin: { y: 0.55 } });
      onSolved?.();
    }
  }, [solved, guideUnlocked, onSolved]);

  const handleClick = (pos) => {
    if (solved) return;
    if (selected === null) {
      setSelected(pos);
    } else if (selected === pos) {
      setSelected(null);
    } else {
      setTiles((prev) => {
        const next = [...prev];
        [next[selected], next[pos]] = [next[pos], next[selected]];
        return next;
      });
      setSelected(null);
    }
  };

  return (
    <div className="treasure-pane sky-pane">
      <div className="jigsaw-board">
        {tiles.map((pieceId, pos) => {
          const r = Math.floor(pieceId / 3);
          const c = pieceId % 3;
          const inPlace = pieceId === pos;
          return (
            <button
              key={pos}
              type="button"
              className={`jigsaw-tile is-clickable ${selected === pos ? "is-selected" : ""} ${solved ? "is-solved" : ""} ${inPlace && !solved ? "is-correct" : ""}`}
              style={{
                backgroundImage: "url(./photos/me-n-her/best-memory-5779.jpg)",
                backgroundPosition: `${c * 50}% ${r * 50}%`
              }}
              onClick={() => handleClick(pos)}
              aria-label={`Puzzle tile ${pos + 1}`}
            />
          );
        })}
      </div>
      <div className="sky-info">
        <div className="kicker">
          <Puzzle size={12} />
          <span>
            {solved
              ? "puzzle complete · secret guide unlocked ♡"
              : `9-piece keepsake puzzle · ${correctCount}/9 in place`}
          </span>
        </div>
        <h3 className="treasure-heading">
          {solved ? "THE BEST MEMORY SO FAR ♡" : "Piece Together Our Best Memory"}
        </h3>
        <p className="treasure-sub">
          {solved
            ? "“You put it back together — and broke the seal on Arosha's Complete Secret Guide! Every hidden Easter egg & how love was poured into this site is now unlocked for you ♡”"
            : "Click any two tiles to swap them until IMG_5779 snaps into place — solving this puzzle unlocks Arosha's Complete Secret Guide to every hidden Easter egg ♡"}
        </p>
        <div className="jigsaw-actions">
          {(solved || guideUnlocked) && (
            <motion.button
              type="button"
              className="solid-cta is-clickable pulse-cta"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              onClick={onOpenGuide}
            >
              <Sparkles size={14} />
              <span>open arosha&apos;s secret guide ♡</span>
            </motion.button>
          )}
          {solved && (
            <button
              type="button"
              className="outline-cta is-clickable"
              onClick={() => {
                setTiles(makeShuffledTiles());
                setSelected(null);
              }}
            >
              shuffle again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   7. "Open on Your 18th" Time Capsule (Locked until Jan 1, 2028)
----------------------------------------------------------- */
const EIGHTEENTH_UNLOCK = new Date(2028, 0, 1, 0, 0, 0);

function TimeCapsuleTab({ adminUnlocked }) {
  const [daysLeft, setDaysLeft] = useState(0);
  const canOpen = adminUnlocked || Date.now() >= EIGHTEENTH_UNLOCK.getTime();

  useEffect(() => {
    const diff = Math.max(0, EIGHTEENTH_UNLOCK.getTime() - Date.now());
    setDaysLeft(Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }, []);

  return (
    <div className="treasure-pane center-pane">
      <div className="capsule-seal-icon">
        {canOpen ? <HeartSvg size={26} /> : <Lock size={24} />}
      </div>
      <div className="kicker">
        <span>time capsule · opens january 1st, 2028</span>
      </div>
      <h3 className="treasure-heading">
        {canOpen ? "Happy 18th Birthday, My Sashee ♡" : "Sealed Until Your 18th"}
      </h3>
      {canOpen ? (
        <p className="capsule-letter">
          My dearest 18-year-old Sashee — if you&apos;re reading this, a whole extra year has passed since Sweet 17, and I hope you&apos;re smiling even bigger today than you were on Jan 1st, 2027. No matter how many years turn, you are still my favorite universe, my babygirl, and the person I&apos;m proudest of in this entire world. Happy 18th ♡ — Arosha
        </p>
      ) : (
        <>
          <p className="treasure-sub">
            “Come back to mysashee.is-cool.dev on January 1st, 2028 — there is a sealed letter waiting right here for 18-year-old you ♡”
          </p>
          <div className="capsule-countdown-pill">
            unlocks in {daysLeft} days · 01.01.2028
          </div>
        </>
      )}
    </div>
  );
}

/* -----------------------------------------------------------
   8. Sweet 17 Wish Jar (Folds into a Star & Saves to Vault!)
----------------------------------------------------------- */
function WishJarTab({ webhookUrl }) {
  const [wishInput, setWishInput] = useState("");
  const [wishes, setWishes] = useState(() => loadSavedWishes());
  const [dropping, setDropping] = useState(false);
  const [wishStatus, setWishStatus] = useState("idle");

  const handleDropWish = async (e) => {
    e.preventDefault();
    const text = wishInput.trim();
    if (!text || wishStatus === "loading") return;
    setWishStatus("loading");
    const entry = { id: Date.now(), text, at: new Date().toLocaleString() };
    const next = [entry, ...wishes];
    setWishes(next);
    setWishInput("");
    setDropping(true);
    setTimeout(() => setDropping(false), 1100);

    try {
      localStorage.setItem(WISH_JAR_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }

    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "⭐ Sashee dropped a Sweet 17 Wish in the Jar!",
            wish: text,
            at: entry.at
          })
        });
      } catch {
        // Silently continue
      }
    }

    // Doherty Threshold (< 400ms perceived confirmation)
    setTimeout(() => {
      setWishStatus("done");
      setTimeout(() => setWishStatus("idle"), 1300);
    }, 360);
  };

  return (
    <div className="treasure-pane sky-pane">
      <div className="wish-jar-visual">
        <div className="glass-jar">
          <div className="jar-lid" />
          <div className="jar-body">
            {dropping && (
              <motion.span
                className="falling-wish-star"
                initial={{ y: -90, scale: 1.5, rotate: 0, opacity: 1 }}
                animate={{ y: 80, scale: 0.9, rotate: 220, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                ★
              </motion.span>
            )}
            <div className="jar-stars-pile">
              {wishes.map((w, i) => (
                <span key={w.id} className="jar-star-dot" title={w.text} style={{ animationDelay: `${i * 0.2}s` }}>
                  ★
                </span>
              ))}
              {wishes.length === 0 && <span className="jar-empty-hint">drop your first wish ♡</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="sky-info">
        <div className="kicker">
          <Star size={12} />
          <span>sweet 17 wish jar · {wishes.length} stars saved</span>
        </div>
        <h3 className="treasure-heading">Make a Wish &amp; Fold a Star</h3>
        <form className="wish-form" onSubmit={handleDropWish}>
          <input
            type="text"
            className="lock-input wish-input"
            placeholder="type your sweet 17 wish here…"
            value={wishInput}
            onChange={(e) => setWishInput(e.target.value)}
          />
          <div style={{ marginTop: 10 }}>
            <MorphActionButton
              type="submit"
              status={wishStatus}
              disabled={!wishInput.trim()}
              idleLabel="fold into a star ★"
              loadingLabel="folding star…"
              doneLabel="wish saved ★"
              className="solid-cta"
            />
          </div>
        </form>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   9. Voice-Note Gallery (Good Morning, Goodnight, Proud, Miss Me)
----------------------------------------------------------- */
const VOICE_NOTES = [
  { id: "vn-morning", title: "Good Morning, Babygirl ♡", src: "./audio/vn-morning.mp3", fallback: "Start your day knowing you are deeply loved ♡" },
  { id: "vn-goodnight", title: "Goodnight, My Angel ♡", src: "./audio/vn-goodnight.mp3", fallback: "Sleep peacefully — I'm right here in your corner ♡" },
  { id: "vn-proud", title: "I'm So Proud of You ♡", src: "./audio/vn-proud.mp3", fallback: "Never forget how strong, kind, and brilliant you are ♡" },
  { id: "vn-miss", title: "When You Miss Me ♡", src: "./audio/vn-miss.mp3", fallback: "Close your eyes — we're under the same sky ♡" }
];

function VoiceNotesTab({ onDuckMusic }) {
  const [playingId, setPlayingId] = useState(null);
  const [fallbackMsg, setFallbackMsg] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
      onDuckMusic?.(false);
    };
  }, [onDuckMusic]);

  const toggleNote = (note) => {
    if (playingId === note.id && audioRef.current) {
      audioRef.current.pause();
      setPlayingId(null);
      onDuckMusic?.(false);
      return;
    }
    if (audioRef.current) audioRef.current.pause();
    const el = new Audio(note.src);
    audioRef.current = el;
    setFallbackMsg("");
    onDuckMusic?.(true);

    el.onended = () => {
      setPlayingId(null);
      onDuckMusic?.(false);
    };
    el.onerror = () => {
      setPlayingId(null);
      onDuckMusic?.(false);
      setFallbackMsg(`${note.title} — “${note.fallback}”`);
    };
    el.play()
      .then(() => setPlayingId(note.id))
      .catch(() => {
        setPlayingId(null);
        onDuckMusic?.(false);
        setFallbackMsg(`${note.title} — “${note.fallback}”`);
      });
  };

  return (
    <div className="treasure-pane">
      <div className="kicker">
        <Mic size={12} />
        <span>replay anytime you want to hear me</span>
      </div>
      <h3 className="treasure-heading-sm">Voice-Note Keepsakes</h3>
      <div className="vn-grid">
        {VOICE_NOTES.map((n) => (
          <button
            key={n.id}
            type="button"
            className={`vn-card is-clickable ${playingId === n.id ? "is-playing" : ""}`}
            onClick={() => toggleNote(n)}
          >
            <Volume2 size={16} />
            <span>{n.title}</span>
            <small>{playingId === n.id ? "playing ♪" : "tap to listen"}</small>
          </button>
        ))}
      </div>
      {fallbackMsg && <p className="vn-fallback-whisper">{fallbackMsg}</p>}
    </div>
  );
}

/* -----------------------------------------------------------
   Main Uncluttered Treasures Studio Modal
----------------------------------------------------------- */
const TABS = [
  { id: "time", label: "Time Together" },
  { id: "world", label: "Our World" },
  { id: "sky", label: "Jan 1, 2010 Sky" },
  { id: "constellation", label: "Constellation" },
  { id: "quiz", label: "Us Quiz" },
  { id: "scratch", label: "Scratch Cards" },
  { id: "jigsaw", label: "Best Memory Puzzle" },
  { id: "guide", label: "Secret Guide" },
  { id: "capsule", label: "18th Capsule" },
  { id: "wishjar", label: "Wish Jar" },
  { id: "voicenotes", label: "Voice Notes" }
];

export function TreasuresModal({
  isOpen,
  onClose,
  webhookUrl,
  adminUnlocked,
  onDuckMusic
}) {
  const [activeTab, setActiveTab] = useState("time");
  const [guideUnlocked, setGuideUnlocked] = useState(() => loadGuideUnlocked());

  // Strictly locked behind solving the Best Memory Puzzle (IMG_5779)!
  const isGuideUnlocked = Boolean(guideUnlocked);

  const handlePuzzleSolved = () => {
    setGuideUnlocked(true);
    try {
      localStorage.setItem(GUIDE_UNLOCK_STORAGE_KEY, "1");
    } catch {
      // Ignore storage error
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop treasures-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="treasures-shell"
            style={{ transformOrigin: "top center" }}
            initial={{ opacity: 0, y: -14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="treasures-header">
              <div className="treasures-title-row">
                <Sparkles size={14} />
                <span>sashee&apos;s secret treasures</span>
              </div>
              <button
                type="button"
                className="quiet-btn"
                onClick={onClose}
                aria-label="Close treasures"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="treasures-tabs" aria-label="Treasures sections">
              {TABS.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`treasure-tab-btn is-clickable ${isActive ? "active" : ""}`}
                    onClick={() => setActiveTab(t.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="treasureActiveTabPill"
                        className="treasure-tab-pill-bg"
                        transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      />
                    )}
                    <span className="treasure-tab-inner">
                      {t.id === "guide" && !isGuideUnlocked && <Lock size={10} />}
                      <span>{t.label}</span>
                      {t.id === "guide" && isGuideUnlocked && <span>♡</span>}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className={`treasures-body ${activeTab === "guide" && isGuideUnlocked ? "is-guide-fixed" : ""}`}>
              <RubberOverscroll className="treasures-body-inner" maxPull={26}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    className={`treasure-tab-stage ${activeTab === "guide" && isGuideUnlocked ? "is-guide-stage" : ""}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {activeTab === "time" && <TimeTogetherTab />}
                    {activeTab === "world" && <OurWorldGlobeTab webhookUrl={webhookUrl} />}
                    {activeTab === "sky" && <BirthdaySkyTab />}
                    {activeTab === "constellation" && <ConstellationTab />}
                    {activeTab === "quiz" && <UsQuizTab />}
                    {activeTab === "scratch" && <ScratchCardsTab />}
                    {activeTab === "jigsaw" && (
                      <JigsawTab
                        guideUnlocked={isGuideUnlocked}
                        onSolved={handlePuzzleSolved}
                        onOpenGuide={() => setActiveTab("guide")}
                      />
                    )}
                    {activeTab === "guide" && (
                      <SecretGuideTab
                        isUnlocked={isGuideUnlocked}
                        onJumpToPuzzle={() => setActiveTab("jigsaw")}
                      />
                    )}
                    {activeTab === "capsule" && <TimeCapsuleTab adminUnlocked={adminUnlocked} />}
                    {activeTab === "wishjar" && <WishJarTab webhookUrl={webhookUrl} />}
                    {activeTab === "voicenotes" && <VoiceNotesTab onDuckMusic={onDuckMusic} />}
                  </motion.div>
                </AnimatePresence>
              </RubberOverscroll>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
