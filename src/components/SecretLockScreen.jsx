import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Download, Lock, Music, Trash2, Unlock, Volume2, VolumeX, X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { BlurCrossfadeIcon } from "./MotionPrimitives.jsx";
import { loadSavedWishes, WISH_JAR_STORAGE_KEY } from "./TreasuresModal.jsx";
import { loadSavedPassportStamps, PASSPORT_STORAGE_KEY } from "./OurWorldGlobeTab.jsx";

const REACTIONS = [
  "only my Sashee would say that ♡",
  "unlocked a little piece of my heart ♡",
  "my heart just melted ♡",
  "of course you knew, babygirl ♡",
  "keeping this answer forever ♡"
];

export const LOCK_STORAGE_KEY = "sashee_17_secret_answers_v2";

export function loadSavedAnswers() {
  try {
    const raw = localStorage.getItem(LOCK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function SecretLockScreen({
  questions,
  webhookUrl,
  isSoundOn,
  currentSong,
  onToggleSound,
  onUnlock,
  onAdminBypass
}) {
  const [step, setStep] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [answers, setAnswers] = useState([]);
  const [reaction, setReaction] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  const total = questions.length;
  const currentQ = questions[step];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed || unlocking) return;

    // Secret invisible Arosha bypass: typing "arosha-admin" unlocks & opens the Answers Vault without touching Sashee's saved answers
    if (trimmed.toLowerCase() === "arosha-admin") {
      setInputVal("");
      onAdminBypass?.(true);
      return;
    }

    const entry = {
      number: step + 1,
      question: currentQ,
      answer: trimmed,
      answeredAt: new Date().toISOString()
    };

    const nextAnswers = [...answers, entry];
    setAnswers(nextAnswers);
    setInputVal("");
    setReaction(REACTIONS[step % REACTIONS.length]);

    // Persist immediately after every single answer so nothing is ever lost
    try {
      localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(nextAnswers));
    } catch {
      // Ignore storage quota issues
    }

    if (step < total - 1) {
      setTimeout(() => {
        setReaction("");
        setStep((s) => s + 1);
      }, 480);
    } else {
      setUnlocking(true);
      // Auto-send her 17 answers via Formspree (email) or Discord Webhook when configured
      if (webhookUrl) {
        const formatted = nextAnswers
          .map((a) => `Q${a.number}. ${a.question}\n→ ${a.answer}`)
          .join("\n\n");
        const isDiscord = webhookUrl.includes("discord.com/api/webhooks");
        try {
          await fetch(webhookUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(
              isDiscord
                ? {
                    content: `💌 **Sashee's 17 Sweet 17th Answers** (${new Date().toLocaleString()})\n\n${formatted.slice(0, 1850)}`
                  }
                : {
                    _subject: "💌 Sashee's 17 Sweet 17th Answers",
                    completedAt: new Date().toLocaleString(),
                    answersText: formatted
                  }
            )
          });
        } catch {
          // Silently continue so Sashee's experience is never interrupted
        }
      }
      setTimeout(() => {
        onUnlock(nextAnswers);
      }, 950);
    }
  };

  return (
    <motion.div
      className="lock-screen-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {currentSong && (
        <button
          type="button"
          className="lock-music-pill"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSound?.();
          }}
          title={isSoundOn ? "Mute music" : "Play music"}
        >
          <Music size={12} />
          <span>{currentSong.shortTitle}</span>
          {isSoundOn ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>
      )}
      <div className="lock-card">
        <div
          className="lock-icon-ring"
          onDoubleClick={(e) => {
            e.stopPropagation();
            onAdminBypass?.(false);
          }}
        >
          {unlocking ? <Unlock size={22} /> : <Lock size={22} />}
        </div>

        <div className="lock-kicker">
          <HeartSvg size={11} />
          <span>
            {unlocking
              ? "my heart is all yours ♡"
              : `secret key · question ${String(step + 1).padStart(2, "0")} of ${total}`}
          </span>
          <HeartSvg size={11} />
        </div>

        <h1 className="lock-heading">Only My Sashee Knows</h1>

        <div className="lock-progress-dots" aria-hidden="true">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`lock-dot ${i < step ? "done" : i === step ? "current" : ""}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={step}
            className="lock-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <label className="lock-question" htmlFor="secretAnswerInput">
              {currentQ}
            </label>

            <input
              id="secretAnswerInput"
              type="text"
              className="lock-input"
              placeholder="write your answer from the heart..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              autoFocus
              autoComplete="off"
              disabled={unlocking}
            />

            <div className="lock-form-footer">
              <span className="lock-reaction">
                {reaction || "whatever you write comes straight from your heart ♡"}
              </span>
              <button
                type="submit"
                className="solid-cta lock-submit-btn"
                disabled={!inputVal.trim() || unlocking}
              >
                <span>{step === total - 1 ? "unlock gift" : "next"}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.form>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/**
 * Secret Arosha Viewer Modal — shows every answer Sashee typed
 * (Open by double-clicking the top-left brand heart or pressing Ctrl+Shift+A)
 */
export function AnswersViewerModal({ isOpen, answers, onClose, onCleared }) {
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [wishesVersion, setWishesVersion] = useState(0);
  const wishes = isOpen ? loadSavedWishes() : [];
  const stamps = isOpen ? loadSavedPassportStamps() : [];
  void wishesVersion;

  const handleClearAll = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3500);
      return;
    }
    try {
      localStorage.removeItem(LOCK_STORAGE_KEY);
      localStorage.removeItem(WISH_JAR_STORAGE_KEY);
      localStorage.removeItem(PASSPORT_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setConfirmClear(false);
    setWishesVersion((v) => v + 1);
    onCleared?.();
  };

  const formattedText = [
    ...answers.map((a) => `Q${a.number}: ${a.question}\nA: ${a.answer}`),
    ...(wishes.length
      ? ["\n--- SWEET 17 WISH JAR ---", ...wishes.map((w, i) => `Wish #${i + 1} (${w.at}): ${w.text}`)]
      : []),
    ...(stamps.length
      ? ["\n--- OUR WORLD PASSPORT STAMPS ---", ...stamps.map((s, i) => `Destination #${i + 1} (${s.at}): ${s.place}`)]
      : [])
  ].join("\n\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleDownload = () => {
    const blob = new Blob([formattedText || "No answers recorded yet."], {
      type: "text/plain;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sashee-sweet17-answers.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="answers-modal"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close answers viewer"
            >
              <X size={16} />
            </button>

            <div className="kicker" style={{ marginBottom: 6 }}>
              <HeartSvg size={11} />
              <span>arosha&apos;s secret vault</span>
            </div>
            <h2 className="answers-modal-title">Sashee&apos;s 17 Answers</h2>

            {answers.length === 0 && wishes.length === 0 && stamps.length === 0 ? (
              <p className="answers-empty">
                No answers, wishes, or passport stamps recorded on this browser yet. Once Sashee
                unlocks the 17 questions, drops a wish, or stamps a dream place on the globe, they
                appear right here.
              </p>
            ) : (
              <div className="answers-scroll-list">
                {answers.map((a) => (
                  <div className="answer-item" key={a.number}>
                    <div className="answer-q">
                      {String(a.number).padStart(2, "0")}. {a.question}
                    </div>
                    <div className="answer-a">“{a.answer}”</div>
                  </div>
                ))}
                {wishes.map((w, idx) => (
                  <div className="answer-item" key={w.id || idx}>
                    <div className="answer-q">★ Wish Jar #{idx + 1} · {w.at}</div>
                    <div className="answer-a">“{w.text}”</div>
                  </div>
                ))}
                {stamps.map((s, idx) => (
                  <div className="answer-item" key={s.id || idx}>
                    <div className="answer-q">✈ Passport Stamp #{idx + 1} · {s.at}</div>
                    <div className="answer-a">“{s.place}”</div>
                  </div>
                ))}
              </div>
            )}

            {(answers.length > 0 || wishes.length > 0 || stamps.length > 0) && (
              <div className="answers-actions">
                <button
                  type="button"
                  className={`solid-cta is-clickable ${copied ? "confirm-pulse-pop" : ""}`}
                  onClick={handleCopy}
                >
                  <BlurCrossfadeIcon iconKey={copied ? "check" : "copy"}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </BlurCrossfadeIcon>
                  <span>{copied ? "copied!" : "copy all"}</span>
                </button>
                <button
                  type="button"
                  className="outline-cta"
                  onClick={handleDownload}
                >
                  <Download size={14} />
                  <span>download .txt</span>
                </button>
                <button
                  type="button"
                  className="outline-cta"
                  onClick={handleClearAll}
                  title="Clear all saved answers & wishes from this browser"
                >
                  <Trash2 size={14} />
                  <span>{confirmClear ? "confirm clear?" : "clear all"}</span>
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
