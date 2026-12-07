// Shared engine for all Swedish games: aurora background, TTS, sfx, progress.
"use strict";

/* ---------- utils ---------- */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sample = (arr, n) => shuffle(arr).slice(0, n);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- progress store (shared across games via localStorage) ---------- */
const Store = {
  KEY: "svenska_games_v1",
  data: null,
  load() {
    if (this.data) return this.data;
    try { this.data = JSON.parse(localStorage.getItem(this.KEY)) || {}; }
    catch (e) { this.data = {}; }
    this.data.xp = this.data.xp || 0;
    this.data.srs = this.data.srs || {};      // word -> {b: box 0..5, d: due ts, n: seen}
    this.data.games = this.data.games || {};  // gameId -> stats
    this.data.streak = this.data.streak || { last: "", days: 0 };
    return this.data;
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) {} },
  addXP(n) {
    const d = this.load();
    d.xp += n;
    const today = new Date().toISOString().slice(0, 10);
    if (d.streak.last !== today) {
      const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
      d.streak.days = d.streak.last === y ? d.streak.days + 1 : 1;
      d.streak.last = today;
    }
    this.save();
    const el = $("#xpchip");
    if (el) el.textContent = "⭐ " + d.xp + " XP";
  },
  game(id) { const d = this.load(); d.games[id] = d.games[id] || {}; return d.games[id]; },
  // Leitner SRS: box 0..5, intervals in days
  INTERVALS: [0, 1, 2, 4, 8, 16],
  srsGet(w) { return this.load().srs[w] || { b: 0, d: 0, n: 0 }; },
  srsAnswer(w, ok) {
    const d = this.load();
    const s = d.srs[w] || { b: 0, d: 0, n: 0 };
    s.n++;
    s.b = ok ? clamp(s.b + 1, 0, 5) : clamp(s.b - 1, 0, 5);
    s.d = Date.now() + this.INTERVALS[s.b] * 864e5;
    d.srs[w] = s;
    this.save();
  },
  learnedCount() {
    const d = this.load();
    return Object.values(d.srs).filter(s => s.b >= 3).length;
  },
  seenCount() { return Object.keys(this.load().srs).length; }
};

/* ---------- mix-friendly playback ----------
   On phones an <audio> element grabs audio focus and pauses background
   music (YouTube, Spotify…). Web Audio mixes with it instead, so clips
   play on top of the music. iOS: the "ambient" audio session also mixes
   (note: ambient sound follows the ring/silent switch). If Web Audio
   can't play a clip we fall back to <audio> so nothing goes silent. */
try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch (e) {}
const MixAudio = {
  ctx: null,
  bufs: new Map(),
  max: 120, // decoded clips kept in memory (LRU)
  get() {
    if (!this.ctx) try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) this.ctx = new C();
    } catch (e) {}
    return this.ctx;
  },
  unlock() {
    const c = MixAudio.get();
    if (c && c.state !== "running") { try { c.resume(); } catch (e) {} }
  },
  ready() {
    const c = this.get();
    if (!c) return Promise.reject(new Error("no web audio"));
    if (c.state === "running") return Promise.resolve(c);
    return new Promise((res, rej) => {
      let done = false;
      const fin = ok => { if (done) return; done = true; clearTimeout(t); ok && c.state === "running" ? res(c) : rej(new Error("suspended")); };
      const t = setTimeout(() => fin(false), 800);
      try { Promise.resolve(c.resume()).then(() => fin(true), () => fin(false)); } catch (e) { fin(false); }
    });
  },
  load(url) {
    if (this.bufs.has(url)) {
      const hit = this.bufs.get(url);
      this.bufs.delete(url); this.bufs.set(url, hit);
      return hit;
    }
    const c = this.get();
    const p = fetch(url)
      .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((res, rej) => {
        const q = c.decodeAudioData(ab, res, rej); // callback form for older Safari
        if (q && typeof q.then === "function") q.then(res, rej);
      }));
    p.catch(() => this.bufs.delete(url));
    this.bufs.set(url, p);
    while (this.bufs.size > this.max) this.bufs.delete(this.bufs.keys().next().value);
    return p;
  },
  // Returns an <audio>-like handle: pause(), onended, plus a `started` promise.
  play(url, rate) {
    const h = {
      stopped: false, src: null, onended: null,
      pause() {
        this.stopped = true;
        if (this.src) { try { this.src.onended = null; this.src.stop(); } catch (e) {} this.src = null; }
      }
    };
    if (!this.get()) { h.started = Promise.reject(new Error("no web audio")); return h; }
    h.started = Promise.all([this.ready(), this.load(url)]).then(([c, buf]) => {
      if (h.stopped) return h;
      const s = c.createBufferSource();
      s.buffer = buf;
      s.playbackRate.value = rate || 1;
      s.connect(c.destination);
      s.onended = () => { if (h.src === s) h.src = null; if (!h.stopped && h.onended) h.onended(); };
      h.src = s;
      s.start();
      return h;
    });
    return h;
  }
};
["pointerdown", "touchend", "click", "keydown"].forEach(ev =>
  window.addEventListener(ev, MixAudio.unlock, { capture: true, passive: true }));

