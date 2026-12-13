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

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Category pools (IMG_5779 is intentionally excluded so it stays exclusive to Universe 16!)
const POOLS = {
  baby: shuffle([
    "./photos/baby/baby-01.jpg",
    "./photos/baby/baby-02.jpg",
    "./photos/baby/baby-03.avif",
    "./photos/baby/baby-04.avif",
    "./photos/baby/baby-05.avif",
    "./photos/baby/baby-06.avif"
  ]),
  russia: shuffle([
    "./photos/russia/russia-01.jpg",
    "./photos/russia/russia-02.jpg",
    "./photos/russia/russia-03.jpg",
    "./photos/russia/russia-04.jpg",
    "./photos/russia/russia-05.jpg"
  ]),
  dancing: shuffle([
    "./photos/dancing/dancing-01.jpg",
    "./photos/dancing/dancing-02.jpg",
    "./photos/dancing/dancing-03.jpg",
    "./photos/dancing/dancing-04.jpg",
    "./photos/dancing/dancing-05.jpg",
    "./photos/dancing/dancing-06.jpg",
    "./photos/dancing/dancing-07.jpg"
  ]),
  drama: shuffle([
    "./photos/drama/drama-01.jpg",
    "./photos/drama/drama-02.jpg",
    "./photos/drama/drama-03.jpg",
    "./photos/drama/drama-04.jpg",
    "./photos/drama/drama-05.jpg"
  ]),
  prefect: shuffle([
    "./photos/prefect/prefect-01.jpg",
    "./photos/prefect/prefect-02.jpg",
    "./photos/prefect/prefect-03.jpg",
    "./photos/prefect/prefect-04.jpg",
    "./photos/prefect/prefect-05.jpg",
    "./photos/prefect/prefect-06.jpg",
    "./photos/prefect/prefect-07.jpg",
    "./photos/prefect/prefect-08.jpg"
  ]),
  speaking: shuffle([
    "./photos/speaking/speaking-01.jpg",
    "./photos/speaking/speaking-02.jpg",
    "./photos/speaking/speaking-03.jpg",
    "./photos/speaking/speaking-04.jpg",
    "./photos/speaking/speaking-05.jpg",
    "./photos/speaking/speaking-06.jpg",
    "./photos/speaking/speaking-07.jpg",
    "./photos/speaking/speaking-08.jpg",
    "./photos/speaking/speaking-09.jpg",
    "./photos/speaking/speaking-10.jpg",
    "./photos/speaking/speaking-11.jpg",
    "./photos/speaking/speaking-12.jpg"
  ]),
  justHer: shuffle([
    "./photos/just-her/just-her-01.jpg",
    "./photos/just-her/just-her-02.jpg",
    "./photos/just-her/just-her-03.jpg",
    "./photos/just-her/just-her-04.jpg",
    "./photos/just-her/just-her-05.jpg",
    "./photos/just-her/just-her-06.jpg",
    "./photos/just-her/just-her-07.jpg",
    "./photos/just-her/just-her-08.jpg",
    "./photos/just-her/just-her-09.jpg",
    "./photos/just-her/just-her-10.jpg",
    "./photos/just-her/just-her-11.jpg",
    "./photos/just-her/just-her-12.jpg",
    "./photos/just-her/just-her-13.jpg",
    "./photos/just-her/just-her-14.jpg",
    "./photos/just-her/just-her-15.jpg",
    "./photos/just-her/just-her-16.jpg",
    "./photos/just-her/just-her-17.jpg",
    "./photos/just-her/just-her-18.jpg"
  ]),
  meNHer: shuffle([
    "./photos/me-n-her/me-n-her-01.jpg",
    "./photos/me-n-her/me-n-her-02.jpg",
    "./photos/me-n-her/me-n-her-03.jpg",
    "./photos/me-n-her/me-n-her-04.jpg",
    "./photos/me-n-her/me-n-her-05.jpg",
    "./photos/me-n-her/me-n-her-06.jpg",
    "./photos/me-n-her/me-n-her-07.jpg",
    "./photos/me-n-her/me-n-her-08.jpg",
    "./photos/me-n-her/me-n-her-09.jpg",
    "./photos/me-n-her/me-n-her-10.jpg",
    "./photos/me-n-her/me-n-her-11.jpg",
    "./photos/me-n-her/me-n-her-12.jpg",
    "./photos/me-n-her/me-n-her-13.jpg",
    "./photos/me-n-her/me-n-her-14.jpg",
    "./photos/me-n-her/me-n-her-15.jpg",
    "./photos/me-n-her/me-n-her-16.jpg",
    "./photos/me-n-her/me-n-her-17.jpg",
    "./photos/me-n-her/me-n-her-18.jpg",
    "./photos/me-n-her/me-n-her-19.jpg",
    "./photos/me-n-her/me-n-her-20.jpg",
    "./photos/me-n-her/me-n-her-21.jpg",
    "./photos/me-n-her/me-n-her-22.jpg",
    "./photos/me-n-her/me-n-her-23.jpg",
    "./photos/me-n-her/me-n-her-24.jpg"
  ])
};

