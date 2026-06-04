// ============================================================
//  APP.JS  — StreamFlix logic
// ============================================================

let currentShow = null;

// ── Build rows ───────────────────────────────────────────
function buildCard(show) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-poster" style="background:${show.gradient}">
      <div class="card-icon">${show.icon}</div>
      ${show.progress ? `<div class="card-progress-bar"><div class="card-progress-fill" style="width:${show.progress}%"></div></div>` : ""}
      <div class="card-hover-overlay">
        <button class="card-play-btn">▶</button>
        <div class="card-hover-info">
          <div class="card-title-hover">${show.title}</div>
          <div class="card-hover-meta">
            <span class="card-match">${show.match}</span>
            <span class="card-year">${show.year}</span>
          </div>
          <div class="card-hover-tags">${show.tags.map(t=>`<span>${t}</span>`).join("")}</div>
        </div>
      </div>
    </div>
    <div class="card-label">${show.title}</div>
  `;
  card.addEventListener("click", () => openModal(show));
  return card;
}

function buildRow(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const shows = getByCategory(category);
  shows.forEach(s => container.appendChild(buildCard(s)));
}

// ── Video player — completely replaces video element ─────
function loadVideo(src) {
  const wrap = document.getElementById("modalVideoWrap");

  // Remove old video element entirely
  const oldVideo = document.getElementById("modalVideo");
  if (oldVideo) {
    oldVideo.pause();
    oldVideo.removeAttribute("src");
    oldVideo.load();
    oldVideo.remove();
  }

  // Create a fresh video element
  const video = document.createElement("video");
  video.id = "modalVideo";
  video.controls = true;
  video.autoplay = true;
  video.style.width = "100%";
  video.style.height = "100%";
  video.style.objectFit = "cover";
  video.style.display = "block";

  const source = document.createElement("source");
  source.src = src;
  source.type = "video/mp4";
  video.appendChild(source);

  // Insert before the overlay
  const overlay = document.getElementById("modalVideoOverlay");
  wrap.insertBefore(video, overlay);

  // Hide overlay when playing starts
  video.addEventListener("playing", () => {
    overlay.style.opacity = "0";
    overlay.style.pointerEvents = "none";
  });

  // Show overlay if paused
  video.addEventListener("pause", () => {
    overlay.style.opacity = "1";
    overlay.style.pointerEvents = "all";
  });

  // Click overlay to play
  overlay.style.opacity = "1";
  overlay.style.pointerEvents = "all";
  overlay.onclick = () => video.play();

  video.play().catch(() => {});

  return video;
}

// ── Modal ────────────────────────────────────────────────
function openModal(show) {
  currentShow = show;
  const overlay = document.getElementById("modalOverlay");

  // Fill info
  document.getElementById("modalMatch").textContent   = show.match + " Match";
  document.getElementById("modalYear").textContent    = show.year;
  document.getElementById("modalSeasons").textContent = show.seasons;
  document.getElementById("modalRating").textContent  = show.rating;
  document.getElementById("modalDesc").textContent    = show.desc;

  const tagsEl = document.getElementById("modalTags");
  tagsEl.innerHTML = show.tags.map(t => `<span class="modal-tag">${t}</span>`).join("");

  // Episodes
  const epEl = document.getElementById("modalEpisodes");
  if (show.episodes && show.episodes.length > 0) {
    epEl.innerHTML = `<h3>Episodes</h3><div class="ep-list">${show.episodes.map((e, i) => `
      <div class="ep-item" onclick="playEpisode()">
        <div class="ep-num">${i + 1}</div>
        <div class="ep-thumb" style="background:${show.gradient}">▶</div>
        <div class="ep-info">
          <div class="ep-title">${e.ep} — ${e.title}</div>
          <div class="ep-dur">${e.dur}</div>
        </div>
      </div>
    `).join("")}</div>`;
  } else {
    epEl.innerHTML = "";
  }

  // More like this
  const similar = ALL_SHOWS.filter(s => s.id !== show.id && s.tags.some(t => show.tags.includes(t))).slice(0, 6);
  document.getElementById("moreGrid").innerHTML = similar.map(s => `
    <div class="more-card" onclick="openModal(ALL_SHOWS.find(x=>x.id===${s.id}))">
      <div class="more-poster" style="background:${s.gradient}">${s.icon}</div>
      <div class="more-title">${s.title}</div>
      <div class="more-meta">${s.match} • ${s.year}</div>
    </div>
  `).join("");

  // Play button in modal body
  document.getElementById("modalBtnPlay").onclick = () => {
    const v = document.getElementById("modalVideo");
    if (v) v.play();
  };

  // Load video fresh every time
  loadVideo(show.video);

  // Show modal
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function playEpisode() {
  const video = document.getElementById("modalVideo");
  if (video) {
    video.currentTime = 0;
    video.play();
  }
  document.querySelector(".modal").scrollTo({ top: 0, behavior: "smooth" });
}

function closeModal(e) {
  if (e && e.target !== document.getElementById("modalOverlay")) return;
  stopAndClose();
}

function stopAndClose() {
  const overlay = document.getElementById("modalOverlay");
  const oldVideo = document.getElementById("modalVideo");
  if (oldVideo) {
    oldVideo.pause();
    oldVideo.removeAttribute("src");
    oldVideo.load();
    oldVideo.remove();
  }
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

document.querySelector(".modal-close").addEventListener("click", stopAndClose);

// ── Search ───────────────────────────────────────────────
const searchInput   = document.getElementById("searchInput");
const searchOverlay = document.getElementById("searchOverlay");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchOverlay.classList.remove("active"); return; }
  const matches = ALL_SHOWS.filter(s =>
    s.title.toLowerCase().includes(q) || s.tags.some(t => t.toLowerCase().includes(q))
  );
  if (matches.length === 0) {
    searchResults.innerHTML = `<div class="no-results">No results for "<b>${q}</b>"</div>`;
  } else {
    searchResults.innerHTML = matches.map(s => `
      <div class="search-item" onclick="openModal(ALL_SHOWS.find(x=>x.id===${s.id})); clearSearch();">
        <div class="search-thumb" style="background:${s.gradient}">${s.icon}</div>
        <div class="search-info">
          <div class="search-title">${s.title}</div>
          <div class="search-sub">${s.tags.join(" · ")} · ${s.year}</div>
        </div>
        <span class="search-match">${s.match}</span>
      </div>
    `).join("");
  }
  searchOverlay.classList.add("active");
});

function clearSearch() {
  searchInput.value = "";
  searchOverlay.classList.remove("active");
}

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { stopAndClose(); clearSearch(); }
});

// ── Navbar scroll effect ─────────────────────────────────
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 60);
});

// ── My List button ───────────────────────────────────────
document.getElementById("heroMyList").addEventListener("click", function () {
  const added = this.classList.toggle("added");
  this.textContent = added ? "✓ My List" : "+ My List";
});

// ── Init ─────────────────────────────────────────────────
function init() {
  buildRow("trendingSlider",  "trending");
  buildRow("continueSlider",  "continue");
  buildRow("topPicksSlider",  "topPicks");
  buildRow("newSlider",       "new");
  buildRow("actionSlider",    "action");
}

init();