/* ---------- authentic Swedish audio ----------
   1) Native-speaker recordings (audio/ folder, mapped in audio-map.js)
   2) Swedish TTS voice — STRICTLY sv-SE; we never let an English voice
      mangle Swedish. If neither exists, a toast explains how to fix it. */
const Speech = {
  voice: undefined,
  cache: {},
  fileCount() { return typeof AUDIO_FILES === "undefined" ? 0 : Object.keys(AUDIO_FILES).length; },
  fileFor(text) {
    if (typeof AUDIO_FILES === "undefined") return null;
    let key = String(text).toLowerCase().trim();
    if (AUDIO_FILES[key]) return AUDIO_FILES[key];
    key = key.replace(/^[„“”"]+/, "").replace(/[.!?,„“”"]+$/, "");
    if (AUDIO_FILES[key]) return AUDIO_FILES[key];
    const bare = key.replace(/^(en|ett|att) /, "");
    return AUDIO_FILES[bare] || null;
  },
  now: null,
  stopAll() {
    if (this.now) { this.now.pause(); this.now = null; }
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  },
  seq: 0,
  // Play audio/<f> without pausing background music; resolves when playing,
  // rejects only if both Web Audio and the <audio> fallback fail.
  clip(f, rate, onended) {
    this.stopAll();
    const my = ++this.seq;
    const url = "audio/" + f;
    const h = MixAudio.play(url, rate);
    h.onended = onended || null;
    this.now = h;
    return h.started.catch(() => {
      if (h.stopped || this.seq !== my) return h; // user already moved on
      const a = this.cache[f] || (this.cache[f] = new Audio(url));
      a.onended = onended || null;
      a.currentTime = 0;
      a.playbackRate = rate || 1;
      this.now = a;
      return a.play();
    });
  },
  playFile(f, rate) {
    return this.clip(f, rate && rate < 0.85 ? 0.72 : 1); // recordings are natural speed
  },
  say(text, rate) {
    // multi-part demos like "kall ... kär": play recordings in sequence
    if (text.includes("...")) {
      const parts = text.split("...").map(s => s.trim()).filter(Boolean);
      const files = parts.map(p => this.fileFor(p));
      if (files.every(Boolean)) return this.sayQueue(files, rate);
    }
    const f = this.fileFor(text);
    if (f) { this.playFile(f, rate).catch(() => this.tts(text, rate)); return; }
    this.tts(text, rate);
  },
  sayQueue(files, rate) {
    const r = rate && rate < 0.85 ? 0.72 : 1;
    const next = i => {
      if (i >= files.length) return;
      this.clip(files[i], r, () => {
        const my = this.seq;
        setTimeout(() => { if (this.seq === my) next(i + 1); }, 350);
      }).catch(() => {});
    };
    next(0);
  },
  rank(v) {
    if (!/^sv/i.test(v.lang)) return -1;
    let s = 1;
    if (/natural|neural|online/i.test(v.name)) s += 2; // Edge neural voices
    if (/microsoft/i.test(v.name)) s += 1;
    return s;
  },
  svVoices() {
    if (!("speechSynthesis" in window)) return [];
    return speechSynthesis.getVoices().filter(v => /^sv/i.test(v.lang));
  },
  pick() {
    const pref = localStorage.getItem("sv_voice_name");
    const vs = this.svVoices();
    this.voice = (pref && vs.find(v => v.name === pref))
      || vs.sort((a, b) => this.rank(b) - this.rank(a))[0] || null;
    return this.voice;
  },
  tts(text, rate) {
    if (!("speechSynthesis" in window)) return this.warn();
    if (this.voice === undefined) this.pick();
    if (!this.voice) return this.warn(); // no Swedish voice -> stay silent, never garble
    this.stopAll();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "sv-SE";
    u.rate = rate || 0.88;
    u.voice = this.voice;
    speechSynthesis.speak(u);
  },
  warned: false,
  warn() {
    if (this.warned) return;
    this.warned = true;
    toast(`🔇 <b>No Swedish voice in this browser</b> — word recordings still play,
      but sentences need one. Easiest fix: open the games in <b>Microsoft Edge</b>
      (built-in natural Swedish voices), or install Windows' Swedish speech pack:
      Settings → Time &amp; Language → Speech → Add voices → Svenska.`, 12000);
  },
  available() {
    if (!("speechSynthesis" in window)) return false;
    if (this.voice === undefined) this.pick();
    return !!this.voice;
  }
};
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => Speech.pick();

