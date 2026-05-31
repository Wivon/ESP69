// ChipTok — scroll vertical infini de microcontrôleurs.

const feed = document.getElementById("feed");
const hint = document.getElementById("hint");

/* ---------- utils ---------- */
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[rand(0, arr.length - 1)];

function formatLikes(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(".0", "") + "K";
  return String(n);
}

// éclaircir/assombrir une couleur hex
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 0xff) + amt, b = (n & 0xff) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

/* ---------- URL d'une vraie photo (Wikimedia Commons) ---------- */
// Special:FilePath redirige toujours vers le bon fichier, sans deviner le hash.
// ?width=600 => on récupère une miniature légère.
function commonsURL(filename) {
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" +
    encodeURIComponent(filename) + "?width=600";
}

/* ---------- générateur d'illustration SVG d'un board ---------- */
// Fallback : si aucune photo (ou si elle ne charge pas) => jamais d'image cassée.
function boardSVG(board) {
  const c = board.color;
  const dark = shade(c, -55);
  const light = shade(c, 60);
  const gold = "#e8c468";

  // broches sur les côtés
  let pinsL = "", pinsR = "";
  for (let i = 0; i < 9; i++) {
    const y = 50 + i * 22;
    pinsL += `<rect x="22" y="${y}" width="22" height="9" rx="2" fill="${gold}"/>`;
    pinsR += `<rect x="156" y="${y}" width="22" height="9" rx="2" fill="${gold}"/>`;
  }

  // petits composants aléatoires sur la carte (déterministes via le nom)
  let seed = 0;
  for (const ch of board.name) seed += ch.charCodeAt(0);
  let parts = "";
  for (let i = 0; i < 6; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    const px = 58 + (seed % 70);
    seed = (seed * 9301 + 49297) % 233280;
    const py = 70 + (seed % 130);
    seed = (seed * 9301 + 49297) % 233280;
    const w = 8 + (seed % 16);
    parts += `<rect x="${px}" y="${py}" width="${w}" height="${w * 0.6}" rx="2" fill="${shade(c, -25)}" stroke="${dark}"/>`;
  }

  // antenne wifi serpentine pour les boards radio
  const hasRadio = /Wi-Fi|BLE|BT|LoRa|Radio|NFC|Sub|Zigbee|Thread/i.test(
    JSON.stringify(board.specs) + board.cat
  );
  const antenna = hasRadio
    ? `<path d="M70 30 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round"/>`
    : "";

  const initials = board.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 4).toUpperCase();

  return `data:image/svg+xml;utf8,` + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(c, -10)}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3a3a45"/>
      <stop offset="1" stop-color="#15151c"/>
    </linearGradient>
  </defs>
  ${antenna}
  <rect x="34" y="40" width="132" height="200" rx="14" fill="url(#g)" stroke="${dark}" stroke-width="3"/>
  <rect x="34" y="40" width="132" height="200" rx="14" fill="none" stroke="${light}" stroke-width="1" opacity="0.4"/>
  ${pinsL}${pinsR}
  ${parts}
  <!-- la puce centrale -->
  <rect x="64" y="92" width="72" height="72" rx="6" fill="url(#chip)" stroke="#000" stroke-width="2"/>
  <rect x="64" y="92" width="72" height="72" rx="6" fill="none" stroke="${c}" stroke-width="1.5" opacity="0.7"/>
  <circle cx="74" cy="102" r="3" fill="${gold}"/>
  <text x="100" y="134" font-family="monospace" font-size="15" font-weight="bold"
        fill="${light}" text-anchor="middle">${initials}</text>
  <!-- LED qui clignote -->
  <circle cx="150" cy="56" r="5" fill="#39ff14">
    <animate attributeName="opacity" values="1;0.15;1" dur="1.3s" repeatCount="indefinite"/>
  </circle>
  <!-- port USB -->
  <rect x="80" y="232" width="40" height="14" rx="3" fill="#c7c7cc" stroke="#888"/>
