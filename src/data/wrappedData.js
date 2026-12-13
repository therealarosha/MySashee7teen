/**
 * Sashee's Sweet 17th — 12 Universes in Her Favorite 2-Tone Palettes
 * ------------------------------------------------------------------
 * Palette order:
 * 1. Navy Blue & White
 * 2. Maroon & Beige
 * 3. Maroon & White
 * 4. Pink & White
 * 5. Maroon & Black
 * 6. Olive Green & White
 * 7. Dark Brown & Light
 * 8. Dark Brown & White
 * 9. Light Blue & White
 * 10. Navy Blue & White
 * 11. Maroon & Beige
 * 12. Light Blue & White
 */

import { POEM_STATS } from "./poems.js";

const BASE_PALETTES = {
  navyWhite: {
    id: "navy-white",
    name: "Navy Blue & White",
    bg: "#15233E",
    ink: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.72)",
    surface: "rgba(255, 255, 255, 0.08)",
    border: "rgba(255, 255, 255, 0.22)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#15233E",
    heart: "rgba(255, 255, 255, 0.22)"
  },
  maroonBeige: {
    id: "maroon-beige",
    name: "Maroon & Beige",
    bg: "#EFE3D3",
    ink: "#5C1624",
    muted: "rgba(92, 22, 36, 0.72)",
    surface: "rgba(92, 22, 36, 0.06)",
    border: "rgba(92, 22, 36, 0.22)",
    polaroidBg: "#FBF6EE",
    polaroidInk: "#5C1624",
    heart: "rgba(92, 22, 36, 0.16)"
  },
  maroonWhite: {
    id: "maroon-white",
    name: "Maroon & White",
    bg: "#5E1523",
    ink: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.74)",
    surface: "rgba(255, 255, 255, 0.09)",
    border: "rgba(255, 255, 255, 0.24)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#5E1523",
    heart: "rgba(255, 255, 255, 0.2)"
  },
  pinkWhite: {
    id: "pink-white",
    name: "Pink & White",
    bg: "#FDF2F5",
    ink: "#B85D78",
    muted: "rgba(184, 93, 120, 0.74)",
    surface: "rgba(184, 93, 120, 0.07)",
    border: "rgba(184, 93, 120, 0.24)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#B85D78",
    heart: "rgba(184, 93, 120, 0.18)"
  },
  maroonBlack: {
    id: "maroon-black",
    name: "Maroon & Black",
    bg: "#120B0D",
    ink: "#C95B6E",
    muted: "rgba(201, 91, 110, 0.78)",
    surface: "rgba(122, 27, 45, 0.26)",
    border: "rgba(201, 91, 110, 0.34)",
    polaroidBg: "#5B1624",
    polaroidInk: "#120B0D",
    heart: "rgba(165, 47, 69, 0.28)"
  },
  oliveWhite: {
    id: "olive-white",
    name: "Olive Green & White",
    bg: "#4A553A",
    ink: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.74)",
    surface: "rgba(255, 255, 255, 0.09)",
    border: "rgba(255, 255, 255, 0.24)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#4A553A",
    heart: "rgba(255, 255, 255, 0.2)"
  },
  brownLight: {
    id: "brown-light",
    name: "Dark Brown & Light",
    bg: "#F4EBE0",
    ink: "#3E281C",
    muted: "rgba(62, 40, 28, 0.72)",
    surface: "rgba(62, 40, 28, 0.06)",
    border: "rgba(62, 40, 28, 0.22)",
    polaroidBg: "#FFFDF9",
    polaroidInk: "#3E281C",
    heart: "rgba(62, 40, 28, 0.15)"
  },
  brownWhite: {
    id: "brown-white",
    name: "Dark Brown & White",
    bg: "#3B241A",
    ink: "#FFFFFF",
    muted: "rgba(255, 255, 255, 0.74)",
    surface: "rgba(255, 255, 255, 0.08)",
    border: "rgba(255, 255, 255, 0.24)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#3B241A",
    heart: "rgba(255, 255, 255, 0.2)"
  },
  lightBlueWhite: {
    id: "lightblue-white",
    name: "Light Blue & White",
    bg: "#EDF5FA",
    ink: "#4A789C",
    muted: "rgba(74, 120, 156, 0.76)",
    surface: "rgba(74, 120, 156, 0.08)",
    border: "rgba(74, 120, 156, 0.24)",
    polaroidBg: "#FFFFFF",
    polaroidInk: "#4A789C",
    heart: "rgba(74, 120, 156, 0.18)"
  }
};

