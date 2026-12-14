import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Flame, Mail, Mic, MicOff, Sparkles, Ticket, Wind, X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";

/* -----------------------------------------------------------
   1. 17 "Open When..." Wax-Sealed Envelopes (Universe 14)
----------------------------------------------------------- */
const OPEN_WHEN_LETTERS = [
  {
    id: "ow-1",
    label: "Open when you miss me",
    body: "Close your eyes for three seconds, my babygirl. Remember we're looking at the same sky, breathing the same air, on the exact same straight line. Call me — even if it's 2am, my world stops the second I hear your voice. ♡"
  },
  {
    id: "ow-2",
    label: "Open when you had a hard day",
    body: "Hey, breathe. You survived 364 days as the most resilient Head Prefect our school has ever seen — there is nothing in this world too heavy for you, and you never have to carry it alone. Let me listen to every single detail of your day. ♡"
  },
  {
    id: "ow-3",
    label: "Open when you can't sleep",
    body: "The clock might be mocking you right now, so let me be your dawn. Put on Naadagam Geeya, read Poem #8 ('A dream night with you'), and remember how deeply loved and safe you are tonight. ♡"
  },
  {
    id: "ow-4",
    label: "Open when you doubt yourself",
    body: "Remember the Lily of the Valley and the Scabiosa. You don't have to be picture perfect to be extraordinary — you are loved for who you are, admired for your strength, and respected by everyone who truly knows your heart. ♡"
  },
  {
    id: "ow-5",
    label: "Open when you need a smile",
    body: "Reminder: somewhere right now, Arosha is probably smiling at his phone like an idiot just thinking about your laugh or rereading your texts. You are my favorite human in every single universe. ♡"
  },
  {
    id: "ow-6",
    label: "Open when we just argued",
    body: "A million arguments just means a million chances to understand each other better and grow stronger together. Even when we're stubborn, I am still 100% on your side — always. ♡"
  },
  {
    id: "ow-7",
    label: "Open when you feel overwhelmed",
    body: "Pause everything for five minutes, take one slow breath, and drop your shoulders. You don't have to fix the entire world today — you're already doing more than enough, my strong girl. ♡"
  },
  {
    id: "ow-8",
    label: "Open before a big speech or stage moment",
    body: "Remember who you are: the voice that holds every room still and our All-Star Dance Champion. Walk up there with your head high — I'm cheering the loudest for you, always. ♡"
  },
  {
    id: "ow-9",
    label: "Open when it's raining outside",
    body: "Listen to the raindrops hitting the ground and remember my poem 'Rain.' Every rainy day just makes me wish I were right beside you watching paper boats drift away. ♡"
  },
  {
    id: "ow-10",
    label: "Open when you feel lonely",
    body: "Look up at the evening star. You are never truly alone — you carry my whole heart with you wherever you go, from universe to universe. ♡"
  },
  {
    id: "ow-11",
    label: "Open when you're proud of yourself",
    body: "I AM EVEN PROUDER!! Tell me every single detail right now so I can celebrate you properly, my brilliant, unstoppable babygirl. ♡"
  },
  {
    id: "ow-12",
    label: "Open when you're mad at me",
    body: "Okay first: I'm sorry, and I love you. Second: tell me to climb Everest or run Ironman and I'll do it — just never doubt for a second how deeply I care about you. ♡"
  },
  {
    id: "ow-13",
    label: "Open on a quiet Sunday evening",
    body: "Evening is a time of love — slow down, put on your favorite two-tone outfit, and enjoy the calm. I'm thinking about you right now. ♡"
  },
  {
    id: "ow-14",
    label: "Open when you want to feel loved",
    body: "I love you until the sun rises from the west and sets in the east, until a sunflower blooms at 12am, and until the moon shines on its own. That's how much. ♡"
  },
  {
    id: "ow-15",
    label: "Open when you're chasing a big dream",
    body: "Don't dare just to be a dream — bring it to life, fly as high as your wings take you, and know I'll never hold you back. I'll be right behind you cheering every step. ♡"
  },
  {
    id: "ow-16",
    label: "Open when you're feeling nostalgic",
    body: "Go back to Universe 02 and look at tiny Sashee — look how far that bright-eyed little girl has come. Every chapter of your life is a masterpiece. ♡"
  },
  {
    id: "ow-17",
    label: "Open on January 1st next year",
    body: "Another whole year wiser, brighter, and even more loved. No matter how many January 1sts pass, my universe will always be my Sashee. ♡"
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
      <div className="panel-counter-bar">
        <span>17 wax-sealed letters for 17 years</span>
        <span>opened {brokenSeals.size} / 17 ♡</span>
      </div>

      <div className="open-when-scroll">
        <div className="open-when-grid">
          {OPEN_WHEN_LETTERS.map((item, idx) => {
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
                <span className="envelope-num">#{String(idx + 1).padStart(2, "0")}</span>
                <span className="envelope-label">{item.label}</span>
                <span className="envelope-hint">
                  {opened ? "read again ♡" : "tap seal to open"}
                </span>
              </button>
            );
          })}
        </div>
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
   2. 17 Sweet 17 Love Vouchers & 17 3D Flip Cards (Universe 15)
----------------------------------------------------------- */
const LOVE_VOUCHERS = [
  { id: "v1", title: "1 Sunset Beach Date", detail: "Just you, me, the waves, and watching the stars come out." },
  { id: "v2", title: "1 Endless Late-Night Call", detail: "No hang-ups allowed — talk until the night gets old." },
  { id: "v3", title: "1 Custom Poem On Demand", detail: "Pick any topic, any moment — I'll write Poem #32 just for you." },
  { id: "v4", title: "1 Instant Hug & Treat Run", detail: "Redeemable anytime, anywhere — zero questions asked." },
  { id: "v5", title: "1 Automatic Argument Win", detail: "Flash this card and you immediately win — plus an apology hug." },
  { id: "v6", title: "1 Rainy Day Paper-Boat Race", detail: "Folding paper boats and laughing like kids in the rain." },
  { id: "v7", title: "1 Movie Night (Your Pick)", detail: "Whatever you choose — zero complaints, maximum snacks." },
  { id: "v8", title: "1 Unlimited Compliments Hour", detail: "Sixty straight minutes of telling you everything I adore about you." },
  { id: "v9", title: "1 Matching Two-Tone Outfit Day", detail: "You pick which of your 9 favorite color combos we wear." },
  { id: "v10", title: "1 Full Day of Venting", detail: "Tell me everything on your mind while I listen with my whole heart." },
  { id: "v11", title: "1 Ice Cream / Dessert Craving Pass", detail: "Whatever sweet treat you're craving, consider it done." },
  { id: "v12", title: "1 Stargazing Evening", detail: "Looking for the evening star together under the open sky." },
  { id: "v13", title: "1 Personal Photographer Session", detail: "I'll take 100 photos until we get the exact angle you love." },
  { id: "v14", title: "1 Handwritten Physical Letter", detail: "Real ink, real paper, sealed and handed straight to you." },
  { id: "v15", title: "1 Playlist Made Just For Your Mood", detail: "Hand-picked songs for whatever mood you're in that day." },
  { id: "v16", title: "1 Speech / Dance Practice Cheerleader", detail: "Your #1 front-row supporter whenever you're preparing to shine." },
  { id: "v17", title: "1 Lifetime Standing By Your Side", detail: "Never expires — valid from universe to universe, forever ♡" }
];

const FLIP_CARDS = [
  { q: "Who falls asleep on call first?", a: "100% me — I literally fall asleep like a baby the second I'm with my babygirl ♡" },
  { q: "Who starts the million arguments?", a: "Let's call it 50/50… and 100% both of us growing stronger every single time ♡" },
  { q: "Who takes longer to get ready?", a: "You — and you STILL look effortlessly gorgeous every single second ♡" },
  { q: "Who loves the other one more?", a: "Trick question: I love you until the sun rises from the west and sets in the east ♡" },
  { q: "Who texts back faster?", a: "Me dropping literally everything the millisecond your name pops up ♡" },
  { q: "Who is the better dancer?", a: "Our Russian Christmas All-Star Champion — not even a debate ♡" },
  { q: "Who owns the microphone in any room?", a: "You — the whole hall goes quiet the second you start speaking ♡" },
  { q: "Who writes the sappiest 2am paragraphs?", a: "31 poems and counting… definitely me ♡" },
  { q: "Who has the better aesthetic?", a: "My minimal two-tone queen, every single time ♡" },
  { q: "Who gets secretly shy after a compliment?", a: "You — and it's the cutest reaction in the universe ♡" },
  { q: "Who is more stubborn?", a: "Both of us, honestly… until one of us laughs first ♡" },
  { q: "Who is braver under pressure?", a: "364 days as the most resilient Head Prefect — you win effortlessly ♡" },
  { q: "Who smiles at their phone like an idiot?", a: "Me, every single time you send a photo or voice note ♡" },
  { q: "Who is better with little kids?", a: "You — the way you cheered up that crying baby princess stole my whole heart ♡" },
  { q: "Who says 'just 5 more minutes' on call?", a: "Both of us… three hours later ♡" },
  { q: "Who is the bigger daydreamer?", a: "Me dreaming about sunset beaches and stargazing nights with you ♡" },
  { q: "Who is luckier to have the other?", a: "Me — a million times over, in every single universe ♡" }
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
          <span>17 vouchers ({claimed.size}/17)</span>
        </button>
        <button
          type="button"
          className={`extras-tab-btn ${tab === "flip" ? "active" : ""}`}
          onClick={() => setTab("flip")}
        >
          <Sparkles size={13} />
          <span>17 flip cards ({flipped.size}/17)</span>
        </button>
      </div>

      <div className="extras-scroll-area">
        {tab === "vouchers" ? (
          <div className="vouchers-grid">
            {LOVE_VOUCHERS.map((v, idx) => {
              const isClaimed = claimed.has(v.id);
              return (
                <button
                  key={v.id}
                  type="button"
                  className={`voucher-card is-clickable ${isClaimed ? "is-claimed" : ""}`}
                  onClick={() => toggleClaim(v.id)}
                >
                  <div className="voucher-top">
                    <span className="voucher-code">
                      PASS #{String(idx + 1).padStart(2, "0")}
                    </span>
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
                      <span className="flip-num">{String(i + 1).padStart(2, "0")}</span>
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
    </div>
  );
}

/* -----------------------------------------------------------
   3. 17 Birthday Candles — Virtual Wind Button + Visible Improved Mic Blow!
----------------------------------------------------------- */
export function BirthdayCandles() {
  const [litCandles, setLitCandles] = useState(() =>
    Array.from({ length: 17 }, () => true)
  );
  const [isBlowing, setIsBlowing] = useState(false);
  const [windKey, setWindKey] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [breathLevel, setBreathLevel] = useState(0);
  const [micHint, setMicHint] = useState("");

  const timersRef = useRef([]);
  const micStreamRef = useRef(null);
  const audioCtxRef = useRef(null);
  const micRafRef = useRef(null);

  const litCount = litCandles.filter(Boolean).length;
  const allOut = litCount === 0;

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const stopMic = () => {
    cancelAnimationFrame(micRafRef.current);
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
    setBreathLevel(0);
  };

  useEffect(() => {
    if (allOut && micActive) stopMic();
  }, [allOut, micActive]);

  useEffect(() => {
    return () => {
      clearTimers();
      stopMic();
    };
  }, []);

  const blowOutCandle = (idx) => {
    setLitCandles((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      return next;
    });
  };

  const triggerVirtualBlow = () => {
    if (isBlowing || allOut) return;
    clearTimers();
    setIsBlowing(true);
    setWindKey((k) => k + 1);

    const litIndices = litCandles
      .map((lit, i) => (lit ? i : -1))
      .filter((i) => i !== -1);

    litIndices.forEach((candleIdx, step) => {
      const t = setTimeout(() => {
        blowOutCandle(candleIdx);
      }, 260 + step * 70);
      timersRef.current.push(t);
    });

    const endTimer = setTimeout(() => {
      setIsBlowing(false);
    }, 520 + litIndices.length * 70);
    timersRef.current.push(endTimer);
  };

  const toggleMicBlow = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    setMicHint("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicHint("Mic not supported in this browser — use 'blow candles' instead ♡");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: true
        }
      });
      micStreamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") await ctx.resume();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.25;

      const silentGain = ctx.createGain();
      silentGain.gain.value = 0;
      source.connect(analyser);
      analyser.connect(silentGain);
      silentGain.connect(ctx.destination);

      const timeData = new Float32Array(analyser.fftSize);
      const freqData = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const startTs = performance.now();
      let baselineSum = 0;
      let baselineCount = 0;
      let baselineRms = 0.006;
      let lastBlow = 0;
      let everHeardAudio = false;

      const listen = (now) => {
        if (!micStreamRef.current) return;
        if (ctx.state === "suspended") ctx.resume().catch(() => {});

        analyser.getFloatTimeDomainData(timeData);
        analyser.getByteFrequencyData(freqData);

        let sumSq = 0;
        let peak = 0;
        for (let i = 0; i < timeData.length; i++) {
          const v = Math.abs(timeData[i]);
          if (v > peak) peak = v;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / timeData.length);
        if (peak > 0.002) everHeardAudio = true;

        let lowSum = 0;
        for (let i = 0; i < 36; i++) lowSum += freqData[i];
        const lowAvg = lowSum / 36;

        if (now - startTs < 300) {
          baselineSum += rms;
          baselineCount += 1;
          baselineRms = Math.min(0.03, (baselineSum / baselineCount) || 0.006);
          micRafRef.current = requestAnimationFrame(listen);
          return;
        }

        if (!everHeardAudio && now - startTs > 3500) {
          setMicHint("Mic signal is 0% — check if your laptop mic is muted, or use 'blow candles' ♡");
        }

        const meter = Math.min(
          100,
          Math.round(Math.max(peak * 380, rms * 1050, (lowAvg / 80) * 100))
        );
        setBreathLevel(meter);

        const isBlowingNow =
          meter >= 28 || rms > Math.max(0.012, baselineRms * 2.1) || lowAvg > 22;

        if (isBlowingNow && now - lastBlow > 90) {
          lastBlow = now;
          setWindKey((k) => k + 1);
          const count = meter > 65 ? 3 : meter > 42 ? 2 : 1;
          setLitCandles((prev) => {
            const next = [...prev];
            let blown = 0;
            for (let i = 0; i < next.length && blown < count; i++) {
              if (next[i]) {
                next[i] = false;
                blown++;
              }
            }
            return blown > 0 ? next : prev;
          });
        }

        micRafRef.current = requestAnimationFrame(listen);
      };

      micRafRef.current = requestAnimationFrame(listen);
    } catch (err) {
      setMicActive(false);
      setMicHint(
        err?.name === "NotAllowedError"
          ? "Allow microphone permission in your browser bar — or tap 'blow candles' ♡"
          : "Couldn't reach mic — tap 'blow candles' for the wind gust ♡"
      );
    }
  };

  const relightAll = () => {
    clearTimers();
    setIsBlowing(false);
    setLitCandles(Array.from({ length: 17 }, () => true));
  };

  const dynamicTilt = micActive ? Math.min(40, breathLevel * 0.48) : 0;

  return (
    <div
      className={`finale-interactive-box ${isBlowing || (micActive && breathLevel >= 22) ? "is-wind-blowing" : ""}`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="candles-header">
        <span className="candles-label">
          <Flame size={13} />
          {allOut
            ? "your sweet 17 wish is on its way to the stars ♡"
            : `make a jan 1st wish · ${litCount} of 17 candles lit`}
        </span>
        <div className="candles-controls">
          {!allOut ? (
            <>
              <button
                type="button"
                className={`candle-mini-btn is-clickable ${micActive ? "active" : ""}`}
                onClick={toggleMicBlow}
                title="Blow into your laptop microphone!"
              >
                {micActive ? <MicOff size={12} /> : <Mic size={12} />}
                <span>{micActive ? "stop mic" : "use mic"}</span>
              </button>
              <button
                type="button"
                className={`candle-mini-btn is-clickable ${isBlowing ? "active" : ""}`}
                onClick={triggerVirtualBlow}
                disabled={isBlowing}
              >
                <Wind size={13} />
                <span>{isBlowing ? "blowing…" : "blow candles"}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="candle-mini-btn is-clickable"
              onClick={relightAll}
            >
              relight 17 ♡
            </button>
          )}
        </div>
      </div>

      {/* Prominent Live Microphone Breath Meter */}
      {micActive && !allOut && (
        <div className="mic-live-panel">
          <div className="mic-live-head">
            <span className="mic-live-dot" />
            <span>
              {breathLevel >= 28
                ? "WHOOSH!! blowing out candles 🌬️"
                : "mic live — blow gently toward your laptop!"}
            </span>
            <strong>{breathLevel}%</strong>
          </div>
          <div className="breath-meter-wrap thick-meter">
            <span
              className="breath-meter-fill"
              style={{ width: `${Math.max(4, breathLevel)}%` }}
            />
          </div>
        </div>
      )}

      {micHint && <span className="mic-error-hint">{micHint}</span>}

      <div className="candles-stage">
        <AnimatePresence>
          {(isBlowing || (micActive && breathLevel >= 28)) && (
            <motion.div
              key={windKey}
              className="wind-gust-overlay"
              initial={{ x: "-35%", opacity: 0 }}
              animate={{ x: "115%", opacity: [0, 0.95, 0.9, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.35, ease: [0.22, 0.65, 0.35, 1] }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 260 54" fill="none" className="wind-svg">
                <path
                  d="M6 16 C 64 16, 118 6, 178 14 C 206 18, 224 10, 214 5 C 206 1, 194 6, 198 13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M24 29 C 92 29, 152 24, 246 27"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M12 41 C 72 42, 128 48, 186 40 C 210 37, 222 44, 212 49 C 204 52, 195 47, 199 42"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="candles-row" aria-label="17 birthday candles">
          {litCandles.map((isLit, i) => (
            <button
              key={i}
              type="button"
              className={`candle-unit is-clickable ${isLit ? "is-lit" : "is-out"}`}
              onClick={() => blowOutCandle(i)}
              aria-label={`Candle ${i + 1} ${isLit ? "lit — click to blow out" : "blown out"}`}
            >
              <span
                className="candle-flame"
                style={
                  micActive && isLit && dynamicTilt > 2
                    ? { transform: `skewX(-${dynamicTilt}deg) scaleY(${1 - dynamicTilt * 0.005})` }
                    : undefined
                }
              />
              <span className="candle-smoke" />
              <span className="candle-wick" />
              <span className="candle-body" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------
   4. Hidden Secret Video Note Modal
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
                <p>Loading your secret video note… ♡</p>
                <small>Please refresh if the video takes a moment to appear.</small>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