const pick = (pool, idx) => pool[idx % pool.length];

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
  { ...BASE_PALETTES.navyWhite, id: "u1-navy-white" },           // 01: Jan 1st Cover
  { ...BASE_PALETTES.maroonBeige, id: "u2-maroon-beige" },       // 02: Baby Sashee Scrapbook
  { ...BASE_PALETTES.maroonWhite, id: "u3-maroon-white" },       // 03: Dance Champion
  { ...BASE_PALETTES.lightBlueWhite, id: "u4-lightblue-white" }, // 04: Head Prefect (Light Blue & White)
  { ...BASE_PALETTES.brownLight, id: "u5-brown-light" },         // 05: Incredible Speaker
  { ...BASE_PALETTES.pinkWhite, id: "u6-pink-white" },           // 06: Us, By The Numbers
  { ...BASE_PALETTES.maroonBlack, id: "u7-maroon-black" },       // 07: Infinite Reasons I Love You
  { ...BASE_PALETTES.oliveWhite, id: "u8-olive-white" },         // 08: 3D Poetry Book Spread
  { ...BASE_PALETTES.brownWhite, id: "u9-brown-white" },         // 09: Poetry Stats
  { ...BASE_PALETTES.maroonBeige, id: "u10-maroon-beige" },      // 10: Overflowing Heart Scales
  { ...BASE_PALETTES.lightBlueWhite, id: "u11-lightblue-white" },// 11: Little Snapshots
  { ...BASE_PALETTES.navyWhite, id: "u12-navy-white" },          // 12: Soundtrack
  { ...BASE_PALETTES.maroonWhite, id: "u13-maroon-white" },      // 13: Dream Night
  { ...BASE_PALETTES.oliveWhite, id: "u14-olive-white" },        // 14: Promises
  { ...BASE_PALETTES.pinkWhite, id: "u15-pink-white" },          // 15: Just You & Me (Our Own Little World)
  { ...BASE_PALETTES.maroonWhite, id: "u16-maroon-white" },      // 16: THE BEST MEMORY SO FAR IN OUR LIVES (IMG_5779)
  { ...BASE_PALETTES.lightBlueWhite, id: "u17-lightblue-white" } // 17: Jan 1st Happy 17th Finale
];

// Optional: paste a free Formspree / Web3Forms / Discord webhook URL here
// so Sashee's 15 lock answers are sent directly to you automatically!
export const ANSWERS_WEBHOOK_URL = null;