export const SLIDE_THEMES = [
  { ...BASE_PALETTES.navyWhite, id: "u1-navy-white" },
  { ...BASE_PALETTES.maroonBeige, id: "u2-maroon-beige" },
  { ...BASE_PALETTES.maroonWhite, id: "u3-maroon-white" },
  { ...BASE_PALETTES.pinkWhite, id: "u4-pink-white" },
  { ...BASE_PALETTES.maroonBlack, id: "u5-maroon-black" },
  { ...BASE_PALETTES.oliveWhite, id: "u6-olive-white" },
  { ...BASE_PALETTES.brownLight, id: "u7-brown-light" },
  { ...BASE_PALETTES.brownWhite, id: "u8-brown-white" },
  { ...BASE_PALETTES.lightBlueWhite, id: "u9-lightblue-white" },
  { ...BASE_PALETTES.navyWhite, id: "u10-navy-white" },
  { ...BASE_PALETTES.maroonBeige, id: "u11-maroon-beige" },
  { ...BASE_PALETTES.lightBlueWhite, id: "u12-lightblue-white" }
];

export const WRAPPED_DATA = {
  recipientName: "Sashee",
  nickname: "babygirl",
  age: 17,
  year: "2026",
  brandLabel: "for sashee — sweet 17",

  // Universe 1: Navy Blue & White — Cover Split
  cover: {
    kicker: "made with all my love",
    title: "Sashee's\nSweet 17th",
    handwritten: "from universe to universe, my universe is always my Sashee ♡",
    note: "Every universe here is dressed in your favorite colors, filled with my favorite memories of you, and wrapped with all the love I hold for you.",
    cta: "enter our universes",
    heroPhoto: {
      src: null,
      caption: "my favorite girl ♡",
      date: "sweet 17"
    },
    miniPhoto: {
      src: null,
      caption: "always glowing"
    }
  },

  // Universe 2: Maroon & Beige — Split Portrait + Handwritten Note
  chapterOne: {
    kicker: "chapter one",
    title: "Seventeen\nyears of\nbeing you",
    handwritten: "you make ordinary days feel like my favorite memory.",
    note: "I still catch myself smiling at the tiniest things you do — the way your eyes light up when you're excited, the sound of your laugh, and the warmth you bring into every single room.",
    signature: "— forever yours ♡",
    photos: [
      { src: null, caption: "that smile i adore", date: "01" },
      { src: null, caption: "effortlessly pretty", date: "02" }
    ]
  },

  // Universe 3: Maroon & White — Poetry Stats + Polaroids
  stats: {
    kicker: "words written for you",
    title: "Every poem\npoured from\nmy heart",
    handwritten: "every single poem, every single line, written with you in my heart ♡",
    items: [
      { value: POEM_STATS.totalPoems, suffix: "", label: "poems written for you" },
      { value: POEM_STATS.totalLines, suffix: "", label: "lines poured from my heart" },
      { value: POEM_STATS.totalWords, suffix: "", label: "words just for my angel" },
      { value: 17, suffix: "", label: "beautiful years of sashee" }
    ],
    photos: [
      { src: null, caption: "my muse ♡" },
      { src: null, caption: "the angel in my life" },
      { src: null, caption: "my whole heart" }
    ]
  },

  // Universe 4: Pink & White — Us Stats (Calls, Texting, Arguments)
  usStats: {
    kicker: "us, by the numbers",
    title: "Time stops\nwhen it's\nyou and me",
    handwritten: "no clock could ever measure what we share ♡",
    cards: [
      {
        label: "Number of hours on calls",
        display: "∞",
        answer: "Who counts when the world stops when you are with me."
      },
      {
        label: "Time spent texting",
        display: "∞",
        answer: "We don't have to care — we have lifetimes beyond time to spend forever."
      },
      {
        label: "Number of times we argued",
        display: "1,000,000",
        answer: "A million times — with a million times improving ourselves."
      }
    ],
    photos: [
      { src: null, caption: "late-night calls ♡", date: "always" },
      { src: null, caption: "growing together", date: "forever" }
    ]
  },

  // Universe 5: Maroon & Black — Infinite Things I Love About My Babygirl
  infiniteLove: {
    kicker: "an endless list",
    title: "Things I love\nabout my\nbabygirl",
    handwritten: "scroll as far as you want — there are a million unique reasons and counting ♡",
    photos: [
      { src: null, caption: "every little thing" },
      { src: null, caption: "my favorite person" }
    ]
  },

  // Universe 6: Olive Green & White — 3D Poetry Book Spread
  memories: {
    photos: [
      { src: null, caption: "the angel in my life ♡", date: "keepsake" }
    ]
  },

  // Universe 7: Dark Brown & Light — 4-Photo Collage + Love Note
  gallery: {
    kicker: "little snapshots",
    title: "My favorite\nversions of you",
    handwritten: "i could look at your pictures all day and still not get enough ♡",
    note: "Candid, dressed up, sleepy, laughing — every single version of you is my favorite.",
    photos: [
      { src: null, caption: "cutest laugh", date: "memory 01" },
      { src: null, caption: "prettiest eyes", date: "memory 02" },
      { src: null, caption: "golden hour you", date: "memory 03" },
      { src: null, caption: "my babygirl", date: "memory 04" }
    ]
  },

  // Universe 8: Dark Brown & White — Overflowing Heart Scales (100% -> ∞ beyond screen)
  essence: {
    kicker: "off every chart",
    title: "What makes\nyou, you",
    handwritten: "no scale on earth could ever stop at 100% for you ♡",
    note: "Soft, graceful, warm, and completely one of a kind. Every single thing about you breaks past every limit.",
    traits: [
      { label: "Warmth & kindness" },
      { label: "Effortless grace" },
      { label: "How much you mean to me" },
      { label: "My love for my babygirl" }
    ],
    photos: [
      { src: null, caption: "warmest soul" },
      { src: null, caption: "effortless grace" }
    ]
  },

  // Universe 9: Light Blue & White — Promises to My Babygirl
  promises: {
    kicker: "my promises to you",
    title: "Always in\nyour corner",
    handwritten: "i would never ask you to change — i will always see you for who you are ♡",
    items: [
      "To always listen to your whole day until the night gets old",
      "To love your flaws like the Lily of the Valley, and never dim your shine",
      "To keep improving ourselves together, a million times over",
      "To be your dawn after every dark night, in every single universe"
    ],
    photos: [
      { src: null, caption: "always here", date: "promise 01" },
      { src: null, caption: "forever yours", date: "promise 02" },
      { src: null, caption: "my angel", date: "promise 03" }
    ]
  },

  // Universe 10: Navy Blue & White — Soundtrack + Photo Split
  soundtrack: {
    kicker: "our soundtrack",
    title: "The song that\nreminds me\nof you",
    handwritten: "every time it plays, i think of your smile ♡",
    songTitle: "Your Favorite Song Here",
    artist: "Artist Name — Sweet 17 Edition",
    quote: "“Every little lyric feels like it was written about the way you make my heart feel.”",
    albumPhoto: {
      src: null,
      caption: "on repeat forever"
    },
    sidePhoto: {
      src: null,
      caption: "my favorite memory"
    }
  },

  // Universe 11: Maroon & Beige — Dream Night & Sunset Memories (4 more photo slots)
  dreamNight: {
    kicker: "under the endless sky",
    title: "A dream night\nwith you",
    handwritten: "“the two brightest stars are right beside me.”",
    note: "Talking about how the moon softly shines, how the beach waves are born to die — and how my love towards you never dies. Every moment under the endless sky is mine when you are by my side.",
    photos: [
      { src: null, caption: "under the stars", date: "dream 01" },
      { src: null, caption: "sunset glow", date: "dream 02" },
      { src: null, caption: "by the sea", date: "dream 03" },
      { src: null, caption: "just you & me", date: "dream 04" }
    ]
  },

  // Universe 12: Light Blue & White — Finale Letter + 4-Photo Strip
  finale: {
    kicker: "happy 17th birthday",
    title: "To my dearest\nSashee ♡",
    handwritten: "happy sweet seventeen, my babygirl.",
    letter:
      "Happy 17th birthday, my love. Watching you grow into the kind, beautiful, radiant person you are is my favorite thing in this world. I hope this year wraps you in gentle mornings, loud laughs, big dreams coming true, and endless happiness. From universe to universe, my universe is always my Sashee.",
    signature: "All my love, always ♡",
    photos: [
      { src: null, caption: "forever" },
      { src: null, caption: "my" },
      { src: null, caption: "favorite" },
      { src: null, caption: "girl ♡" }
    ]
  }
};