</svg>`);
}

/* ---------- construire une carte ---------- */
function makeCard(board, index) {
  const card = document.createElement("section");
  card.className = "card";
  card.style.setProperty("--c1", board.color);
  card.style.setProperty("--c2", shade(board.color, -40));

  const fact = pick(board.facts);
  const likes = rand(420, 2_400_000);
  const comments = rand(12, 9800);
  const shares = rand(3, 45000);

  const specsHTML = Object.entries(board.specs)
    .map(([k, v]) => `<span class="spec">${k}: <b>${v}</b></span>`)
    .join("");

  card.innerHTML = `
    <div class="glow"></div>
    <div class="card-inner">
      <img class="chip-img" alt="${board.name}"
           src="${board.img ? commonsURL(board.img) : boardSVG(board)}"
           data-fallback="${boardSVG(board)}"
           onerror="this.onerror=null;this.src=this.dataset.fallback;this.classList.add('is-svg');" />
      <span class="category-pill">${board.cat}</span>
      <h2 class="chip-name">${board.name}</h2>
      <div class="chip-maker">par ${board.maker}</div>
      <p class="fact"><span class="fact-emoji">⚡</span> ${fact}</p>
      <div class="specs">${specsHTML}</div>
    </div>

    <div class="actions">
      <button class="action like-btn" aria-label="Liker">
        <span class="icon"><span class="heart-off">🤍</span><span class="heart-on">❤️</span></span>
        <span class="count">${formatLikes(likes)}</span>
      </button>
      <button class="action" aria-label="Commentaires">
        <span class="icon">💬</span>
        <span class="count">${formatLikes(comments)}</span>
      </button>
      <button class="action" aria-label="Partager">
        <span class="icon">🔁</span>
        <span class="count">${formatLikes(shares)}</span>
      </button>
      <button class="action" aria-label="Détails">
        <span class="icon">🔖</span>
        <span class="count">save</span>
      </button>
    </div>
    <div class="counter">#${index + 1} · ${board.maker}</div>
  `;

  // état du like
  let liked = false;
  let likeVal = likes;
  const likeBtn = card.querySelector(".like-btn");
  const likeCount = likeBtn.querySelector(".count");

  function toggleLike(forceOn) {
    if (forceOn && liked) return;
    liked = !liked;
    likeBtn.classList.toggle("liked", liked);
    likeVal += liked ? 1 : -1;
    likeCount.textContent = formatLikes(likeVal);
    if (liked) spawnHeart(card);
  }

  likeBtn.addEventListener("click", () => toggleLike(false));

  // double-tap / double-clic pour liker (comme TikTok)
  let lastTap = 0;
  card.addEventListener("click", (e) => {
    if (e.target.closest(".actions")) return;
    const now = Date.now();
    if (now - lastTap < 320) {
      toggleLike(true);
      spawnHeart(card, e);
    }
    lastTap = now;
  });

  return card;
}

function spawnHeart(card, e) {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = "❤️";
  const rect = card.getBoundingClientRect();
  const x = e ? e.clientX - rect.left : rect.width / 2 + rand(-30, 30);
  const y = e ? e.clientY - rect.top : rect.height / 2;
  h.style.left = x + "px";
  h.style.top = y + "px";
  card.appendChild(h);
  setTimeout(() => h.remove(), 1000);
}

/* ---------- scroll "infini" : on recycle les boards du pool actif ---------- */
let activePool = BOARDS;   // change quand on filtre
let counter = 0;
let queue = [];

function shuffled() {
  const a = [...activePool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function appendBatch() {
  if (activePool.length === 0) return;
  for (let i = 0; i < activePool.length; i++) {
    if (queue.length === 0) queue = shuffled();
    const board = queue.shift();
    feed.appendChild(makeCard(board, counter++));
  }
}

// premier lot
queue = shuffled();
appendBatch();

// recharge quand on approche du bas => infini
feed.addEventListener("scroll", () => {
  if (hint && feed.scrollTop > 50) hint.classList.add("hide");
  if (feed.scrollTop + feed.clientHeight > feed.scrollHeight - window.innerHeight * 3) {
    appendBatch();
  }
});

/* ---------- recherche (menu déroulant) ---------- */
const searchForm = document.getElementById("search");
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");
const resultsEl = document.getElementById("results");

function matches(board, q) {
  const hay = (
    board.name + " " + board.maker + " " + board.cat + " " +
    Object.entries(board.specs).map(([k, v]) => k + " " + v).join(" ")
  ).toLowerCase();
  // tous les mots de la requête doivent être présents
  return q.split(/\s+/).every((w) => hay.includes(w));
}

let currentResults = [];

function renderResults(raw) {
  const q = raw.trim().toLowerCase();
  searchClear.classList.toggle("hidden", q === "");

  if (q === "") {
    resultsEl.classList.add("hidden");
    resultsEl.innerHTML = "";
    currentResults = [];
    return;
  }

  currentResults = BOARDS.filter((b) => matches(b, q));
  resultsEl.classList.remove("hidden");

  if (currentResults.length === 0) {
    resultsEl.innerHTML = `<li class="r-empty">Aucun board 🔌🚫<br>Essaie ESP32, LoRa, RISC-V…</li>`;
    return;
  }

  resultsEl.innerHTML = currentResults.map((b, i) => `
    <li class="result${i === 0 ? " active" : ""}" role="option" data-name="${b.name}">
      <img alt="" src="${b.img ? commonsURL(b.img) : boardSVG(b)}"
           data-fallback="${boardSVG(b)}"
           onerror="this.onerror=null;this.src=this.dataset.fallback;" />
      <span class="r-text">
        <span class="r-name">${b.name}</span>
        <span class="r-sub">${b.maker} · ${b.cat}</span>
      </span>
    </li>`).join("");
}

// amène le feed sur un board précis, puis poursuit l'infini normalement
function goToBoard(board) {
  activePool = BOARDS;
  counter = 0;
  queue = shuffled();
  feed.innerHTML = "";
  feed.scrollTop = 0;
  feed.appendChild(makeCard(board, counter++));
  appendBatch();
  closeSearch();
}

function closeSearch() {
  resultsEl.classList.add("hidden");
  searchInput.value = "";
  searchClear.classList.add("hidden");
  searchForm.classList.add("collapsed");
}

searchInput.addEventListener("input", () => renderResults(searchInput.value));

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // replié => la loupe ne fait que déployer + focus
  if (searchForm.classList.contains("collapsed")) {
    searchForm.classList.remove("collapsed");
    searchInput.focus();
    return;
  }
  // Entrée => on ouvre le 1er résultat
  if (currentResults.length > 0) goToBoard(currentResults[0]);
});

resultsEl.addEventListener("click", (e) => {
  const li = e.target.closest(".result");
  if (!li) return;
  const board = BOARDS.find((b) => b.name === li.dataset.name);
  if (board) goToBoard(board);
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  renderResults("");
  searchInput.focus();
});

// referme le menu si on clique ailleurs
document.addEventListener("click", (e) => {
  if (!searchForm.contains(e.target)) {
    resultsEl.classList.add("hidden");
    if (searchInput.value.trim() === "") searchForm.classList.add("collapsed");
  }
});

// petit easter egg console
console.log("%c🤖 ChipTok", "font-size:22px;font-weight:bold;color:#25f4ee");
console.log(`%c${BOARDS.length} modèles uniques chargés. Bon scroll, nerd. 🔌`, "color:#fe2c55");
