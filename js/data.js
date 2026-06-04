// ============================================================
//  DATA.JS  — All shows & movies
//  Videos: royalty-free sample MP4s (work locally, no server)
// ============================================================

const VIDEOS = {
  v1: "videos/gauri.mp4",
  v2: "videos/shreya.mp4",
  v3: "videos/fest.mp4",
  v4: "videos/v3s.mp4",
  v5: "videos/birthdays.mp4",
  v6: "videos/qutab minar.mp4",
  v7: "videos/karkarduma.mp4",
  v8: "videos/PG.mp4",
  v9: "videos/PS.mp4",
  v10:"videos/SG.mp4",
  v11:"videos/vinayak.mp4",
  v12:"videos/parth.mp4",
  v13:"videos/VG.mp4",
  v14:"videos/VP.mp4",
  v15:"videos/VS.mp4",
  v16:"videos/shreya.mp4"
};

// Gradient poster colors (used when no image is provided)
const GRADIENTS = [
  "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
  "linear-gradient(135deg,#2d0016,#6a0032,#c20049)",
  "linear-gradient(135deg,#0d2137,#0a3d62,#1289A7)",
  "linear-gradient(135deg,#1b1b00,#3d3d00,#7a7a00)",
  "linear-gradient(135deg,#1a0033,#3d0075,#6a00ad)",
  "linear-gradient(135deg,#001a33,#003366,#0066cc)",
  "linear-gradient(135deg,#330000,#660000,#cc0000)",
  "linear-gradient(135deg,#002200,#005500,#009900)",
  "linear-gradient(135deg,#1a0a00,#4d2800,#994d00)",
  "linear-gradient(135deg,#00001a,#000066,#0000cc)",
  "linear-gradient(135deg,#1a001a,#550055,#990099)",
  "linear-gradient(135deg,#001a1a,#005555,#009999)",
];

