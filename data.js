/**
 * Sashee's Sweet 17th Wrapped — Content & Customization Config
 * ------------------------------------------------------------
 * Swap in real photos (drop them in ./assets/photos/) and update
 * any text, dates, songs, or stats below!
 */
window.WRAPPED_DATA = {
  recipientName: "Sashee",
  nickname: "Babybo",
  age: 17,
  year: "2026",
  subtitle: "SWEET 17TH WRAPPED",

  // Slide 1: Cover
  cover: {
    badge: "2009 — 2026 EDITION",
    headline: "Sashee's\nSweet 17th\nWrapped",
    tagline: "17 years of main-character energy, unforgettable memories & endless smiles.",
    cta: "Tap to unwrap"
  },

  // Slide 2: Life in Numbers
  stats: {
    eyebrow: "BY THE NUMBERS",
    headline: "17 years looks\ngood on you.",
    items: [
      { value: 17, suffix: "", label: "Iconic Years" },
      { value: 6209, suffix: "+", label: "Days Making Life Brighter" },
      { value: 149016, suffix: "", label: "Hours of Pure Magic" },
      { value: 100, suffix: "%", label: "Irreplaceable" }
    ],
    footnote: "And somehow you keep getting even more amazing every single year."
  },

  // Slide 3: Top Moments (Photo Polaroids)
  // Replace `image: null` with `"./assets/photos/moment1.jpg"` when ready!
  moments: {
    eyebrow: "YOUR CORE MEMORIES",
    headline: "The moments\nwe replay\non loop.",
    cards: [
      {
        image: null,
        placeholderGradient: "linear-gradient(135deg, #ff6b9d 0%, #ffc371 100%)",
        emoji: "✨",
        date: "MEMORY #01",
        caption: "That smile that lights up the whole room"
      },
      {
        image: null,
        placeholderGradient: "linear-gradient(135deg, #7f5af0 0%, #2cb67d 100%)",
        emoji: "🌙",
        date: "MEMORY #02",
        caption: "Late-night laughs we’ll never forget"
      },
      {
        image: null,
        placeholderGradient: "linear-gradient(135deg, #ff5470 0%, #8e2de2 100%)",
        emoji: "🎀",
        date: "MEMORY #03",
        caption: "Effortlessly stealing the spotlight"
      }
    ]
  },

  // Slide 4: Top 5 Things We Love About You (Spotify Top 5 Songs layout)
  topFive: {
    eyebrow: "TOP 5 REASONS",
    headline: "Why everyone\nadores you",
    tracks: [
      {
        rank: 1,
        title: "Your Golden Heart",
        subtitle: "Always caring, always real",
        duration: "∞:∞",
        color: "#ff5c8a",
        icon: "💖"
      },
      {
        rank: 2,
        title: "Contagious Laugh",
        subtitle: "Instant mood booster",
        duration: "17:00",
        color: "#ffbe0b",
        icon: "✨"
      },
      {
        rank: 3,
        title: "Unmatched Aesthetic",
        subtitle: "Serving looks effortlessly",
        duration: "10:10",
        color: "#8338ec",
        icon: "🦋"
      },
      {
        rank: 4,
        title: "Chaotic Good Energy",
        subtitle: "Never a dull moment",
        duration: "24:07",
        color: "#3a86ff",
        icon: "⚡"
      },
      {
        rank: 5,
        title: "Being 100% You",
        subtitle: "Our favorite person ever",
        duration: "FOREVER",
        color: "#fb5607",
        icon: "🌸"
      }
    ]
  },

  // Slide 5: Sashee's Aura (Spotify Audio Aura)
  aura: {
    eyebrow: "YOUR SWEET 17 AURA",
    headline: "Radiant &\nUnstoppable",
    description: "Your aura blends warm sunset pink with electric violet — equal parts gentle soul and main-character confidence.",
    traits: [
      { label: "Main Character Energy", pct: 40, color: "#ff4d8d" },
      { label: "Sweetest Soul", pct: 30, color: "#ffd166" },
      { label: "Pure Chaos & Fun", pct: 20, color: "#9b5de5" },
      { label: "Iconic Style", pct: 10, color: "#00bbf9" }
    ]
  },

  // Slide 6: Soundtrack of Sashee
  soundtrack: {
    eyebrow: "ON REPEAT",
    headline: "Your Sweet 17\nAnthem",
    songTitle: "Dancing Queen (Sashee's Version)",
    artist: "Young & Sweet, Only 17",
    albumImage: null, // e.g. "./assets/photos/cover.jpg"
    audioSrc: null,   // e.g. "./assets/audio/song.mp3"
    playCount: "1,717 plays",
    quote: "“Every moment with you feels like the best part of a favorite song.”"
  },

  // Slide 7: Birthday Letter & Finale
  finale: {
    eyebrow: "HAPPY 17TH BIRTHDAY",
    headline: "To my favorite\nperson, Sashee",
    message:
      "Happy 17th birthday, babybo! Watching you grow into the incredible, radiant person you are today is the greatest gift. Here’s to a year full of big dreams, loud laughs, and memories we’ll treasure forever. You deserve the whole world and more.",
    signature: "With all my love 💕",
    summaryTags: ["Sweet 17", "100% Iconic", "Main Character", "Forever Loved"]
  }
};
