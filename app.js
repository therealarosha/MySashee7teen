const WRAPPED_DATA = window.WRAPPED_DATA;

const SLIDE_DURATION_MS = 7500;

const AMBIENT_THEMES = [
  "radial-gradient(circle at 30% 25%, #ff4d8d 0%, transparent 45%), radial-gradient(circle at 75% 75%, #ffd166 0%, transparent 50%), #0b0812",
  "radial-gradient(circle at 75% 20%, #00f5d4 0%, transparent 45%), radial-gradient(circle at 20% 80%, #7209b7 0%, transparent 52%), #0b0812",
  "radial-gradient(circle at 25% 25%, #ffbe0b 0%, transparent 45%), radial-gradient(circle at 75% 75%, #ff5e78 0%, transparent 52%), #0b0812",
  "radial-gradient(circle at 80% 20%, #3a86ff 0%, transparent 45%), radial-gradient(circle at 20% 80%, #be185d 0%, transparent 52%), #0b0812",
  "radial-gradient(circle at 50% 45%, #ff4d8d 0%, transparent 48%), radial-gradient(circle at 20% 80%, #9b5de5 0%, transparent 52%), #0b0812",
  "radial-gradient(circle at 30% 25%, #1db954 0%, transparent 45%), radial-gradient(circle at 75% 75%, #ff4d8d 0%, transparent 50%), #0b0812",
  "radial-gradient(circle at 25% 20%, #ffd166 0%, transparent 45%), radial-gradient(circle at 75% 80%, #f43f5e 0%, transparent 52%), #0b0812"
];