// ============================================================
//  SHOW DATABASE
// ============================================================
const ALL_SHOWS = [
  // ── FEATURED (used in hero) ─────────────────────────────
  {
    id: 1, title: "First Fest", year: "2025-wdk", rating: "TV-18",
    seasons: "0 Seasons", match: "100%", category: "trending",
    tags: ["CRAZYY","DANCYY","FUNN"],
    desc: "When a group of friends discovers WOWW!inko toh raat ko late bahar rehne ki permission mil gyi",
    video: VIDEOS.v3, gradient: GRADIENTS[0],
    icon: "👾", episodes: [
      {ep:"S1 E1","title":"Kaise pahuche NSUT sab sath","dur":"0m"},
      {ep:"S1 E2","title":"nache kude aish ki","dur":"51m"},
      {ep:"S1 E3","title":"Ghar aa gaye","dur":"48m"},
    ]
  },
  {
    id: 2, title: "V3S", year: "patani kabse", rating: "TV-MA",
    seasons: "0 Seasons", match: "99%", category: "trending",
    tags: ["patani","kyu","jate"],
    desc: "A group of friends discovers a magical V3S jisme ye log hamesha pahuch jaate and hamesha inka last option rehta",
    video: VIDEOS.v4, gradient: GRADIENTS[1],
    icon: "⚗️", episodes: [
      {ep:"S1 E1","title":"DAV se shuruat huyi","dur":"58m"},
      {ep:"S1 E2","title":"DAV ke baad bhi chali","dur":"48m"},
      {ep:"S1 E3","title":"ajeevan chalti rahegi...","dur":"48m"},
    ]
  },
  {
    id: 3, title: "Birthdays", year: "2026", rating: "TV-MA",
    seasons: "0 Seasons", match: "96%", category: "trending",
    tags: ["birthdays","crazy","fun"],
    desc: "a group of friends randomly organize their birthdays jaise wo kitne cool hai chiii",
    video: VIDEOS.v5, gradient: GRADIENTS[2],
    icon: "🌀", episodes: [
      {ep:"S1 E1","title":"Gauri ka bday","dur":"51m"},
      {ep:"S1 E2","title":"Shreya ka bday","dur":"53m"},
      {ep:"S1 E3","title":"Parth ka bday","dur":"55m"},
    ]
  },
  {
    id: 4, title: "Qutab minar trip", year: "2026", rating: "TV-MA",
    seasons: "0 Seasons", match: "91%", category: "trending",
    tags: ["CRAZZYY","FUN","WOW"],
    desc: "When a group of friends discover woww!! ye log v3s and karkarduma se bhi bahar ja sakte.",
    video: VIDEOS.v6, gradient: GRADIENTS[3],
    icon: "⚔️", episodes: [
      {ep:"S1 E1","title":"LADAI LADAIII","dur":"61m"},
      {ep:"S1 E2","title":"safar","dur":"55m"},
      {ep:"S1 E3","title":"PAHUCH GAYE","dur":"57m"},
    ]
  },
  {
    id: 5, title: "karkarduma", year: "patani kabse", rating: "TV-MA",
    seasons: "0 Seasons", match: "94%", category: "trending",
    tags: ["CRAZYYY","FUNN","NO VINNIE"],
    desc: "karkarduma trip jisme vinnie nhi aaya ek baar bhi but karkarduma lowkey crazy toh hai",
    video: VIDEOS.v7, gradient: GRADIENTS[4],
    icon: "💰", episodes: [
      {ep:"S1 E1","title":"shuruat","dur":"70m"},
      {ep:"S1 E2","title":"trip1 ","dur":"45m"},
      {ep:"S1 E3","title":"trip2","dur":"46m"},
    ]
  },
  // ── CONTINUE WATCHING ──────────────────────────────────
  {
    id: 6, title: "Squid Game", year: "2021–", rating: "TV-MA",
    seasons: "2 Seasons", match: "97%", category: "continue",
    tags: ["Thriller","Drama","Action"],
    desc: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    video: VIDEOS.v8, gradient: GRADIENTS[5],
    icon: "🎮", progress: 65, episodes: [
      {ep:"S1 E1","title":"Red Light, Green Light","dur":"59m"},
      {ep:"S1 E2","title":"Hell","dur":"62m"},
    ]
  },
  {
    id: 7, title: "The Crown", year: "2016–2023", rating: "TV-MA",
    seasons: "6 Seasons", match: "88%", category: "continue",
    tags: ["Drama","History","Biography"],
    desc: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    video: VIDEOS.v9, gradient: GRADIENTS[6],
    icon: "👑", progress: 30, episodes: [
      {ep:"S1 E1","title":"Wolferton Splash","dur":"61m"},
      {ep:"S1 E2","title":"Hyde Park Corner","dur":"57m"},
    ]
  },
  {
    id: 8, title: "Ozark", year: "2017–2022", rating: "TV-MA",
    seasons: "4 Seasons", match: "93%", category: "continue",
    tags: ["Crime","Drama","Thriller"],
    desc: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
    video: VIDEOS.v10, gradient: GRADIENTS[7],
    icon: "💸", progress: 80, episodes: [
      {ep:"S1 E1","title":"Sugarwood","dur":"59m"},
      {ep:"S1 E2","title":"Blue Cat","dur":"52m"},
    ]
  },
  // ── TOP PICKS ─────────────────────────────────────────
  {
    id: 9, title: "VINNU DON", year: "2007-WDK", rating: "TV-14",
    seasons: "0 Season", match: "95%", category: "topPicks",
    tags: ["Comedy","dancing queen","Bullied"],
    desc: "thoda dimag kam chalta hai, thoda dance acha karta hai, thoda sab kuch karta hai but fir bhi sab uska mazak udate hai, kya ye show dekhne layak hai? aap hi decide kero",
    video: VIDEOS.v11, gradient: GRADIENTS[8],
    icon: "🖤", episodes: [
      {ep:"S1 E1","title":"jab ye bachha tha","dur":"49m"},
      {ep:"S1 E2","title":"fir hua thoda bada","dur":"47m"},
    ]
  },
  {
    id: 10, title: "Parth Cutie", year: "2007-wdk", rating: "TV-MA",
    seasons: "0 Seasons", match: "99%", category: "topPicks",
    tags: ["Drama","Nautanki","Cutie"],
    desc: "Parth,sabse dramebaaz, sabse wannabe cutie, lekin sabki jaaaaan. ",
    video: VIDEOS.v12, gradient: GRADIENTS[9],
    icon: "🍄", episodes: [
      {ep:"S1 E1","title":"Paida hua","dur":"81m"},
      {ep:"S1 E2","title":"ji raha","dur":"55m"},
    ]
  },
  {
    id: 11, title: "Gori Gauri", year: "2007-wdk", rating: "TV-MA",
    seasons: "0 Seasons", match: "90%", category: "topPicks",
    tags: ["Diva","Ganji chudail","Drunk"],
    desc: "Gauri, ek aisi ladki jise log ganji chudail kehte hai, thodi bahut drunk bhi rehti hai, lekin jab bhi uski zarurat padti hai tab wo sabki madad karti hai, kya ye show dekhne layak hai?",
    video: VIDEOS.v1, gradient: GRADIENTS[10],
    icon: "🐉", episodes: [
      {ep:"S1 E1","title":"Paida huyi","dur":"66m"},
      {ep:"S1 E2","title":"Ab ji rahi h","dur":"54m"},
    ]
  },
  {
    id: 12, title: "Shreya", year: "2007-wdk", rating: "TV-MA",
    seasons: "0 Seasons", match: "96%", category: "topPicks",
    tags: ["Cool","Best","smartest"],
    desc: "Shreya,the smartest,coolest,best in the group. Sabki jaan, sabki favourite,sabse cutest, sabse prettyyyyyy",
    video: VIDEOS.v16, gradient: GRADIENTS[11],
    icon: "🪒", episodes: [
      {ep:"S1 E1","title":"paida huyi lady don","dur":"57m"},
      {ep:"S1 E2","title":"crazy life ji rahi","dur":"58m"},
    ]
  },
  // ── NEW RELEASES ────────────────────────────────────────
  {
    id: 13, title: "PG", year: "2020–WDK", rating: "TV-14",
    seasons: "1 Season", match: "92%", category: "new",
    tags: ["CRAZY","Adventure","Fantasy"],
    desc: "parth and gauri duo",
    video: VIDEOS.v8, gradient: GRADIENTS[1],
    icon: "⚓", episodes: [
      {ep:"S1 E1","title":"behene dost","dur":"65m"},
      {ep:"S1 E2","title":"ban gaye dost","dur":"58m"},
    ]
  },
  {
    id: 14, title: "PS", year: "2023", rating: "TV-MA",
    seasons: "1 Season", match: "89%", category: "new",
    tags: ["Drama","Comedy","Thriller"],
    desc: "Parth and Shreya",
    video: VIDEOS.v9, gradient: GRADIENTS[2],
    icon: "🔥", episodes: [
      {ep:"S1 E1","title":"School mein cheating karayi","dur":"41m"},
      {ep:"S1 E2","title":"ban gaye dost","dur":"43m"},
    ]
  },
  {
    id: 15, title: "SG", year: "2024–", rating: "TV-Y7",
    seasons: "1 Season", match: "91%", category: "new",
    tags: ["Action","Adventure","Fantasy"],
    desc: "Shreya and Gauri duo.",
    video: VIDEOS.v10, gradient: GRADIENTS[3],
    icon: "🌊", episodes: [
      {ep:"S1 E1","title":"Aang","dur":"52m"},
      {ep:"S1 E2","title":"Warriors","dur":"49m"},
    ]
  },
  // ── ACTION ───────────────────────────────────────────────
  {
    id: 16, title: "VG", year: "2020", rating: "TV-MA",
    seasons: "Movie", match: "87%", category: "new",
    tags: ["Action","Thriller"],
    desc: "Vinayak and Gauri duo.",
    video: VIDEOS.v13, gradient: GRADIENTS[4],
    icon: "💥", episodes: []
  },
  {
    id: 17, title: "VP", year: "2022", rating: "PG-13",
    seasons: "Movie", match: "84%", category: "new",
    tags: ["Action","Spy","Thriller"],
    desc: "Vinayak and Parth duo.",
    video: VIDEOS.v14, gradient: GRADIENTS[5],
    icon: "🕵️", episodes: []
  },
  {
    id: 18, title: "VS", year: "2022–", rating: "TV-MA",
    seasons: "3 Seasons", match: "93%", category: "new",
    tags: ["Action","Crime","Mystery"],
    desc: "Vinayak and Shreya duo.",
    video: VIDEOS.v15, gradient: GRADIENTS[6],
    icon: "💪", episodes: [
      {ep:"S1 E1","title":"Welcome to Margrave","dur":"51m"},
      {ep:"S1 E2","title":"First Dance","dur":"48m"},
    ]
  },
];

// ── Helpers ──────────────────────────────────────────────
const featuredShow = ALL_SHOWS[0]; // Stranger Things in hero

function getByCategory(cat) {
  return ALL_SHOWS.filter(s => s.category === cat);
}
