// Salon secret — chat WebRTC P2P via PeerJS (broker public, zéro stockage).
// Ouvert en cliquant sur le titre "ChipTok".
// Topologie en étoile : l'hôte (créateur du salon) relaie les messages aux autres.

(function () {
  const $ = (id) => document.getElementById(id);

  const overlay = $("chat-overlay");
  const logo = $("logo");
  const closeBtn = $("chat-close");
  const setupView = $("chat-setup");
  const roomView = $("chat-room");
  const nickInput = $("chat-nick");
  const createBtn = $("chat-create");
  const pinInput = $("chat-pin");
  const joinBtn = $("chat-join");
  const statusEl = $("chat-status");
  const pinBanner = $("chat-pin-banner");
  const messagesEl = $("chat-messages");
  const chatForm = $("chat-form");
  const msgInput = $("chat-msg");

  let peer = null;
  let nick = "";
  let isHost = false;
  let conns = []; // hôte : toutes les connexions ; client : [connexion vers l'hôte]
  let createTries = 0;

  /* ---------- ouverture / fermeture ---------- */
  logo.addEventListener("click", () => {
    overlay.classList.remove("hidden");
    if (!peer) {
      setupView.classList.remove("hidden");
      roomView.classList.add("hidden");
      setTimeout(() => nickInput.focus(), 50);
    }
  });
  closeBtn.addEventListener("click", () => overlay.classList.add("hidden"));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.add("hidden");
  });

  /* ---------- helpers UI ---------- */
  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.className = "chat-status" + (kind ? " " + kind : "");
  }

  function addMsg(who, text, cls) {
    const el = document.createElement("div");
    el.className = "msg " + cls;
    if (cls !== "sys") {
      const w = document.createElement("span");
      w.className = "who";
      w.textContent = who;
      el.appendChild(w);
    }
    const t = document.createElement("span");
    t.textContent = text; // textContent => pas d'injection HTML
    el.appendChild(t);
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }
  const sysMsg = (text) => addMsg("", text, "sys");

  function showRoom(pin, hosting) {
    setupView.classList.add("hidden");
    roomView.classList.remove("hidden");
    pinBanner.innerHTML = hosting
      ? `Partage ce code : <b></b>`
      : `Connecté au salon <b></b>`;
    pinBanner.querySelector("b").textContent = pin;
    msgInput.disabled = false;
    chatForm.querySelector("button").disabled = false;
    setTimeout(() => msgInput.focus(), 50);
  }

  const genPIN = () => String(Math.floor(100000 + Math.random() * 900000));

  /* ---------- relais (hôte) ---------- */
  function broadcast(payload, except) {
    conns.forEach((c) => {
      if (c !== except && c.open) c.send(payload);
    });
  }

  // câble une connexion entrante/sortante
  function wireConn(conn) {
    conn.on("data", (d) => {
      if (!d || typeof d.text !== "string") return;
      addMsg(d.nick || "?", d.text, "them");
      if (isHost) broadcast(d, conn); // l'hôte relaie aux autres
    });
    conn.on("close", () => {
      conns = conns.filter((c) => c !== conn);
      sysMsg("Un participant a quitté le salon.");
    });
    conn.on("error", () => {});
  }

  /* ---------- créer un salon (hôte) ---------- */
  function createRoom() {
    nick = (nickInput.value.trim() || "Anon").slice(0, 20);
    isHost = true;
    createTries = 0;
    setStatus("Création du salon…");
    spawnHostPeer();
  }

  function spawnHostPeer() {
    const pin = genPIN();
    peer = new Peer(pin);

    peer.on("open", (id) => {
      conns = [];
      showRoom(id, true);
      sysMsg("Salon créé. En attente de participants…");
    });

    peer.on("connection", (conn) => {
      conns.push(conn);
      conn.on("open", () => sysMsg("Un participant a rejoint le salon. 🎉"));
      wireConn(conn);
    });

    peer.on("error", (err) => {
      if (err.type === "unavailable-id" && createTries < 5) {
        createTries++;
        peer.destroy();
        spawnHostPeer(); // PIN déjà pris => on réessaie
      } else {
        setStatus("Erreur : " + err.type, "err");
      }
    });
  }

  /* ---------- rejoindre un salon (client) ---------- */
  function joinRoom() {
    const pin = pinInput.value.trim();
    if (!/^\d{6}$/.test(pin)) {
      setStatus("Entre un PIN à 6 chiffres.", "err");
      return;
    }
    nick = (nickInput.value.trim() || "Anon").slice(0, 20);
    isHost = false;
    setStatus("Connexion au salon…");

    peer = new Peer();
    peer.on("open", () => {
      const conn = peer.connect(pin, { reliable: true });
      conns = [conn];
      wireConn(conn);
      conn.on("open", () => {
        showRoom(pin, false);
        sysMsg("Connecté ! 🛰️");
      });
    });

    peer.on("error", (err) => {
      const msg =
        err.type === "peer-unavailable"
          ? "Aucun salon avec ce PIN. 🤔"
          : "Erreur : " + err.type;
      setStatus(msg, "err");
    });
  }

  /* ---------- envoi d'un message ---------- */
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = msgInput.value.trim();
    if (!text) return;
    const payload = { nick, text };
    addMsg(nick, text, "me");
    broadcast(payload); // hôte => tous ; client => l'hôte (qui relaiera)
    msgInput.value = "";
  });

  createBtn.addEventListener("click", createRoom);
  joinBtn.addEventListener("click", joinRoom);
  pinInput.addEventListener("input", () => {
    pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 6);
  });

  if (typeof Peer === "undefined") {
    logo.addEventListener("click", () =>
      setStatus("PeerJS n'a pas pu être chargé (réseau ?).", "err")
    );
  }
})();