// Flowing background memories — freshly shuffled every visit (clickable to enlarge!)
export const BACKGROUND_FLOW_PHOTOS = shuffle([
  ...POOLS.meNHer.slice(12).map((src) => ({ src, caption: "just us ♡", date: "me & her" })),
  ...POOLS.justHer.slice(8).map((src) => ({ src, caption: "my favorite smile ♡", date: "sashee" })),
  ...POOLS.speaking.slice(4).map((src) => ({ src, caption: "the voice they listen to", date: "speaker" })),
  ...POOLS.dancing.slice(3).map((src) => ({ src, caption: "grace in motion", date: "dancer" })),
  ...POOLS.prefect.slice(6).map((src) => ({ src, caption: "our head prefect ♡", date: "364 days" })),
  ...POOLS.drama.slice(2).map((src) => ({ src, caption: "born for the stage", date: "drama" })),
  { src: pick(POOLS.baby, 0), caption: "tiny sashee ♡", date: "little sashee" },
  { src: pick(POOLS.russia, 0), caption: "russian all-star champion", date: "russia" }
]);

// 17 Secret Lock Questions for 17 Years (any answer she types unlocks — all answers are saved for Arosha!)
export const LOCK_QUESTIONS = [
  "What is the first memory of us that pops into your head?",
  "What nickname of ours makes you smile the most?",
  "What was your favorite moment we shared this year?",
  "If we could jump to any place right now, where would we go?",
  "What song instantly reminds you of us?",
  "What is one tiny thing I do that always makes you laugh?",
  "What color combo makes you feel the most like yourself?",
  "What was the hardest moment this year that you're proudest of overcoming?",
  "What is your favorite late-night call memory with me?",
  "If you could relive one day from this year, which day would it be?",
  "What is one wish you're secretly making for January 1st & Sweet 17?",
  "What's the sweetest thing you remember me telling you?",
  "How did it feel winning the Russian Christmas All-Star dancing competition?",
  "What's one word you'd use to describe your 364 days as Head Prefect?",
  "What's your favorite speech or stage moment you've ever had?",
  "What is one dream you want us to chase together next year?",
  "And finally… who is always in your corner, from universe to universe?"
];

