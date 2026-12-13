import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Flame, Mail, Mic, MicOff, Sparkles, Ticket, X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";

/* -----------------------------------------------------------
   1. "Open When..." Wax-Sealed Envelopes (Universe 14)
----------------------------------------------------------- */
const OPEN_WHEN_LETTERS = [
  {
    id: "miss",
    label: "Open when you miss me",
    body: "Close your eyes for three seconds, my babygirl. Remember we're looking at the same sky, breathing the same air, on the exact same straight line. Call me — even if it's 2am, my world stops the second I hear your voice. ♡"
  },
  {
    id: "hard-day",
    label: "Open when you had a hard day",
    body: "Hey, breathe. You survived 364 days as the most resilient Head Prefect our school has ever seen — there is nothing in this world too heavy for you, and you never have to carry it alone. Put your head down, let me listen to every single detail of your day. ♡"
  },
  {
    id: "cant-sleep",
    label: "Open when you can't sleep",
    body: "The clock might be mocking you right now, so let me be your dawn. Turn on Naadagam Geeya, read Poem #8 ('A dream night with you'), and remember how deeply loved and safe you are tonight. ♡"
  },
  {
    id: "doubt",
    label: "Open when you doubt yourself",
    body: "Remember the Lily of the Valley and the Scabiosa. You don't have to be picture perfect to be extraordinary — you are loved for who you are, admired for your strength, and respected by everyone who truly knows your heart. ♡"
  },
  {
    id: "smile",
    label: "Open when you need a smile",
    body: "Reminder: somewhere right now, Arosha is probably smiling at his phone like an idiot just thinking about your laugh or rereading your texts. You are my favorite human in every single universe. ♡"
  }
];

