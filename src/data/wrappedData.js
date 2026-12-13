/**
 * Sashee's Sweet 17th — Full-Screen 2-Tone Editorial Keepsake
 * -----------------------------------------------------------
 * 9 pages rotating through Sashee's favorite 2-tone color combos:
 * 1. Navy Blue & White
 * 2. Maroon & Beige
 * 3. Maroon & White
 * 4. Pink & White
 * 5. Maroon & Black
 * 6. Olive Green & White
 * 7. Dark Brown & Light
 * 8. Dark Brown & White
 * 9. Light Blue & White
 *
 * Drop all real photos in /public/photos/ and update the `src` fields below.
 */

import { POEM_STATS } from "./poems.js";

export const SLIDE_THEMES = [
  {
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
  {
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
  {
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
  {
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
  {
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
  {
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
  {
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
  {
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
  {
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
];

export const WRAPPED_DATA = {
  recipientName: "Sashee",
  nickname: "babygirl",
  age: 17,
  year: "2026",
  brandLabel: "for sashee — sweet 17",

  // Slide 1: Navy Blue & White — Cover Split
  cover: {
    kicker: "made with all my love",
    title: "Sashee's\nSweet 17th",
    handwritten: "a little corner of the internet, just for my babygirl ♡",
    note: "Every page here is dressed in your favorite colors, filled with my favorite memories of you, and wrapped with all the love I hold for you.",
    cta: "open your gift",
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

  // Slide 2: Maroon & Beige — Split Portrait + Handwritten Love Note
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

  // Slide 3: Maroon & White — By The Numbers (including real Poetry Stats!) + Polaroids
  stats: {
    kicker: "by the numbers",
    title: "Words & moments\nwritten for you",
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

  // Slide 4: Pink & White — Photo Gallery + Love Note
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

  // Slide 5: Maroon & Black — 5 Things I Adore About You
  reasons: {
    kicker: "five little truths",
    title: "Things I love\nmost about you",
    handwritten: "(honestly this list could go on forever)",
    items: [
      { num: "01", title: "Your gentle heart", detail: "the way you care so deeply for the people you love" },
      { num: "02", title: "Your laugh", detail: "my absolute favorite sound in the entire world" },
      { num: "03", title: "Your effortless style", detail: "minimal, graceful, always unmistakably you" },
      { num: "04", title: "Our quiet moments", detail: "even doing nothing feels special with you" },
      { num: "05", title: "Just being you", detail: "never change a single thing, babygirl" }
    ],
    photos: [
      { src: null, caption: "always stunning ♡" },
      { src: null, caption: "my favorite person" }
    ]
  },

  // Slide 6: Olive Green & White — Core Memories Split
  memories: {
    kicker: "kept close",
    title: "Moments I\nreplay in\nmy head",
    handwritten: "if i could bottle time, i'd keep these forever.",
    note: "Every photo here holds a tiny piece of why this past year meant so much to me. Thank you for letting me be part of your story.",
    photos: [
      { src: null, caption: "unforgettable day", date: "keepsake 01" },
      { src: null, caption: "still makes me smile", date: "keepsake 02" },
      { src: null, caption: "wish we could go back", date: "keepsake 03" }
    ]
  },

  // Slide 7: Dark Brown & Light — Her Essence / Little Details
  essence: {
    kicker: "your essence",
    title: "What makes\nyou, you",
    handwritten: "soft, graceful, warm, and completely one of a kind ♡",
    note: "You have this quiet magic about you — calm yet radiant, sweet yet strong. Being around you feels like home.",
    traits: [
      { label: "Warmth & kindness", pct: 40 },
      { label: "Effortless grace", pct: 25 },
      { label: "Playful sweetness", pct: 20 },
      { label: "Pure magic", pct: 15 }
    ],
    photos: [
      { src: null, caption: "warmest soul" },
      { src: null, caption: "effortless grace" }
    ]
  },

  // Slide 8: Dark Brown & White — Soundtrack + Photo Split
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

  // Slide 9: Light Blue & White — Final Birthday Letter & Photo Strip
  finale: {
    kicker: "happy 17th birthday",
    title: "To my dearest\nSashee ♡",
    handwritten: "happy sweet seventeen, my babygirl.",
    letter:
      "Happy 17th birthday, my love. Watching you grow into the kind, beautiful, radiant person you are is my favorite thing in this world. I hope this year wraps you in gentle mornings, loud laughs, big dreams coming true, and endless happiness. No matter how many years pass, you will always have my whole heart.",
    signature: "All my love, always ♡",
    photos: [
      { src: null, caption: "forever" },
      { src: null, caption: "my" },
      { src: null, caption: "favorite" },
      { src: null, caption: "girl ♡" }
    ]
  }
};
