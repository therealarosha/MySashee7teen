import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { HeartSvg } from "./HeartAtmosphere.jsx";
import { POEM_STATS } from "../data/poems.js";
import { MorphActionButton, VelocityTilt } from "./MotionPrimitives.jsx";

export function SummaryModal({ isOpen, data, onClose }) {
  const [dlStatus, setDlStatus] = useState("idle");

  const handleDownloadPng = () => {
    if (dlStatus === "loading") return;
    setDlStatus("loading");
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");

    const rootStyle = getComputedStyle(document.querySelector(".canvas-root") || document.documentElement);
    const bg = rootStyle.getPropertyValue("--bg").trim() || "#15233E";
    const ink = rootStyle.getPropertyValue("--ink").trim() || "#FFFFFF";

    // Two-tone keepsake background
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Minimalist inner border
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 3;
    ctx.strokeRect(54, 54, canvas.width - 108, canvas.height - 108);
    ctx.globalAlpha = 1;

    ctx.fillStyle = ink;
    ctx.textAlign = "center";

    ctx.font = "500 26px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("JANUARY 1ST  ·  SWEET 17 KEEPSAKE", 540, 175);

    ctx.font = "500 92px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(`Happy 17th, ${data.recipientName}`, 540, 310);

    ctx.font = "italic 44px 'Caveat', Georgia, serif";
    ctx.globalAlpha = 0.85;
    ctx.fillText("“from universe to universe, my universe is always my Sashee ♡”", 540, 410);
    ctx.globalAlpha = 1;

    // 4 keepsake boxes
    const facts = [
      ["CELEBRATING", `Sweet ${data.age} ♡`],
      ["POEMS WRITTEN", `${POEM_STATS.totalPoems} poems (${POEM_STATS.totalLines} lines)`],
      ["#1 FAVORITE SONG", "Naadagam Geeya"],
      ["ALWAYS", `My ${data.nickname} ♡`]
    ];

    facts.forEach(([lbl, val], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 110 + col * 450;
      const y = 520 + row * 220;
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 410, 175);
      ctx.globalAlpha = 0.72;
      ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(lbl, x + 205, y + 66);
      ctx.globalAlpha = 1;
      ctx.font = "500 38px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(val, x + 205, y + 124);
    });

    ctx.font = "italic 46px 'Caveat', Georgia, serif";
    ctx.fillText("All my love, always — Arosha ♡", 540, 1080);

    ctx.globalAlpha = 0.6;
    ctx.font = "400 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("mysashee.is-cool.dev  ·  01.01.2027", 540, 1210);

    const link = document.createElement("a");
    link.download = "sashee-sweet-17-keepsake.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    setTimeout(() => {
      setDlStatus("done");
      setTimeout(() => setDlStatus("idle"), 1400);
    }, 340);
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
          <VelocityTilt maxTilt={4}>
            <motion.div
              className="keepsake-modal"
              style={{ transformOrigin: "bottom center" }}
              initial={{ opacity: 0, y: 22, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close keepsake card"
            >
              <X size={16} />
            </button>

            <div className="modal-kicker">
              <HeartSvg size={12} />
              <span>january 1st · sweet {data.age} keepsake</span>
              <HeartSvg size={12} />
            </div>

            <h2 className="modal-title">
              Happy 17th, {data.recipientName}
            </h2>
            <p className="modal-handwritten">
              “you are so deeply, endlessly loved — today and every single day.”
            </p>

            <div className="modal-facts">
              <div className="modal-fact">
                <span className="modal-fact-label">Celebrating</span>
                <span className="modal-fact-value">Sweet {data.age} ♡</span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Poems Written</span>
                <span className="modal-fact-value">
                  {POEM_STATS.totalPoems} poems ({POEM_STATS.totalLines} lines)
                </span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Our Song</span>
                <span className="modal-fact-value">{data.soundtrack.songTitle}</span>
              </div>
              <div className="modal-fact">
                <span className="modal-fact-label">Always</span>
                <span className="modal-fact-value">My {data.nickname} ♡</span>
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              <MorphActionButton
                type="button"
                status={dlStatus}
                idleLabel="download keepsake png"
                loadingLabel="crafting png…"
                doneLabel="saved ♡"
                icon={<Download size={14} />}
                className="solid-cta"
                onClick={handleDownloadPng}
              />
            </div>

            <p className="modal-footnote">
              save or print this little card whenever you want a reminder ♡
            </p>
            </motion.div>
          </VelocityTilt>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