export function OpenWhenEnvelopes() {
  const [openedLetter, setOpenedLetter] = useState(null);
  const [brokenSeals, setBrokenSeals] = useState(() => new Set());

  const handleOpen = (letter) => {
    setBrokenSeals((prev) => new Set(prev).add(letter.id));
    setOpenedLetter(letter);
  };

  return (
    <div className="open-when-wrap" onClick={(e) => e.stopPropagation()}>
      <div className="open-when-grid">
        {OPEN_WHEN_LETTERS.map((item) => {
          const opened = brokenSeals.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={`envelope-card is-clickable ${opened ? "is-opened" : ""}`}
              onClick={() => handleOpen(item)}
            >
              <div className="envelope-flap" aria-hidden="true" />
              <div className="wax-seal" aria-hidden="true">
                <HeartSvg size={11} />
              </div>
              <span className="envelope-label">{item.label}</span>
              <span className="envelope-hint">
                {opened ? "read again ♡" : "tap seal to open"}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {openedLetter && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenedLetter(null)}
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
                onClick={() => setOpenedLetter(null)}
                aria-label="Close envelope"
              >
                <X size={16} />
              </button>
              <div className="kicker" style={{ marginBottom: 8 }}>
                <Mail size={12} />
                <span>sealed with love</span>
              </div>
              <h3 className="envelope-modal-title">{openedLetter.label}</h3>
              <div className="heart-divider" style={{ margin: "14px 0 18px" }}>
                <span className="divider-line" />
                <HeartSvg size={12} />
                <span className="divider-line" />
              </div>
              <p className="envelope-modal-body">{openedLetter.body}</p>
              <div className="handwritten-sig" style={{ marginTop: 20 }}>
                — always yours, Arosha ♡
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -----------------------------------------------------------
   2. Sweet 17 Love Vouchers & 3D Flip Cards (Universe 15)
----------------------------------------------------------- */
const LOVE_VOUCHERS = [
  {
    id: "beach",
    title: "1 Sunset Beach Date",
    detail: "Just you, me, the waves, and watching the stars come out."
  },
  {
    id: "call",
    title: "1 Endless Late-Night Call",
    detail: "No hang-ups allowed — talk until the night gets old."
  },
  {
    id: "poem",
    title: "1 Custom Poem On Demand",
    detail: "Pick any topic, any moment — I'll write Poem #32 just for you."
  },
  {
    id: "treat",
    title: "1 Instant Hug & Treat Voucher",
    detail: "Redeemable anytime, anywhere — zero questions asked."
  }
];

const FLIP_CARDS = [
  {
    q: "Who falls asleep on call first?",
    a: "Definitely you — and I stay on the line anyway just to make sure you sleep peacefully ♡"
  },
  {
    q: "Who starts the million arguments?",
    a: "Let's call it 50/50… and 100% both of us growing stronger every single time ♡"
  },
  {
    q: "Who takes longer to get ready?",
    a: "You — and you STILL look effortlessly gorgeous every single second ♡"
  },
  {
    q: "Who loves the other one more?",
    a: "Trick question: I love you until the sun rises from the west and sets in the east ♡"
  }
];

export function VouchersAndFlipCards() {
  const [tab, setTab] = useState("vouchers");
  const [claimed, setClaimed] = useState(() => new Set());
  const [flipped, setFlipped] = useState(() => new Set());

  const toggleClaim = (id) => {
    setClaimed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleFlip = (idx) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="extras-panel" onClick={(e) => e.stopPropagation()}>
      <div className="extras-tabs">
        <button
          type="button"
          className={`extras-tab-btn ${tab === "vouchers" ? "active" : ""}`}
          onClick={() => setTab("vouchers")}
        >
          <Ticket size={13} />
          <span>sweet 17 vouchers</span>
        </button>
        <button
          type="button"
          className={`extras-tab-btn ${tab === "flip" ? "active" : ""}`}
          onClick={() => setTab("flip")}
        >
          <Sparkles size={13} />
          <span>who&apos;s more likely to…</span>
        </button>
      </div>

      {tab === "vouchers" ? (
        <div className="vouchers-grid">
          {LOVE_VOUCHERS.map((v) => {
            const isClaimed = claimed.has(v.id);
            return (
              <button
                key={v.id}
                type="button"
                className={`voucher-card is-clickable ${isClaimed ? "is-claimed" : ""}`}
                onClick={() => toggleClaim(v.id)}
              >
                <div className="voucher-top">
                  <span className="voucher-code">SWEET 17 PASS</span>
                  <HeartSvg size={12} outline={!isClaimed} />
                </div>
                <div className="voucher-title">{v.title}</div>
                <p className="voucher-detail">{v.detail}</p>
                <div className="voucher-stamp">
                  {isClaimed ? (
                    <>
                      <Check size={12} />
                      <span>claimed with love ♡</span>
                    </>
                  ) : (
                    <span>tap to claim voucher</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flip-cards-grid">
          {FLIP_CARDS.map((card, i) => {
            const isFlipped = flipped.has(i);
            return (
              <div
                key={i}
                className={`flip-card-wrap is-clickable ${isFlipped ? "is-flipped" : ""}`}
                onClick={() => toggleFlip(i)}
              >
                <div className="flip-card-inner">
                  <div className="flip-face flip-front">
                    <span className="flip-num">0{i + 1}</span>
                    <p className="flip-q">{card.q}</p>
                    <span className="flip-hint">tap to flip ♡</span>
                  </div>
                  <div className="flip-face flip-back">
                    <HeartSvg size={13} />
                    <p className="flip-a">{card.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -----------------------------------------------------------
   3. 17 Blow-Out Birthday Candles (Universe 17)
----------------------------------------------------------- */
export function BirthdayCandles() {
  const [litCandles, setLitCandles] = useState(() =>
    Array.from({ length: 17 }, () => true)
  );
  const [micActive, setMicActive] = useState(false);

  const micStreamRef = useRef(null);
  const micRafRef = useRef(null);

  const litCount = litCandles.filter(Boolean).length;
  const allOut = litCount === 0;

  const blowOutCandle = (idx) => {
    setLitCandles((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      return next;
    });
  };

  const relightAll = () => {
    setLitCandles(Array.from({ length: 17 }, () => true));
  };

  const stopMic = () => {
    cancelAnimationFrame(micRafRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    setMicActive(false);
  };

  const toggleMicBlow = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      let lastBlow = 0;

      const listen = (now) => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        const avg = sum / dataArray.length;

        if (avg > 42 && now - lastBlow > 110) {
          lastBlow = now;
          setLitCandles((prev) => {
            const firstLit = prev.findIndex(Boolean);
            if (firstLit === -1) return prev;
            const next = [...prev];
            next[firstLit] = false;
            return next;
          });
        }
        micRafRef.current = requestAnimationFrame(listen);
      };
      micRafRef.current = requestAnimationFrame(listen);
    } catch {
      setMicActive(false);
    }
  };

  useEffect(() => {
    if (allOut && micActive) stopMic();
  }, [allOut, micActive]);

  useEffect(() => {
    return () => stopMic();
  }, []);

  return (
    <div className="finale-interactive-box" onClick={(e) => e.stopPropagation()}>
      <div className="candles-header">
        <span className="candles-label">
          <Flame size={13} />
          {allOut
            ? "your sweet 17 wish is on its way to the stars ♡"
            : `make a jan 1st wish · ${litCount} of 17 candles lit`}
        </span>
        <div className="candles-controls">
          {!allOut ? (
            <button
              type="button"
              className={`candle-mini-btn ${micActive ? "active" : ""}`}
              onClick={toggleMicBlow}
              title="Blow into your laptop microphone to extinguish the candles!"
            >
              {micActive ? <MicOff size={12} /> : <Mic size={12} />}
              <span>{micActive ? "listening…" : "blow with mic"}</span>
            </button>
          ) : (
            <button
              type="button"
              className="candle-mini-btn"
              onClick={relightAll}
            >
              relight 17 ♡
            </button>
          )}
        </div>
      </div>

      <div className="candles-row" aria-label="17 birthday candles">
        {litCandles.map((isLit, i) => (
          <button
            key={i}
            type="button"
            className={`candle-unit is-clickable ${isLit ? "is-lit" : "is-out"}`}
            onClick={() => blowOutCandle(i)}
            onMouseEnter={() => {
              if (micActive) blowOutCandle(i);
            }}
            aria-label={`Candle ${i + 1} ${isLit ? "lit — click to blow out" : "blown out"}`}
          >
            <span className="candle-flame" />
            <span className="candle-wick" />
            <span className="candle-body" />
          </button>
        ))}
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   4. Hidden Secret Video / Voice Note Modal
      (Triggered ONLY by clicking the unnoticeable ♡ next to Arosha's signature!)
----------------------------------------------------------- */
export function SecretNoteModal({ isOpen, onClose, onDuckMusic }) {
  const [videoMissing, setVideoMissing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVideoMissing(false);
      onDuckMusic?.(true);
    } else {
      onDuckMusic?.(false);
    }
    return () => onDuckMusic?.(false);
  }, [isOpen, onDuckMusic]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop secret-note-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="secret-note-modal"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close secret note"
            >
              <X size={16} />
            </button>

            <div className="kicker" style={{ marginBottom: 8 }}>
              <HeartSvg size={11} />
              <span>shh… you found the hidden surprise</span>
            </div>
            <h3 className="secret-note-title">A Secret Note Just For You ♡</h3>
            <p className="secret-note-sub">
              “i hid this right inside my name so only you would find it.”
            </p>

            {!videoMissing ? (
              <div className="secret-video-frame">
                <video
                  src="./media/secret-note.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="secret-video-el"
                  onError={() => setVideoMissing(true)}
                />
              </div>
            ) : (
              <div className="secret-video-placeholder">
                <HeartSvg size={32} outline />
                <p>Secret video note slot is hidden &amp; ready ♡</p>
                <small>
                  Drop your video as <code>public/media/secret-note.mp4</code> whenever you&apos;re ready and it will play right here automatically.
                </small>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
