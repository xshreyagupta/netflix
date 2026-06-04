# 🎬 StreamFlix — Netflix Clone

A fully functional Netflix-style streaming UI built with pure HTML, CSS & JavaScript.
No frameworks, no build tools. Just open and run.

---

## 📁 Project Structure

```
netflix-clone/
├── index.html          ← Main page (open this in browser)
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── data.js         ← Show/movie data & free video URLs
│   └── app.js          ← All JavaScript logic
└── README.md
```

---

## 🚀 How to Run

### Option 1 — Open directly (simplest)
Just double-click `index.html` — it opens in your browser.

> ⚠️ Videos load from the internet (Google CDN). You need an internet connection.

### Option 2 — VS Code Live Server (recommended)
1. Open the `netflix-clone/` folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **"Open with Live Server"**
4. Your browser opens at `http://127.0.0.1:5500`

---

## 🎮 Features

| Feature | Description |
|---|---|
| 🎬 Hero Banner | Full-screen video background with autoplay |
| 🃏 Card Rows | Trending, Continue Watching, Top Picks, New, Action |
| 🖱️ Card Hover | Zoom + info reveal on hover |
| ▶ Click to Play | Tap any poster → video opens in modal |
| 🔍 Search | Real-time search by title or genre |
| 📺 Episode List | Click episodes to play from modal |
| 🔗 More Like This | Similar shows shown in modal |
| 📱 Responsive | Works on mobile & desktop |
| ✨ Animations | Smooth fade-in, scale, modal transitions |

---

## 🎥 Using Your Own Videos

To add your own local videos:

1. Put your `.mp4` files into the `videos/` folder
2. Open `js/data.js`
3. Update the `VIDEOS` object at the top:

```js
const VIDEOS = {
  v1: "videos/my-show.mp4",   // ← local file
  v2: "videos/my-movie.mp4",
  // ...
};
```

4. Assign videos to shows by updating the `video:` field in each show object.

---

## 🎨 Customizing Shows

Each show in `js/data.js` looks like this:

```js
{
  id: 1,
  title: "First Fest",
  year: "2025-wdk",
  rating: "TV-18",
  seasons: "0 seasons",
  match: "100%",
  category: "trending",      // trending | continue | topPicks | new | action
  tags: ["CRAZYY", "DANCY", "FUN"],
  desc: "Description here...",
  video: VIDEOS.v3,          // which video to play
  gradient: GRADIENTS[0],    // poster background color
  icon: "👾",                // emoji shown on poster
  episodes: [
    { ep: "S1 E1", title: "Episode Title", dur: "0M" }
  ]
}
```

---

Enjoy your StreamFlix! 🍿