// DOM references
const viewport = document.getElementById("slidesViewport");
const progressTrack = document.getElementById("progressTrack");
const slideCounter = document.getElementById("slideCounter");
const ambientBg = document.getElementById("ambientBg");
const pauseBtn = document.getElementById("pauseBtn");
const pauseIcon = document.getElementById("pauseIcon");
const soundBtn = document.getElementById("soundBtn");
const soundIcon = document.getElementById("soundIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const tapPrev = document.getElementById("tapPrev");
const tapNext = document.getElementById("tapNext");
const summaryModal = document.getElementById("summaryModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const summaryGrid = document.getElementById("summaryGrid");
const summaryTags = document.getElementById("summaryTags");
const confettiCanvas = document.getElementById("confettiCanvas");

let currentIndex = 0;
let isPaused = true; // Starts paused on Cover until user taps "Tap to unwrap" or Next
let isSoundOn = false;
let elapsed = 0;
let lastFrameTime = null;
let audioCtx = null;

// Build all 7 slides HTML
function renderSlides() {
  const d = WRAPPED_DATA;

  const slidesHTML = [
    // 0: Cover
    `
    <article class="slide theme-cover" data-index="0">
      <div class="cover-num">${d.age}</div>
      <div class="cover-badge reveal d1">${d.cover.badge}</div>
      <h1 class="headline headline-xl reveal d2">${d.cover.headline}</h1>
      <p class="subcopy reveal d3">${d.cover.tagline}</p>
      <button class="cta-btn reveal d4" id="startBtn">
        <span>${d.cover.cta}</span>
        <span>✨</span>
      </button>
    </article>
    `,

    // 1: By the Numbers
    `
    <article class="slide theme-stats" data-index="1">
      <div class="eyebrow reveal d1">${d.stats.eyebrow}</div>
      <h2 class="headline reveal d2">${d.stats.headline}</h2>
      <div class="stats-grid reveal d3">
        ${d.stats.items
          .map(
            (item) => `
          <div class="stat-card">
            <div class="stat-value" data-target="${item.value}" data-suffix="${item.suffix}">0${item.suffix}</div>
            <div class="stat-label">${item.label}</div>
          </div>
        `
          )
          .join("")}
      </div>
      <p class="stats-footnote reveal d4">${d.stats.footnote}</p>
    </article>
    `,

    // 2: Core Moments (Photo Slots)
    `
    <article class="slide theme-moments" data-index="2">
      <div class="eyebrow reveal d1">${d.moments.eyebrow}</div>
      <h2 class="headline reveal d2">${d.moments.headline}</h2>
      <div class="moments-stack">
        ${d.moments.cards
          .map(
            (card, i) => `
          <div class="moment-card reveal d${i + 3}">
            <div class="moment-thumb" style="background: ${card.placeholderGradient}">
              ${
                card.image
                  ? `<img src="${card.image}" alt="${card.caption}" />`
                  : `<span>${card.emoji}</span>`
              }
            </div>
            <div>
              <div class="moment-date">${card.date}</div>
              <div class="moment-caption">${card.caption}</div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <p class="photo-hint reveal d6">Sample photo slots — ready for your real memories 📸</p>
    </article>
    `,

    // 3: Top 5 Reasons
    `
    <article class="slide theme-top5" data-index="3">
      <div class="eyebrow reveal d1">${d.topFive.eyebrow}</div>
      <h2 class="headline reveal d2">${d.topFive.headline}</h2>
      <div class="track-list">
        ${d.topFive.tracks
          .map(
            (t, i) => `
          <div class="track-row reveal d${Math.min(i + 2, 6)}">
            <div class="track-rank">${t.rank}</div>
            <div class="track-art" style="background: ${t.color}">${t.icon}</div>
            <div class="track-info">
              <div class="track-title">${t.title}</div>
              <div class="track-sub">${t.subtitle}</div>
            </div>
            <div class="track-dur">${t.duration}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </article>
    `,

    // 4: Sweet 17 Aura
    `
    <article class="slide theme-aura" data-index="4">
      <div class="eyebrow reveal d1">${d.aura.eyebrow}</div>
      <h2 class="headline reveal d2">${d.aura.headline}</h2>
      <div class="aura-orb-wrap reveal d3">
        <div class="aura-orb"></div>
      </div>
      <p class="subcopy reveal d4">${d.aura.description}</p>
      <div class="aura-bars reveal d5">
        ${d.aura.traits
          .map(
            (tr) => `
          <div class="aura-row">
            <div class="aura-row-head">
              <span>${tr.label}</span>
              <span>${tr.pct}%</span>
            </div>
            <div class="aura-track">
              <div class="aura-fill" data-pct="${tr.pct}" style="background: ${tr.color}"></div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </article>
    `,

    // 5: Soundtrack
    `
    <article class="slide theme-soundtrack" data-index="5">
      <div class="eyebrow reveal d1">${d.soundtrack.eyebrow}</div>
      <h2 class="headline reveal d2">${d.soundtrack.headline}</h2>
      <div class="vinyl-card reveal d3">
        <div class="vinyl-disc">
          <div class="vinyl-center">
            ${
              d.soundtrack.albumImage
                ? `<img src="${d.soundtrack.albumImage}" alt="Album cover" />`
                : `🎵`
            }
          </div>
        </div>
        <div class="song-title">${d.soundtrack.songTitle}</div>
        <div class="song-artist">${d.soundtrack.artist}</div>
        <div class="eq-row" aria-hidden="true">
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
          <span class="eq-bar"></span>
        </div>
        <span class="play-badge">${d.soundtrack.playCount}</span>
        <p class="song-quote">${d.soundtrack.quote}</p>
      </div>
    </article>
    `,

    // 6: Finale
    `
    <article class="slide theme-finale" data-index="6">
      <div class="eyebrow reveal d1">${d.finale.eyebrow}</div>
      <h2 class="headline reveal d2">${d.finale.headline}</h2>
      <div class="letter-card reveal d3">
        <p class="letter-text">${d.finale.message}</p>
        <div class="letter-sig">${d.finale.signature}</div>
      </div>
      <div class="finale-actions reveal d4">
        <button class="btn-primary" id="openSummaryBtn">Summary Card ✨</button>
        <button class="btn-secondary" id="replayBtn">Replay ↺</button>
      </div>
    </article>
    `
  ];

  viewport.innerHTML = slidesHTML.join("");

  // Progress bar segments
  progressTrack.innerHTML = slidesHTML
    .map(
      (_, i) => `
      <div class="progress-seg" data-seg="${i}" role="tab" aria-label="Slide ${i + 1}">
        <div class="progress-fill"></div>
      </div>
    `
    )
    .join("");

  // Populate summary modal
  summaryGrid.innerHTML = `
    <div class="summary-box">
      <div class="summary-box-label">Turning</div>
      <div class="summary-box-val">Sweet ${d.age} 🎂</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">Top Trait</div>
      <div class="summary-box-val">${d.topFive.tracks[0].title}</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">Aura</div>
      <div class="summary-box-val">Radiant ✨</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">Anthem</div>
      <div class="summary-box-val">${d.soundtrack.songTitle.split("(")[0].trim()}</div>
    </div>
  `;

  summaryTags.innerHTML = d.finale.summaryTags
    .map((tag) => `<span class="summary-tag">#${tag.replace(/\s+/g, "")}</span>`)
    .join("");

  // Bind slide-specific buttons
  document.getElementById("startBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    isPaused = false;
    updatePauseUI();
    goToSlide(1);
  });

  document.getElementById("openSummaryBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    isPaused = true;
    updatePauseUI();
    summaryModal.classList.add("open");
    summaryModal.setAttribute("aria-hidden", "false");
    launchConfetti();
  });

  document.getElementById("replayBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    isPaused = false;
    updatePauseUI();
    goToSlide(0);
  });

  // Clickable progress segments
  progressTrack.querySelectorAll(".progress-seg").forEach((seg) => {
    seg.addEventListener("click", () => {
      const idx = Number(seg.dataset.seg);
      goToSlide(idx);
    });
  });
}

function getSlides() {
  return Array.from(viewport.querySelectorAll(".slide"));
}

function goToSlide(index) {
  const slides = getSlides();
  const total = slides.length;
  currentIndex = Math.max(0, Math.min(index, total - 1));
  elapsed = 0;

  slides.forEach((s, i) => {
    s.classList.toggle("active", i === currentIndex);
  });

  const segs = progressTrack.querySelectorAll(".progress-seg");
  segs.forEach((seg, i) => {
    const fill = seg.querySelector(".progress-fill");
    seg.classList.toggle("done", i < currentIndex);
    if (i < currentIndex) {
      fill.style.width = "100%";
    } else if (i > currentIndex) {
      fill.style.width = "0%";
    } else {
      fill.style.width = "0%";
    }
  });

  slideCounter.textContent = `${currentIndex + 1} / ${total}`;
  ambientBg.style.background = AMBIENT_THEMES[currentIndex] || AMBIENT_THEMES[0];

  playChime(currentIndex);

  // Trigger slide-specific micro-animations
  if (currentIndex === 1) animateCounters();
  if (currentIndex === 4) animateAuraBars();
  if (currentIndex === total - 1) launchConfetti();
}

function nextSlide() {
  const total = getSlides().length;
  if (currentIndex < total - 1) {
    if (isPaused && currentIndex === 0) {
      isPaused = false;
      updatePauseUI();
    }
    goToSlide(currentIndex + 1);
  }
}

function prevSlide() {
  if (currentIndex > 0) {
    goToSlide(currentIndex - 1);
  } else {
    elapsed = 0;
  }
}

function updatePauseUI() {
  pauseIcon.textContent = isPaused ? "▶" : "❚❚";
}

// Smooth number roll-up on Stats slide
function animateCounters() {
  const nums = viewport.querySelectorAll(".stat-value");
  nums.forEach((el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = `${val.toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// Aura bar fill animation
function animateAuraBars() {
  const bars = viewport.querySelectorAll(".aura-fill");
  bars.forEach((bar) => {
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      setTimeout(() => {
        bar.style.width = `${bar.dataset.pct}%`;
      }, 220);
    });
  });
}

// Subtle Web Audio chime when sound is enabled
function playChime(slideIdx) {
  if (!isSoundOn) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(notes[slideIdx % notes.length], audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.36);
  } catch {
    // Ignore audio errors if blocked
  }
}

// Lightweight Canvas Confetti
let confettiParticles = [];
let confettiRunning = false;

function launchConfetti() {
  const rect = confettiCanvas.getBoundingClientRect();
  confettiCanvas.width = rect.width * window.devicePixelRatio;
  confettiCanvas.height = rect.height * window.devicePixelRatio;
  const ctx = confettiCanvas.getContext("2d");
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);

  const colors = ["#ff4d8d", "#ffd166", "#00bbf9", "#9b5de5", "#ffffff", "#7bf1a8"];
  confettiParticles = Array.from({ length: 85 }, () => ({
    x: Math.random() * rect.width,
    y: -20 - Math.random() * 160,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 2.4,
    vy: 2.2 + Math.random() * 3.2,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 9,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 1
  }));

  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(drawConfetti);
  }
}

function drawConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  const rect = confettiCanvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);

  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > rect.height - 60) p.opacity -= 0.02;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.opacity);
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  confettiParticles = confettiParticles.filter((p) => p.opacity > 0 && p.y < rect.height + 40);
  if (confettiParticles.length > 0) {
    requestAnimationFrame(drawConfetti);
  } else {
    confettiRunning = false;
  }
}

// Story timer loop
function tick(now) {
  if (lastFrameTime !== null && !isPaused) {
    const dt = now - lastFrameTime;
    const total = getSlides().length;
    if (currentIndex < total - 1) {
      elapsed += dt;
      const pct = Math.min((elapsed / SLIDE_DURATION_MS) * 100, 100);
      const activeFill = progressTrack.querySelector(
        `.progress-seg[data-seg="${currentIndex}"] .progress-fill`
      );
      if (activeFill) activeFill.style.width = `${pct}%`;

      if (elapsed >= SLIDE_DURATION_MS) {
        goToSlide(currentIndex + 1);
      }
    } else {
      const lastFill = progressTrack.querySelector(
        `.progress-seg[data-seg="${currentIndex}"] .progress-fill`
      );
      if (lastFill) lastFill.style.width = "100%";
    }
  }
  lastFrameTime = now;
  requestAnimationFrame(tick);
}

// Controls & Gestures
function bindEvents() {
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);
  tapPrev.addEventListener("click", prevSlide);
  tapNext.addEventListener("click", nextSlide);

  pauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    updatePauseUI();
  });

  soundBtn.addEventListener("click", () => {
    isSoundOn = !isSoundOn;
    soundIcon.textContent = isSoundOn ? "🔊" : "🔇";
    if (isSoundOn) playChime(currentIndex);
  });

  closeModalBtn.addEventListener("click", () => {
    summaryModal.classList.remove("open");
    summaryModal.setAttribute("aria-hidden", "true");
  });

  summaryModal.addEventListener("click", (e) => {
    if (e.target === summaryModal) {
      summaryModal.classList.remove("open");
      summaryModal.setAttribute("aria-hidden", "true");
    }
  });

  // Keyboard support
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
    if (e.key === " ") {
      e.preventDefault();
      isPaused = !isPaused;
      updatePauseUI();
    }
    if (e.key === "Escape") {
      summaryModal.classList.remove("open");
      summaryModal.setAttribute("aria-hidden", "true");
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  viewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  viewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 45) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  });
}

// Boot
renderSlides();
bindEvents();
updatePauseUI();
goToSlide(0);
requestAnimationFrame(tick);