export const WRAPPED_DATA = {
  recipientName: "Sashee",
  nickname: "babygirl",
  age: 17,
  birthdayDate: "January 1st",
  year: "2027",
  brandLabel: "jan 1st · for sashee — sweet 17",

  // Universe 1: Navy Blue & White — Jan 1st New Year's Day Birthday Cover
  cover: {
    kicker: "january 1st · 12:00 am · sweet 17",
    title: "Sashee's\nSweet 17th",
    handwritten: "while the whole world counts down to a new year, my whole world celebrates you ♡",
    note: "17 universes for your 17th birthday — every single one dressed in your favorite colors, filled with your memories, and poured with all the love I hold for you.",
    cta: "enter your 17 universes",
    heroPhoto: {
      src: pick(POOLS.justHer, 0),
      caption: "my jan 1st star ♡",
      date: "01 · 01"
    },
    miniPhoto: {
      src: pick(POOLS.meNHer, 0),
      caption: "sweet 17"
    }
  },

  // Universe 2: Maroon & Beige — Baby Sashee Scrapbook (6 Baby Photo Slots!)
  babySashee: {
    kicker: "where it all began · little sashee",
    title: "The cutest\nchapter\never written",
    handwritten: "the same little smile that still has my whole heart 17 years later ♡",
    note: "Look how far this tiny, bright-eyed little girl has come. Every adorable laugh, every chubby-cheeked smile, every tiny step led right to the extraordinary 17-year-old you are today.",
    signature: "— still my babygirl ♡",
    photos: [
      { src: pick(POOLS.baby, 0), caption: "tiny sashee ♡", date: "baby 01" },
      { src: pick(POOLS.baby, 1), caption: "cutest smile ever", date: "baby 02" },
      { src: pick(POOLS.baby, 2), caption: "little sunshine", date: "baby 03" },
      { src: pick(POOLS.baby, 3), caption: "my heart can't handle this", date: "baby 04" },
      { src: pick(POOLS.baby, 4), caption: "born iconic", date: "baby 05" },
      { src: pick(POOLS.baby, 5), caption: "from tiny to sweet 17", date: "baby 06" }
    ]
  },

  // Universe 15: Pink & White — Split Portrait + Handwritten Note
  chapterOne: {
    kicker: "chapter one",
    title: "Seventeen\nyears of\nbeing you",
    handwritten: "you make ordinary days feel like my favorite memory.",
    note: "I still catch myself smiling at the tiniest things you do — the way your eyes light up when you're excited, the sound of your laugh, and the warmth you bring into every single room.",
    signature: "— forever yours ♡",
    photos: [
      { src: "./photos/dancing/dancing-04.jpg", caption: "that smile i adore", date: "01" },
      { src: "./photos/drama/drama-03.jpg", caption: "effortlessly pretty", date: "02" }
    ]
  },

  // Universe 3: Maroon & White — How The Year Began: Russian Christmas All-Star Dance Champion
  dancing: {
    kicker: "how your year began · champion",
    title: "Russian Christmas\nAll-Star\nDance Winner",
    handwritten: "you didn't just start the year — you owned the whole stage ♡",
    note: "Before anything else this year, you stepped onto that stage with your team, poured your heart into every single step, and won the Russian Christmas All-Star Dancing Competition. Watching you dance — with that grace, fire, and effortless rhythm — is pure magic.",
    highlightStat: "1st Place · All-Star Champion",
    photos: [
      { src: pick(POOLS.russia, 0), caption: "stage spotlight ♡", date: "champion" },
      { src: pick(POOLS.russia, 1), caption: "with the winning team", date: "all-star" },
      { src: pick(POOLS.russia, 2), caption: "pure grace in motion", date: "russia 01" },
      { src: pick(POOLS.russia, 3), caption: "unmatched energy", date: "russia 02" },
      { src: pick(POOLS.russia, 4), caption: "proud of my dancer", date: "russia 03" }
    ]
  },

  // Universe 4: Light Blue & White — Head Prefect Tribute (364 Days of Resilience)
  headPrefect: {
    kicker: "364 days · head prefect",
    title: "The Most Resilient\nHead Prefect",
    handwritten: "u are the world today, and we are just ants in it ♡",
    excerpt:
      "What you did for 364 days is something no one in our school has done or could do in the near future. You had the toughest battle out of any HP — and you persisted with grace, strength, maturity, and humility, turning your year into a resounding success.",
    fullLetter: `my beloved sasheee u step out from ur role of HP this morning in a just hrs time and i want to say this while u are the of my alma matar, U ARE AMONG THE MOST RESPECTED HPs OF OUR SCHOOL IN MY VIEW POINT AND MANY OTHERS, yes u had haters but u proved them wrong, yes you had low points in your journey but you proved who U ARE, u had ppl saying various thing but U my beloved sashee U PERSISTED, i will tell u this no other HP would bared up wht happened u happened to them, trust me when i say it even methuja would be pissed at sir if sir treated him the way he treated u and would be going off and off, so wht u did for 364 days is something no one in our school have done or could be able to do in the near future, U had ppl against u in ur batch, all HPs do but u had the toughest battle out of any of them and sashee trust when u leave today as HP, U will be known as the most resilient HPs tht our school have seen, thts a guarantee. I honestly dont know how u pulled it off with all those ppl who were in ur batch honestly but u did and u made UR YEAR A RESOUNDING SUCSSES and i dont say it because i am ur man, i am saying it because i am the if not the most loyal student this school will ever get, i will say some bullshit in front of u all but even i defended U batch whenever i could, Sasheee i am so proud of my babygirl, my darling and my sashee. U are the most strongest most matured most humble girl i have ever met and will meet trust me. you had you parents love through out the path and the love of a total strange turned important, U are ur parents world, U are my world and in those both worlds and the real one, U ON TOP OF THEM. I love u a million time, a billion, a trillion thts wht normal ppl say but i love u until the sun rise from the west and set from east, until a sunflower blooms at 12am and until the moon could shine on its own. This is not much when compared ur J1s' and J2s' emotions couldnt be the same in anyway. but i need you to know tht i was with u through this and i am with u and i will be with u for the rest of my life standing by ur side support u and being there for u. U ARE THE WORLD TODAY, and we are just ants in it.

from ur lovely,
Arosha ♥️`,
    photos: [
      { src: pick(POOLS.prefect, 0), caption: "our head prefect ♡", date: "day 01" },
      { src: pick(POOLS.prefect, 1), caption: "leading with grace", date: "resilience" },
      { src: pick(POOLS.prefect, 2), caption: "standing tall", date: "strength" },
      { src: pick(POOLS.prefect, 3), caption: "respected by all", date: "364 days" },
      { src: pick(POOLS.prefect, 4), caption: "my proudest moment", date: "hp legacy" },
      { src: pick(POOLS.prefect, 5), caption: "on top of the world", date: "forever ♡" }
    ]
  },

  // Universe 5: Dark Brown & Light — Incredible Speaker Tribute
  speaker: {
    kicker: "poise · confidence · grace",
    title: "The Voice That\nHolds Every\nRoom Still",
    handwritten: "when you hold a microphone, the whole hall listens ♡",
    note: "Whether you're speaking in front of the entire school or sharing a quiet thought, you have a rare gift with words. Effortlessly articulate, calm under pressure, and deeply inspiring — watching you speak with such grace makes me prouder than words can say.",
    badge: "Effortless Eloquence & Poise",
    photos: [
      { src: pick(POOLS.speaking, 0), caption: "at the podium ♡", date: "speaker 01" },
      { src: pick(POOLS.speaking, 1), caption: "grace under the lights", date: "speaker 02" },
      { src: pick(POOLS.speaking, 2), caption: "born to lead", date: "speaker 03" },
      { src: pick(POOLS.speaking, 3), caption: "so proud of you", date: "speaker 04" }
    ]
  },

  // Universe 8: Dark Brown & Light — Poetry Stats + Polaroids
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
      { src: pick(POOLS.dancing, 0), caption: "my muse ♡" },
      { src: pick(POOLS.dancing, 1), caption: "the angel in my life" },
      { src: pick(POOLS.dancing, 2), caption: "my whole heart" }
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
      { src: pick(POOLS.meNHer, 1), caption: "late-night calls ♡", date: "always" },
      { src: pick(POOLS.meNHer, 2), caption: "growing together", date: "forever" }
    ]
  },

  // Universe 5: Maroon & Black — Infinite Things I Love About My Babygirl
  infiniteLove: {
    kicker: "an endless list",
    title: "Things I love\nabout my\nbabygirl",
    handwritten: "scroll as far as you want — there are a million unique reasons and counting ♡",
    photos: [
      { src: pick(POOLS.justHer, 1), caption: "every little thing" },
      { src: pick(POOLS.justHer, 2), caption: "my favorite person" }
    ]
  },

  // Universe 6: Olive Green & White — 3D Poetry Book Spread
  memories: {
    photos: [
      { src: pick(POOLS.justHer, 3), caption: "the angel in my life ♡", date: "keepsake" }
    ]
  },

  // Universe 7: Dark Brown & Light — 4-Photo Collage + Love Note
  gallery: {
    kicker: "little snapshots",
    title: "My favorite\nversions of you",
    handwritten: "i could look at your pictures all day and still not get enough ♡",
    note: "Candid, dressed up, sleepy, laughing — every single version of you is my favorite.",
    photos: [
      { src: pick(POOLS.justHer, 4), caption: "cutest laugh", date: "memory 01" },
      { src: pick(POOLS.justHer, 5), caption: "prettiest eyes", date: "memory 02" },
      { src: pick(POOLS.justHer, 6), caption: "golden hour you", date: "memory 03" },
      { src: pick(POOLS.justHer, 7), caption: "my babygirl", date: "memory 04" }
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
      { src: pick(POOLS.drama, 0), caption: "warmest soul" },
      { src: pick(POOLS.drama, 1), caption: "effortless grace" }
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

  // Universe 12: Navy Blue & White — Soundtrack + Photo Split (Her #1 Favorite: Naadagam Geeya!)
  soundtrack: {
    kicker: "her #1 favorite · our soundtrack",
    title: "Naadagam\nGeeya",
    handwritten: "your all-time favorite — and every song that feels like us ♡",
    songTitle: "Naadagam Geeya (නාඩගම් ගීය)",
    artist: "Ridma Weerawardena ft. Charitha Attalage",
    quote: "“Every note feels like a memory of you — tap any track below to jump straight to its best part.”",
    albumPhoto: {
      src: pick(POOLS.meNHer, 3),
      caption: "her favorite song ♡"
    },
    sidePhoto: {
      src: pick(POOLS.meNHer, 4),
      caption: "on repeat forever"
    }
  },

  // Universe 11: Maroon & Beige — Dream Night & Sunset Memories (4 more photo slots)
  dreamNight: {
    kicker: "under the endless sky",
    title: "A dream night\nwith you",
    handwritten: "“the two brightest stars are right beside me.”",
    note: "Talking about how the moon softly shines, how the beach waves are born to die — and how my love towards you never dies. Every moment under the endless sky is mine when you are by my side.",
    photos: [
      { src: pick(POOLS.meNHer, 5), caption: "under the stars", date: "dream 01" },
      { src: pick(POOLS.meNHer, 6), caption: "sunset glow", date: "dream 02" },
      { src: pick(POOLS.meNHer, 7), caption: "by the sea", date: "dream 03" },
      { src: pick(POOLS.meNHer, 8), caption: "just you & me", date: "dream 04" }
    ]
  },

  // Universe 15: Pink & White — Just You & Me (Our Own Little World)
  ourWorld: {
    kicker: "just you & me · our little world",
    title: "My favorite\nplace in\nevery universe",
    handwritten: "no crowd, no noise — just my babygirl and me ♡",
    note: "This entire Sweet 17th is just from me to you. Every color, every poem, every song, every little heart on this screen was placed here with only one person in mind — my Sashee.",
    signature: "— always yours, Arosha ♡",
    photos: [
      { src: null, caption: "just us ♡", date: "us 01" },
      { src: null, caption: "my safe place", date: "us 02" },
      { src: null, caption: "favorite moments", date: "us 03" },
      { src: null, caption: "forever & always", date: "us 04" }
    ]
  },

  // Universe 16: Maroon & White — THE BEST MEMORY SO FAR IN OUR LIVES (IMG_5779)
  bestMemory: {
    kicker: "core memory · forever framed",
    title: "THE BEST MEMORY\nSO FAR IN\nOUR LIVES",
    handwritten: "if i could freeze one single moment in time forever, it would be this one ♡",
    note: "Every laugh, every heartbeat, every second of this memory still feels like pure magic — and it's only the beginning of all the best memories waiting for us.",
    photo: {
      src: "./photos/me-n-her/best-memory-5779.jpg",
      caption: "the best memory so far ♡",
      date: "forever ours"
    }
  },

  // Universe 17: Light Blue & White — Jan 1st Finale Letter + Mix of Newly Converted Photos
  finale: {
    kicker: "january 1st · happy 17th birthday",
    title: "To my dearest\nSashee ♡",
    handwritten: "happy new year & happy sweet seventeen, my babygirl.",
    letter:
      "Happy 17th birthday, my love. While the whole world celebrates the start of a new year on January 1st, my whole world celebrates the day you were born. Watching you grow into the kind, resilient, radiant person you are is my favorite thing in this world. From universe to universe, my universe is always my Sashee.",
    signature: "All my love, always — Arosha ♡",
    photos: [
      { src: pick(POOLS.meNHer, 9), caption: "forever" },
      { src: pick(POOLS.meNHer, 10), caption: "my" },
      { src: pick(POOLS.meNHer, 11), caption: "favorite" },
      { src: pick(POOLS.meNHer, 12), caption: "girl ♡" }
    ]
  }
};
