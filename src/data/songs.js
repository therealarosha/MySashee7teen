/**
 * Sashee's Sweet 17th Soundtrack
 * Each song cues directly into its best part (`startTime` in seconds)
 * with a gentle fade-in and cross-fade between universes.
 */
export const SONGS = [
  {
    id: "naadagam-geeya",
    title: "Naadagam Geeya (නාඩගම් ගීය)",
    shortTitle: "Naadagam Geeya",
    artist: "Ridma Weerawardena ft. Charitha Attalage",
    src: "./audio/naadagam-geeya.mp3",
    startTime: 52, // Best part / iconic chorus
    isFavorite: true
  },
  {
    id: "sandawathiye",
    title: "Sandawathiye (සඳවතියේ)",
    shortTitle: "Sandawathiye",
    artist: "Ridma Weerawardena & Charitha Attalage",
    src: "./audio/sandawathiye.mp3",
    startTime: 58
  },
  {
    id: "pandama",
    title: "Pandama (පන්දම)",
    shortTitle: "Pandama",
    artist: "Dhanith Sri",
    src: "./audio/pandama.mp3",
    startTime: 55
  },
  {
    id: "kuweni",
    title: "Kuweni (කුවේණී)",
    shortTitle: "Kuweni",
    artist: "Ridma Weerawardena ft. Dinupa Kodagoda & Charitha Attalage",
    src: "./audio/kuweni.mp3",
    startTime: 62
  },
  {
    id: "datha-dara",
    title: "Dátha Dara (දෑත දරා)",
    shortTitle: "Dátha Dara",
    artist: "Ridma Weerawardena, Dhanith Sri & Friends",
    src: "./audio/datha-dara.mp3",
    startTime: 42
  }
];

/**
 * Maps each of the 17 universes (index 0..16) to a song ID
 * so every song plays across her journey, bookended by her #1 favorite!
 */
export const UNIVERSE_SONG_MAP = [
  "naadagam-geeya", // U01: Jan 1st Cover (Her #1 Favorite)
  "sandawathiye",   // U02: Baby Sashee Scrapbook
  "datha-dara",     // U03: Russian Christmas All-Star Dance Champion
  "datha-dara",     // U04: Head Prefect (364 Days of Resilience)
  "pandama",        // U05: Incredible Speaker
  "sandawathiye",   // U06: Us, By The Numbers
  "naadagam-geeya", // U07: Infinite Reasons I Love My Babygirl
  "kuweni",         // U08: 3D Poetry Book Spread
  "kuweni",         // U09: Poetry Stats
  "pandama",        // U10: Overflowing Heart Scales
  "sandawathiye",   // U11: Little Snapshots
  "naadagam-geeya", // U12: Our Soundtrack (Her #1 Favorite)
  "kuweni",         // U13: A Dream Night With You
  "pandama",        // U14: My Promises to You
  "datha-dara",     // U15: Just You & Me (Our Own Little World)
  "sandawathiye",   // U16: Seventeen Years of Being You
  "naadagam-geeya"  // U17: Jan 1st Happy 17th Finale (Her #1 Favorite)
];

export function getSongById(id) {
  return SONGS.find((s) => s.id === id) || SONGS[0];
}