function toast(html, ms) {
  let t = $("#sv-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "sv-toast";
    document.body.appendChild(t);
  }
  t.innerHTML = html;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), ms || 6000);
}

/* ---------- sfx (WebAudio, no assets) ---------- */
const Sfx = {
  ctx: null,
  get() {
    if (!this.ctx) this.ctx = MixAudio.get(); // one shared context (iOS limits them)
    return this.ctx;
  },
  tone(freq, dur, type, gain, when) {
    const c = this.get(); if (!c) return;
    const t = c.currentTime + (when || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur);
  },
  ok() { this.tone(523, .12); this.tone(659, .12, "sine", .12, .09); this.tone(784, .22, "sine", .12, .18); },
  bad() { this.tone(196, .25, "sawtooth", .06); this.tone(185, .3, "sawtooth", .05, .08); },
  click() { this.tone(880, .05, "triangle", .06); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, .35, "sine", .1, i * .11)); }
};

/* ---------- aurora night-sky background ---------- */
function auroraBackground() {
  const cv = document.createElement("canvas");
  cv.id = "aurora";
  cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;background:linear-gradient(180deg,#05070f 0%,#0a0f1f 45%,#101a30 100%)";
  document.body.prepend(cv);
  const x = cv.getContext("2d");
  let W, H, stars = [], flakes = [];
  function size() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    stars = Array.from({ length: Math.min(140, W / 8) }, () => ({
      x: Math.random() * W, y: Math.random() * H * .7,
      r: Math.random() * 1.3 + .3, p: Math.random() * Math.PI * 2, s: .3 + Math.random() * .8
    }));
    flakes = Array.from({ length: Math.min(50, W / 24) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.8 + .6, v: .15 + Math.random() * .4, w: Math.random() * Math.PI * 2
    }));
  }
  size(); addEventListener("resize", size);
  const bands = [
    { hue: 150, amp: .10, speed: .00012, off: 0, base: .26 },
    { hue: 170, amp: .14, speed: .00009, off: 2.1, base: .38 },
    { hue: 265, amp: .08, speed: .00015, off: 4.2, base: .20 }
  ];
  let last = 0;
  function frame(t) {
    if (t - last > 33) { // ~30fps is plenty, save battery
      last = t;
      x.clearRect(0, 0, W, H);
      // stars
      for (const s of stars) {
        const tw = .45 + .55 * Math.abs(Math.sin(t * .0005 * s.s + s.p));
        x.globalAlpha = tw * .9;
        x.fillStyle = "#cfe3ff";
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
      }
      // aurora bands (vertical gradient ribbons following a sine ridge)
      x.globalAlpha = 1;
      x.globalCompositeOperation = "lighter";
      for (const b of bands) {
        const ridge = [];
        for (let px = 0; px <= W; px += 16) {
          const y = H * b.base
            + Math.sin(px * .004 + t * b.speed * 9 + b.off) * H * b.amp
            + Math.sin(px * .011 - t * b.speed * 13 + b.off * 2) * H * b.amp * .45;
          ridge.push([px, y]);
        }
        const grd = x.createLinearGradient(0, H * (b.base - .18), 0, H * (b.base + .34));
        grd.addColorStop(0, `hsla(${b.hue},90%,62%,0)`);
        grd.addColorStop(.35, `hsla(${b.hue},95%,60%,.16)`);
        grd.addColorStop(.75, `hsla(${b.hue},90%,55%,.05)`);
        grd.addColorStop(1, "hsla(0,0%,0%,0)");
        x.fillStyle = grd;
        x.beginPath();
        x.moveTo(0, H);
        for (const [px, py] of ridge) x.lineTo(px, py);
        x.lineTo(W, H);
        x.closePath();
        x.fill();
      }
      x.globalCompositeOperation = "source-over";
      // snow
      x.fillStyle = "rgba(220,235,255,.7)";
      for (const f of flakes) {
        f.y += f.v; f.x += Math.sin(t * .0004 + f.w) * .25;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        x.globalAlpha = .5;
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
      }
      x.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- shared nav header ---------- */
function gameHeader(title, subtitle) {
  const d = Store.load();
  const h = document.createElement("header");
  h.className = "gamehead";
  h.innerHTML = `
    <a class="backbtn" href="index.html" title="Back to all games">‹ Hem</a>
    <div class="headtitle"><h1>${esc(title)}</h1>${subtitle ? `<p>${esc(subtitle)}</p>` : ""}</div>
    <button class="chip audiobtn" id="audiobtn" title="Audio settings">🔊</button>
    <div class="chip" id="xpchip">⭐ ${d.xp} XP</div>`;
  document.body.prepend(h);
  $("#audiobtn").onclick = audioPanel;
}

/* ---------- audio settings panel ---------- */
function audioPanel() {
  let p = $("#audiopanel");
  if (p) { p.remove(); return; }
  Speech.pick();
  const vs = Speech.svVoices().sort((a, b) => Speech.rank(b) - Speech.rank(a));
  const recs = Speech.fileCount();
  p = document.createElement("div");
  p.id = "audiopanel";
  p.className = "card pop";
  p.innerHTML = `
    <h3 style="margin:0 0 10px">🔊 Swedish audio</h3>
    <div class="arow">${recs
      ? `✅ <b>${recs} native-speaker recordings</b> (real humans, from Wiktionary) — used automatically for words`
      : `⚠️ No recordings folder found — run tools/fetch_audio.py`}</div>
    <div class="arow">${vs.length
      ? `✅ Swedish TTS voice for sentences:<br>
         <select id="voicesel">${vs.map(v =>
           `<option ${Speech.voice && v.name === Speech.voice.name ? "selected" : ""}>${esc(v.name)}</option>`).join("")}
         </select>`
      : `🔇 <b>No Swedish TTS voice in this browser</b> — sentences will be silent.<br><br>
         <b>Best fix:</b> open the games in <b>Microsoft Edge</b> — it ships natural Swedish
         voices (Sofie &amp; Mattias).<br><br>
         <b>Or for Chrome:</b> Windows Settings → Time &amp; Language → Speech →
         “Add voices” → install <b>Svenska</b>, then restart the browser.`}</div>
    <div class="arow" style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="testword">▶ Test word (recording)</button>
      <button class="btn" id="testsent">▶ Test sentence (TTS)</button>
      <button class="btn" id="closeap">Close</button>
    </div>`;
  document.body.appendChild(p);
  const sel = $("#voicesel");
  if (sel) sel.onchange = () => {
    localStorage.setItem("sv_voice_name", sel.value);
    Speech.pick();
    Speech.tts("Hej! Jag är din svenska röst.");
  };
  $("#testword").onclick = () => Speech.say("sjuksköterska");
  $("#testsent").onclick = () => Speech.tts("Jag lär mig svenska varje dag.");
  $("#closeap").onclick = () => p.remove();
}

/* ---------- confetti burst ---------- */
function confetti(n) {
  const colors = ["#FFCD00", "#3fdc97", "#38bdf8", "#f472b6", "#c084fc", "#fff"];
  for (let i = 0; i < (n || 36); i++) {
    const p = document.createElement("div");
    const sz = 5 + Math.random() * 7;
    p.style.cssText = `position:fixed;z-index:999;pointer-events:none;width:${sz}px;height:${sz * .6}px;
      background:${colors[i % colors.length]};left:${45 + Math.random() * 10}vw;top:-3vh;border-radius:2px;
      transform:rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(p);
    const fall = p.animate([
      { transform: p.style.transform, offset: 0 },
      { transform: `translate(${(Math.random() - .5) * 60}vw, 105vh) rotate(${Math.random() * 1080}deg)` }
    ], { duration: 1800 + Math.random() * 1600, easing: "cubic-bezier(.2,.6,.4,1)" });
    fall.onfinish = () => p.remove();
  }
}

/* ---------- shared base styles ---------- */
(function injectBaseCSS() {
  const css = `
  :root{
    --ink:#eaf2ff; --dim:#93a4c3; --glass:rgba(16,24,46,.62); --line:rgba(140,170,220,.18);
    --gold:#FFCD00; --blue:#4f8ff7; --green:#3fdc97; --pink:#f472b6; --red:#ff6b7a;
  }
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  html,body{margin:0;min-height:100vh}
  body{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;color:var(--ink);overflow-x:hidden}
  h1,h2,h3{font-weight:700;letter-spacing:.3px}
  button{font-family:inherit;cursor:pointer}
  .gamehead{display:flex;align-items:center;gap:14px;padding:14px 20px;position:sticky;top:0;z-index:50;
    background:linear-gradient(180deg,rgba(5,8,16,.92),rgba(5,8,16,.55) 80%,transparent);backdrop-filter:blur(8px)}
  .gamehead h1{font-size:1.25rem;margin:0;background:linear-gradient(90deg,#7ef0c2,#38bdf8,#c084fc);
    -webkit-background-clip:text;background-clip:text;color:transparent}
  .gamehead p{margin:2px 0 0;font-size:.78rem;color:var(--dim)}
  .headtitle{flex:1;min-width:0}
  .backbtn{color:var(--ink);text-decoration:none;font-weight:700;font-size:.95rem;padding:8px 14px;border-radius:12px;
    background:var(--glass);border:1px solid var(--line);transition:.2s}
  .backbtn:hover{border-color:var(--gold);transform:translateX(-2px)}
  .chip{padding:7px 13px;border-radius:999px;background:var(--glass);border:1px solid var(--line);
    font-size:.85rem;font-weight:700;color:var(--gold);white-space:nowrap}
  .card{background:var(--glass);border:1px solid var(--line);border-radius:20px;padding:22px;
    backdrop-filter:blur(10px);box-shadow:0 8px 40px rgba(0,0,0,.35)}
  .btn{border:1px solid var(--line);background:rgba(40,60,110,.5);color:var(--ink);padding:12px 20px;
    border-radius:14px;font-size:1rem;font-weight:600;transition:.18s}
  .btn:hover{transform:translateY(-2px);border-color:var(--blue);box-shadow:0 6px 18px rgba(56,130,246,.25)}
  .btn:active{transform:translateY(0) scale(.97)}
  .btn.primary{background:linear-gradient(135deg,#2563eb,#0ea5e9);border-color:transparent}
  .btn.gold{background:linear-gradient(135deg,#b8860b,#FFCD00);color:#1a1400;border-color:transparent}
  .btn:disabled{opacity:.45;cursor:default;transform:none}
  .speak{background:none;border:none;font-size:1.25rem;cursor:pointer;filter:grayscale(.2);transition:.15s}
  .speak:hover{transform:scale(1.25);filter:none}
  .wrap{max-width:980px;margin:0 auto;padding:10px 18px 60px}
  .good{color:var(--green)} .bad{color:var(--red)}
  .pop{animation:pop .35s cubic-bezier(.34,1.56,.64,1)}
  @keyframes pop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
  .shake{animation:shake .4s}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
  .fadein{animation:fadein .5s ease}
  @keyframes fadein{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  ::selection{background:rgba(79,143,247,.4)}
  .audiobtn{cursor:pointer;font-size:.95rem}
  .audiobtn:hover{border-color:var(--gold)}
  #audiopanel{position:fixed;top:64px;right:16px;z-index:200;max-width:380px;font-size:.9rem;line-height:1.5}
  #audiopanel .arow{margin:10px 0;padding:10px;border-radius:12px;background:rgba(255,255,255,.04)}
  #audiopanel select{width:100%;margin-top:6px;padding:8px;border-radius:10px;background:rgba(20,32,60,.9);
    color:var(--ink);border:1px solid var(--line);font-family:inherit}
  #sv-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,140%);z-index:300;max-width:520px;
    background:rgba(20,30,58,.97);border:1px solid var(--gold);border-radius:16px;padding:14px 20px;
    font-size:.9rem;line-height:1.55;box-shadow:0 10px 40px rgba(0,0,0,.6);transition:transform .4s cubic-bezier(.34,1.3,.64,1)}
  #sv-toast.show{transform:translate(-50%,0)}
  #sv-toast b{color:var(--gold)}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
})();
