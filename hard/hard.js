/* Svåra ord — Main game engine (file:// + GitHub Pages compatible, no build step) */
(function () {
  "use strict";

  const STORAGE_KEY = "sv_hard_v1";
  const KNOWN_DAILY_CAP = 20;

  const SENTENCE_TYPES = [
    {
      key: "subject_first",
      name: "Normal order (subject first)",
      short: "Subject first",
      rule: "The subject starts in 1st place and the finite verb sits in 2nd place — V2 (the verb is always the 2nd thing in a main clause)."
    },
    {
      key: "object_first",
      name: "Object or time first (V2 flip)",
      short: "Object / time first",
      rule: "When an object, time or place phrase takes 1st place, V2 locks the finite verb in 2nd place — so the subject flips behind the verb."
    },
    {
      key: "question",
      name: "Question",
      short: "Question",
      rule: "Yes/no questions start directly with the verb (Verb → Subject). Question-word questions put the Q-word 1st, then the verb 2nd (V2)."
    },
    {
      key: "past",
      name: "Past tense (preteritum)",
      short: "Past tense",
      rule: "Describes a finished event in the past. The past-tense verb carries the tense and stays in 2nd place (V2)."
    },
    {
      key: "perfect",
      name: "Perfect tense (har + supine)",
      short: "Perfect tense",
      rule: "Uses helping verb 'har' (or 'hade') in 2nd place (V2) plus the supine form (-t/-tt/-it) later. Sentence adverbs sit between them."
    },
    {
      key: "future",
      name: "Future tense (ska / kommer att)",
      short: "Future tense",
      rule: "Uses 'ska' (plan/intention) or 'kommer att' (prediction) in 2nd place (V2), followed by the infinitive verb."
    },
    {
      key: "bisats_neg",
      name: "Subordinate clause + inte (BIFF)",
      short: "Bisats + inte (BIFF)",
      rule: "Main clause keeps V2. After a subjunction (att, eftersom, om, när), BIFF kicks in: subject → inte (or adverb) → finite verb."
    }
  ];

  const TYPE_MAP = {};
  SENTENCE_TYPES.forEach(t => { TYPE_MAP[t.key] = t; });

  const ROLE_NAMES = {
    S: "Subject",
    V: "Verb (2nd)",
    v: "Other verb",
    O: "Object",
    F: "1st-place phrase",
    A: "Adverb / inte",
    P: "Particle",
    C: "Subjunction",
    Q: "Question word",
    X: "Rest"
  };

  const RESEARCH_LINES = [
    {
      title: "Retrieval practice",
      body: "Every screen asks you to recall before showing the answer. Clicking 'Visa' shows it kindly and marks the item for sooner review."
    },
    {
      title: "The 85% sweet-spot rule",
      body: "Learning is fastest around 15% errors. The Zone meter tracks your last 50 answers (75–92% = Sweet spot) and offers gentle +2/−2 pace tweaks only with your yes."
    },
    {
      title: "FSRS spaced repetition",
      body: "Each word gets its own stability and difficulty curve, bringing it back right before you would forget — tuned to your chosen target retention (85% / 90% / 95%)."
    },
    {
      title: "Sleep replay (Morgonrepris)",
      body: "Sleep consolidates new memories. Your first session of a new day opens with a quick replay of yesterday's new words."
    },
    {
      title: "Many voices (phonetic training)",
      body: "Hearing two different Swedish speakers (Sofie and Mattias) trains your ear to recognize the word itself rather than one person's voice."
    },
    {
      title: "Guess first & prediction",
      body: "Guessing a new word's meaning before seeing it primes memory — even when you miss. In reviews, predicting a missing ending trains real-time listening."
    },
    {
      title: "Frequency first",
      body: "New words arrive in Kelly frequency rank order so every minute pays off immediately in everyday Swedish."
    },
    {
      title: "No crutch — explanations after",
      body: "Role colours stay hidden until a wrong try, hints grade the item Hard, and grammar explanations arrive after your attempt."
    },
    {
      title: "Interleaving",
      body: "Reviews mix words, task styles, and all 7 sentence patterns so you learn to choose the right grammar on the fly."
    },
    {
      title: "A daily cap that is really daily",
      body: "Your new-words-per-day cap counts across every session today, and due reviews always come before new words so your queue stays calm."
    },
    {
      title: "A small daily pass mark",
      body: "'Dagen klar' takes just 10 graded answers + 1 new word card — small enough to keep your streak alive on busy evenings."
    },
    {
      title: "Production beats recognition",
      body: "Typing words and building sentences earn more XP and can grade Easy; multiple choice can never grade Easy."
    },
    {
      title: "Fast-track with retrieval proof (Jag kan det)",
      body: "Already know a word? Tap 'Jag kan det' to prove it by typing the word and building a tricky sentence on the first try — retrieval proof instead of assuming, starting it with a multi-week FSRS interval without using your daily new-word cap."
    }
  ];

  const FALLBACK_DISTRACTORS = [
    "to suggest", "society", "moreover, besides", "actually",
    "to try", "permission", "probably", "to avoid"
  ];

  /* ---------- Date helpers (local calendar day) ---------- */
  function todayStr(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  /* ---------- Audio layer (HARD_AUDIO -> shared Speech -> browser TTS) ---------- */
  function hasSwedishSpeech(text) {
    if (typeof Speech === "undefined") return false;
    if (text && typeof Speech.fileFor === "function" && Speech.fileFor(text)) return true;
    if (typeof Speech.pick === "function") Speech.pick();
    return typeof Speech.available === "function" && Speech.available();
  }

  const HardAudio = {
    cache: {},
    lookup(text, voice) {
      if (typeof window.HARD_AUDIO === "undefined" || !window.HARD_AUDIO) return null;
      const raw = String(text || "").toLowerCase().trim();
      if (!raw) return null;
      const stripped = raw.replace(/^[„“”"]+/, "").replace(/[.!?,„“”"]+$/, "");
      const prefix = voice === "B" ? "B|" : "";
      if (window.HARD_AUDIO[prefix + raw]) return window.HARD_AUDIO[prefix + raw];
      if (window.HARD_AUDIO[prefix + stripped]) return window.HARD_AUDIO[prefix + stripped];
      return null; // no silent swap to the other voice: play() decides what to do
    },
    // A male Swedish browser voice (Edge has "Mattias Online"; iPhone may have "Oskar"), or null
    maleVoice() {
      if (!("speechSynthesis" in window)) return null;
      const vs = speechSynthesis.getVoices().filter(v => /^sv/i.test(v.lang));
      return vs.find(v => /mattias/i.test(v.name)) || vs.find(v => /oskar|bengt|alvar|\bmale\b/i.test(v.name)) || null;
    },
    sayVoiceB(text) {
      const v = this.maleVoice();
      if (!v) return false;
      if (typeof Speech !== "undefined") Speech.stopAll();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "sv-SE";
      u.rate = 0.88;
      u.voice = v;
      speechSynthesis.speak(u);
      return true;
    },
    noteBMissing() {
      if (this.bNoted) return;
      this.bNoted = true;
      if (typeof toast === "function") {
        toast("🎙️ Mattias has not recorded this word yet, so you hear Sofie. His recordings are being added.", 6000);
      }
    },
    hasClip(text, voice) {
      return !!this.lookup(text, voice || "A");
    },
    play(text, voice, silentAutoplay, onUnavailable) {
      if (!text) return;
      let f = this.lookup(text, voice || "A");
      if (!f && voice === "B") {
        // No Mattias clip yet: a male browser voice if this device has one, else Sofie's clip and say so once
        if (!silentAutoplay && this.sayVoiceB(text)) return;
        f = this.lookup(text, "A");
        if (f && !silentAutoplay) this.noteBMissing();
      }
      if (f) {
        try {
          if (typeof Speech !== "undefined") Speech.stopAll();
          const a = this.cache[f] || (this.cache[f] = new Audio("audio/" + f));
          a.onended = null;
          a.currentTime = 0;
          a.playbackRate = 1;
          if (typeof Speech !== "undefined") Speech.now = a;
          const p = a.play();
          if (p && typeof p.catch === "function") {
            p.catch(() => {
              if (!silentAutoplay && hasSwedishSpeech(text)) {
                Speech.say(text);
              } else if (typeof onUnavailable === "function") {
                onUnavailable();
              }
            });
          }
          return;
        } catch (e) {
          // fall through to Speech
        }
      }
      if (!silentAutoplay && typeof Speech !== "undefined") {
        if (hasSwedishSpeech(text)) {
          Speech.say(text);
        } else if (typeof onUnavailable === "function") {
          onUnavailable();
        } else {
          Speech.say(text);
        }
      } else if (typeof onUnavailable === "function" && !hasSwedishSpeech(text)) {
        onUnavailable();
      }
    }
  };

  /* ---------- Storage (sv_hard_v1) ---------- */
  function defaultState() {
    return {
      version: 1,
      cards: {},
      days: {},
      settings: {
        newPerDay: 10,
        retention: 0.90,
        taskBias: "normal"
      },
      zone: {
        history: [],
        dailyZones: [],
        offerDismissedDay: ""
      },
      streak: { lastPassDay: "", days: 0 },
      xp: 0,
      voiceToggle: 0
    };
  }

  let state = defaultState();

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") {
        state = Object.assign(defaultState(), raw);
        state.settings = Object.assign(defaultState().settings, raw.settings || {});
        state.zone = Object.assign(defaultState().zone, raw.zone || {});
        state.streak = Object.assign(defaultState().streak, raw.streak || {});
        state.cards = raw.cards || {};
        state.days = raw.days || {};
      }
    } catch (e) {
      state = defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function getDayRec(dayKey) {
    const k = dayKey || todayStr();
    if (!state.days[k]) {
      state.days[k] = {
        newStarted: [],
        knownSkipped: [],
        graded: 0,
        newCardsDone: 0,
        passed: false,
        morgonDone: false
      };
    }
    if (!Array.isArray(state.days[k].newStarted)) state.days[k].newStarted = [];
    if (!Array.isArray(state.days[k].knownSkipped)) state.days[k].knownSkipped = [];
    return state.days[k];
  }

  function markNewWordStarted(wordId) {
    const drec = getDayRec();
    if (!drec.newStarted.includes(wordId)) {
      drec.newStarted.push(wordId);
      saveState();
    }
  }

  function awardXP(n) {
    if (!(n > 0)) return;
    state.xp = (state.xp || 0) + n;
    saveState();
    if (typeof Store !== "undefined" && typeof Store.addXP === "function") {
      Store.addXP(n);
    }
    const sEl = $("#hw-sess-xp");
    if (sEl && session) sEl.textContent = "+" + session.xp + " XP";
  }

  function recordZoneAnswer(ok) {
    state.zone.history.push(ok ? 1 : 0);
    if (state.zone.history.length > 50) {
      state.zone.history = state.zone.history.slice(-50);
    }
    const day = todayStr();
    const drec = getDayRec(day);
    drec.graded = (drec.graded || 0) + 1;

    // Update daily zone snapshot once today has >= 5 graded answers
    if (drec.graded >= 5 && state.zone.history.length >= 5) {
      const acc = zoneAccuracy();
      const idx = state.zone.dailyZones.findIndex(z => z.day === day);
      const entry = { day: day, acc: acc, n: drec.graded };
      if (idx >= 0) state.zone.dailyZones[idx] = entry;
      else state.zone.dailyZones.push(entry);
      if (state.zone.dailyZones.length > 14) {
        state.zone.dailyZones = state.zone.dailyZones.slice(-14);
      }
    }

    checkDayPass();
    saveState();
  }

  function checkDayPass() {
    const day = todayStr();
    const drec = getDayRec(day);
    if (drec.passed) return false;
    const needNew = hasUnseenWords() ? 1 : 0;
    if (drec.graded >= 10 && drec.newCardsDone >= needNew) {
      drec.passed = true;
      const yest = todayStr(-1);
      if (state.streak.lastPassDay === yest) {
        state.streak.days = (state.streak.days || 0) + 1;
      } else if (state.streak.lastPassDay !== day) {
        state.streak.days = 1;
      }
      state.streak.lastPassDay = day;
      saveState();
      if (typeof confetti === "function") confetti(42);
      if (typeof Sfx !== "undefined") Sfx.win();
      if (typeof toast === "function") {
        toast("🎉 <b>Dagen klar!</b> You hit today's pass mark (10 graded answers + new word card). Streak: <b>" + state.streak.days + "</b>!", 6500);
      }
      return true;
    }
    return false;
  }

  function zoneAccuracy() {
    const h = state.zone.history;
    if (!h.length) return null;
    const sum = h.reduce((a, b) => a + b, 0);
    return sum / h.length;
  }

  function zoneInfo() {
    const h = state.zone.history;
    const acc = zoneAccuracy();
    if (h.length < 5) {
      return {
        status: "warm",
        label: "Warming up",
        pct: acc == null ? 0 : Math.round(acc * 100),
        count: h.length,
        desc: "Answer " + (5 - h.length) + " more to calibrate your 85% sweet spot."
      };
    }
    const pct = Math.round(acc * 100);
    if (acc < 0.75) {
      return {
        status: "hard",
        label: "Too hard",
        pct: pct,
        count: h.length,
        desc: "Below 75% over the last " + h.length + " answers — lighter reviews or fewer new words will feel smoother."
      };
    }
    if (acc > 0.92) {
      return {
        status: "easy",
        label: "Too easy",
        pct: pct,
        count: h.length,
        desc: "Above 92% over the last " + h.length + " answers — you're ready for slightly trickier tasks."
      };
    }
    return {
      status: "sweet",
      label: "Sweet spot",
      pct: pct,
      count: h.length,
      desc: "Right in the 75–92% learning zone over the last " + h.length + " answers."
    };
  }

  function getPendingZoneOffer() {
    const day = todayStr();
    if (state.zone.offerDismissedDay === day) return null;
    const dz = state.zone.dailyZones.filter(z => z.n >= 5);
    if (dz.length < 2) return null;
    const a = dz[dz.length - 2];
    const b = dz[dz.length - 1];
    if (a.acc > 0.92 && b.acc > 0.92) {
      return {
        dir: "up",
        text: "Two easy days in a row (>92%). Raise new words/day by +2 (to " + Math.min(30, state.settings.newPerDay + 2) + ") and use harder review tasks?"
      };
    }
    if (a.acc < 0.75 && b.acc < 0.75) {
      return {
        dir: "down",
        text: "Two tough days in a row (<75%). Lower new words/day by −2 (to " + Math.max(2, state.settings.newPerDay - 2) + ") and use easier review tasks?"
      };
    }
    return null;
  }

  /* ---------- Dataset state ---------- */
  let isDemoData = false;
  let wordsById = {};
  let playableWords = []; // sorted by rank ascending
  let indexWords = [];

  function shownForm(word) {
    if (word.pos === "noun" && word.forms && word.forms.noun) {
      const n = word.forms.noun;
      const sg = n.indef_sg || word.lemma;
      if (/^(en|ett)\s+/i.test(sg)) return sg;
      if (n.gender) return n.gender + " " + sg;
      return sg;
    }
    return word.lemma;
  }

  function hasUnseenWords() {
    return playableWords.some(w => !state.cards[w.id]);
  }

  function getMorgonWords() {
    const today = todayStr();
    const drec = getDayRec(today);
    if (drec.morgonDone) return [];
    const yest = todayStr(-1);
    const yrec = state.days[yest];
    if (!yrec || !yrec.newStarted || !yrec.newStarted.length) return [];
    return yrec.newStarted
      .map(id => wordsById[id])
      .filter(w => w && state.cards[w.id] && state.cards[w.id].last !== today);
  }

  function getDueReviews() {
    const today = todayStr();
    const morgonIds = new Set(getMorgonWords().map(w => w.id));
    const due = [];
    for (const w of playableWords) {
      const c = state.cards[w.id];
      if (!c) continue;
      if (morgonIds.has(w.id)) continue;
      if (c.due <= today) {
        const t = FSRS.daysBetween(c.last, today);
        const R = FSRS.retrievability(t, c.S);
        due.push({ word: w, card: c, R: R });
      }
    }
    // Most urgent (lowest retrievability, then lowest S) first
    due.sort((a, b) => (a.R - b.R) || (a.card.S - b.card.S));
    return due.map(x => x.word);
  }

  function getNewWordsRemaining() {
    const today = todayStr();
    const drec = getDayRec(today);
    const inProgressToday = drec.newStarted
      .map(id => wordsById[id])
      .filter(w => w && !state.cards[w.id]);
    const inProgIds = new Set(inProgressToday.map(w => w.id));
    const capLeft = Math.max(0, state.settings.newPerDay - drec.newStarted.length);
    const freshUnseen = playableWords.filter(w => !state.cards[w.id] && !inProgIds.has(w.id));
    return inProgressToday.concat(freshUnseen.slice(0, capLeft));
  }

  function nextVoice() {
    state.voiceToggle = (state.voiceToggle || 0) + 1;
    saveState();
    return state.voiceToggle % 2 === 1 ? "A" : "B";
  }

  /* ---------- Lenient typing & letter diff ---------- */
  function normalizeTyped(s) {
    return String(s || "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ")
      .replace(/^(en|ett|att)\s+/i, "")
      .replace(/[.!?,]+$/, "");
  }

  function matchesTargetWord(typed, word) {
    const t = normalizeTyped(typed);
    if (!t) return false;
    const targets = [normalizeTyped(word.lemma), normalizeTyped(shownForm(word))];
    return targets.includes(t);
  }

  function matchesTargetString(typed, target) {
    const t = normalizeTyped(typed);
    const exp = normalizeTyped(target);
    return !!t && t === exp;
  }

  function renderLetterDiff(typedRaw, expectedRaw) {
    const a = String(typedRaw || "").trim();
    const b = String(expectedRaw || "").trim();
    const al = a.toLowerCase();
    const bl = b.toLowerCase();
    const m = al.length, n = bl.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = al[i] === bl[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const out = [];
    let i = 0, j = 0;
    while (i < m && j < n) {
      if (al[i] === bl[j]) {
        out.push('<span class="d-ok">' + esc(b[j]) + "</span>");
        i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        out.push('<span class="d-extra">' + esc(a[i]) + "</span>");
        i++;
      } else {
        out.push('<span class="d-miss">' + esc(b[j]) + "</span>");
        j++;
      }
    }
    while (i < m) { out.push('<span class="d-extra">' + esc(a[i++]) + "</span>"); }
    while (j < n) { out.push('<span class="d-miss">' + esc(b[j++]) + "</span>"); }
    return '<div class="hw-diff" aria-label="Letter comparison">' + out.join("") + "</div>";
  }

  /* ---------- Slot Diagram builder ---------- */
  function mapMainClauseSlots(chunks, sentType) {
    const boxes = {
      first: [],
      verb: [],
      subj: [],
      adv: [],
      rest: []
    };
    let seenVerb = false;
    let subjectInFirst = false;

    chunks.forEach((ch, idx) => {
      if (idx === 0 && ch.r === "V") {
        // Yes/no question starts with V
        boxes.verb.push(ch.t);
        seenVerb = true;
      } else if (idx === 0 && (ch.r === "S" || ch.r === "F" || ch.r === "Q")) {
        boxes.first.push(ch.t);
        if (ch.r === "S") subjectInFirst = true;
      } else if (!seenVerb && ch.r === "V") {
        boxes.verb.push(ch.t);
        seenVerb = true;
      } else if (ch.r === "S" && !subjectInFirst && boxes.subj.length === 0) {
        boxes.subj.push(ch.t);
      } else if (ch.r === "A" && boxes.rest.length === 0) {
        boxes.adv.push(ch.t);
      } else {
        boxes.rest.push(ch.t);
      }
    });

    const isYesNoQ = sentType === "question" && chunks.length > 0 && chunks[0].r === "V";
    return [
      { label: "1st place", text: boxes.first.join(" "), empty: isYesNoQ ? "— (yes/no)" : "—" },
      { label: "VERB (2nd)", text: boxes.verb.join(" "), empty: "—", cls: "v2" },
      { label: "subject", text: boxes.subj.join(" "), empty: subjectInFirst ? "— (in 1st)" : "—" },
      { label: "inte / adverb", text: boxes.adv.join(" "), empty: "—" },
      { label: "rest", text: boxes.rest.join(" "), empty: "—" }
    ];
  }

  function mapBisatsSlots(subChunks) {
    const boxes = { c: [], s: [], a: [], v: [], rest: [] };
    let seenV = false;
    subChunks.forEach(ch => {
      if (ch.r === "C" && boxes.c.length === 0) boxes.c.push(ch.t);
      else if (ch.r === "S" && boxes.s.length === 0) boxes.s.push(ch.t);
      else if (ch.r === "A" && !seenV) boxes.a.push(ch.t);
      else if ((ch.r === "V" || ch.r === "v") && !seenV) { boxes.v.push(ch.t); seenV = true; }
      else boxes.rest.push(ch.t);
    });
    return [
      { label: "subjunction", text: boxes.c.join(" "), empty: "—" },
      { label: "subject", text: boxes.s.join(" "), empty: "—" },
      { label: "inte / adverb", text: boxes.a.join(" "), empty: "—", cls: "biff" },
      { label: "verb", text: boxes.v.join(" "), empty: "—", cls: "v2" },
      { label: "rest", text: boxes.rest.join(" "), empty: "—" }
    ];
  }

  function renderSlotRow(slots) {
    return '<div class="hw-slot-grid">' + slots.map(s =>
      `<div class="hw-slot-box ${s.cls || ""}">
        <div class="sh">${esc(s.label)}</div>
        <div class="sv ${s.text ? "" : "empty"}">${esc(s.text || s.empty)}</div>
      </div>`
    ).join("") + "</div>";
  }

  function renderSlotDiagram(sentence) {
    const chunks = sentence.chunks || [];
    if (sentence.type === "bisats_neg") {
      const cIdx = chunks.findIndex(c => c.r === "C");
      if (cIdx > 0) {
        const mainChunks = chunks.slice(0, cIdx);
        const subChunks = chunks.slice(cIdx);
        return `
          <div class="hw-diagram-wrap">
            <div class="hw-diagram-label">Main clause (V2 — verb in 2nd place)</div>
            ${renderSlotRow(mapMainClauseSlots(mainChunks, "subject_first"))}
            <div class="hw-diagram-label">Clause after „${esc(subChunks[0].t)}” (BIFF — inte before verb)</div>
            ${renderSlotRow(mapBisatsSlots(subChunks))}
          </div>`;
      }
    }
    return `
      <div class="hw-diagram-wrap">
        <div class="hw-diagram-label">Word-order slots (V2)</div>
        ${renderSlotRow(mapMainClauseSlots(chunks, sentence.type))}
      </div>`;
  }

  /* ---------- Chunk shuffling helper ---------- */
  function prepareShuffledChunks(sentence) {
    const items = sentence.chunks.map((c, idx) => {
      let disp = c.t;
      if (idx === 0 && !c.pn && disp.length > 0) {
        disp = disp[0].toLowerCase() + disp.slice(1);
      }
      return {
        uid: idx,
        disp: disp,
        orig: c.t,
        norm: c.t.toLowerCase(),
        r: c.r
      };
    });
    let sh = shuffle(items);
    if (items.length > 1 && sh.map(x => x.norm).join(" ") === items.map(x => x.norm).join(" ")) {
      sh = sh.slice().reverse();
    }
    return sh;
  }

  /* ---------- Navigation & Session State ---------- */
  const app = $("#app");
  let screen = "home";
  let session = null;

  function demoBadgeHtml() {
    return isDemoData ? '<div class="hw-demo-tag" id="demo-tag">🧪 demo data (fixture)</div>' : "";
  }

  /* ======================== HOME SCREEN ======================== */
  function renderHome() {
    screen = "home";
    session = null;
    const today = todayStr();
    const drec = getDayRec(today);
    const morgon = getMorgonWords();
    const due = getDueReviews();
    const newLeft = getNewWordsRemaining();
    const zi = zoneInfo();
    const offer = getPendingZoneOffer();
    const learnedCount = Object.keys(state.cards).length;
    const totalCount = playableWords.length;

    const hasWork = morgon.length > 0 || due.length > 0 || newLeft.length > 0;
    let startLabel = "Start today's session ▸";
    let planSummary = "Reviews come first, then today's new words.";
    if (morgon.length > 0) {
      startLabel = "Start Morgonrepris (" + morgon.length + ") ▸";
      planSummary = "Morning replay of yesterday's words first, then due reviews and new words.";
    } else if (due.length > 0) {
      startLabel = "Start reviews (" + due.length + " due) ▸";
      planSummary = "Clear due reviews first, then learn up to " + newLeft.length + " new word" + (newLeft.length === 1 ? "" : "s") + ".";
    } else if (newLeft.length > 0 && hasNewWordInProgress()) {
      startLabel = "Continue where you left off ▸";
      planSummary = "You stopped in the middle of a word. Pick up at the same step and sentence.";
    } else if (newLeft.length > 0) {
      startLabel = "Learn new word ▸";
      planSummary = "No reviews due right now — jump into today's new words in frequency order.";
    } else {
      planSummary = "All due reviews and today's new-word cap are done. Calm rest beats cramming!";
    }

    const needNew = hasUnseenWords() ? 1 : 0;
    const gradedPct = Math.min(100, Math.round((drec.graded / 10) * 100));
    const newPct = needNew ? Math.min(100, Math.round((drec.newCardsDone / needNew) * 100)) : 100;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}

        ${offer ? `
          <div class="hw-offer" id="zone-offer">
            <span>🎯 ${esc(offer.text)}</span>
            <div class="hw-offer-btns">
              <button class="btn primary" id="offer-yes">Yes</button>
              <button class="btn" id="offer-no">No, keep as is</button>
            </div>
          </div>` : ""}

        <div class="card hw-plan-card">
          <div class="hw-plan-top">
            <div>
              <h2 class="hw-plan-title">Today's plan</h2>
              <p class="hw-plan-sub">${esc(planSummary)}</p>
            </div>
            ${totalCount < 1000
              ? `<span class="hw-ready-line" id="hw-ready-count">${totalCount} of 1000 words ready</span>`
              : ""}
          </div>
          <div class="hw-plan-rows">
            ${morgon.length > 0 ? `
              <div class="hw-plan-pill highlight">
                <div class="num">🌅 ${morgon.length}</div>
                <div class="lbl">Morgonrepris (yesterday's words)</div>
              </div>` : ""}
            <div class="hw-plan-pill">
              <div class="num">${due.length}</div>
              <div class="lbl">Reviews due</div>
            </div>
            <div class="hw-plan-pill">
              <div class="num">${newLeft.length}</div>
              <div class="lbl">New words left today (cap ${state.settings.newPerDay}/day)</div>
            </div>
          </div>
          <div class="hw-start-row">
            ${hasWork
              ? `<button class="btn gold hw-start-btn" id="start-btn" data-enter-action="1">${esc(startLabel)}</button>`
              : `<button class="btn primary hw-start-btn" id="extra-review-btn">Practice learned words ▸</button>`}
            ${!hasWork && learnedCount === 0
              ? `<span class="hw-small">No playable words loaded.</span>` : ""}
          </div>
        </div>

        <div class="hw-grid-2">
          <div class="card">
            <div class="hw-meter-head">
              <h3>85% Zone meter</h3>
              <span class="hw-zone-badge ${zi.status}">${esc(zi.label)}${zi.count ? " · " + zi.pct + "%" : ""}</span>
            </div>
            <div class="hw-zone-bar" title="Sweet spot: 75%–92%">
              <div class="hw-zone-sweetband"></div>
              <div class="hw-zone-fill" style="width:${zi.pct}%"></div>
            </div>
            <div class="hw-small">${esc(zi.desc)}</div>
          </div>

          <div class="card">
            <div class="hw-meter-head">
              <h3>Dagen klar</h3>
              <span class="hw-zone-badge ${drec.passed ? "sweet" : "warm"}">${drec.passed ? "✓ Passed" : "Daily pass mark"}</span>
            </div>
            <div class="hw-pass-row">
              <div>
                <div class="hw-pass-item"><span>Graded answers</span><b>${Math.min(drec.graded, 10)} / 10</b></div>
                <div class="hw-pass-bar"><i style="width:${gradedPct}%"></i></div>
              </div>
              <div>
                <div class="hw-pass-item"><span>New word card</span><b>${drec.newCardsDone} / ${needNew}</b></div>
                <div class="hw-pass-bar"><i style="width:${newPct}%"></i></div>
              </div>
            </div>
            ${drec.passed ? `<div class="hw-pass-done">🎉 Dagen klar! Today's goal is banked.</div>` : ""}
          </div>
        </div>

        <div class="hw-stats-strip">
          <div class="card hw-stat-box">
            <div class="num">🔥 ${state.streak.days || 0}</div>
            <div class="lbl">Pass-day streak</div>
          </div>
          <div class="card hw-stat-box">
            <div class="num">⭐ ${state.xp || 0}</div>
            <div class="lbl">Svåra ord XP</div>
          </div>
          <div class="card hw-stat-box">
            <div class="num">${learnedCount}<span style="font-size:.95rem;color:var(--dim)"> / ${totalCount}</span></div>
            <div class="lbl">Words started</div>
          </div>
        </div>

        <div class="hw-nav-row">
          <button class="btn hw-nav-btn" id="nav-mywords">📚 My words</button>
          <button class="btn hw-nav-btn" id="nav-guide">📘 Grammar guide</button>
          <button class="btn hw-nav-btn" id="nav-why">🧠 Why it works</button>
          <button class="btn hw-nav-btn" id="nav-settings">⚙️ Settings</button>
        </div>
      </div>
    `;

    if (offer) {
      $("#offer-yes").onclick = () => {
        if (offer.dir === "up") {
          state.settings.newPerDay = Math.min(30, state.settings.newPerDay + 2);
          state.settings.taskBias = "harder";
        } else {
          state.settings.newPerDay = Math.max(2, state.settings.newPerDay - 2);
          state.settings.taskBias = "easier";
        }
        state.zone.offerDismissedDay = today;
        saveState();
        Sfx.ok();
        renderHome();
      };
      $("#offer-no").onclick = () => {
        state.zone.offerDismissedDay = today;
        saveState();
        Sfx.click();
        renderHome();
      };
    }

    const startBtn = $("#start-btn");
    if (startBtn) startBtn.onclick = startTodaySession;
    const extraBtn = $("#extra-review-btn");
    if (extraBtn) extraBtn.onclick = startExtraPractice;

    $("#nav-mywords").onclick = renderMyWords;
    $("#nav-guide").onclick = renderGrammarGuide;
    $("#nav-why").onclick = renderWhyItWorks;
    $("#nav-settings").onclick = renderSettings;
  }

  /* ======================== SESSION ORCHESTRATION ======================== */
  function startTodaySession() {
    const morgon = getMorgonWords();
    if (morgon.length > 0) {
      return startReviewQueue(morgon, { isMorgon: true });
    }
    const due = getDueReviews();
    if (due.length > 0) {
      return startReviewQueue(due, { isMorgon: false });
    }
    const newWords = getNewWordsRemaining();
    if (newWords.length > 0) {
      return startNewWordQueue(newWords);
    }
    renderHome();
  }

  function startExtraPractice() {
    const learned = playableWords.filter(w => !!state.cards[w.id]);
    if (!learned.length) return renderHome();
    startReviewQueue(shuffle(learned).slice(0, 10), { isMorgon: false, isExtra: true });
  }

  function sessionBarHtml(label, pct) {
    const combo = session ? session.combo : 0;
    const sxp = session ? session.xp : 0;
    return `
      <div class="hw-sessbar">
        <button class="btn hw-back-inline" id="sess-home">← Plan</button>
        <span class="chip">${esc(label)}</span>
        <div class="bar"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>
        ${combo >= 2 ? `<span class="chip hw-combo">🔥 ${combo}</span>` : ""}
        <span class="chip" id="hw-sess-xp">+${sxp} XP</span>
      </div>`;
  }

  function bindSessionHome() {
    const b = $("#sess-home");
    if (b) b.onclick = () => {
      if (typeof Speech !== "undefined") Speech.stopAll();
      renderHome();
    };
  }

  /* ======================== NEW WORD FLOW (a -> b -> c -> d) ======================== */
  /* Today's new-word list and where the learner is in each word. Kept in state.newProg so a reload,
     a closed phone tab or "← Plan" resumes at the same word and sentence. Reset each day. */
  function newProgStore() {
    const today = todayStr();
    if (!state.newProg || state.newProg.day !== today) {
      state.newProg = { day: today, ids: [], cur: null, byId: {} };
    }
    if (!Array.isArray(state.newProg.ids)) state.newProg.ids = [];
    if (!state.newProg.byId) state.newProg.byId = {};
    return state.newProg;
  }

  // stage = the step being viewed (guess/card/lab/recall/done); solved[i] = sentence i built or shown
  function wordProg(word) {
    const st = newProgStore();
    let p = st.byId[word.id];
    if (!p) p = st.byId[word.id] = { stage: "guess", labIdx: 0, solved: [], misses: 0, hints: 0 };
    if (!Array.isArray(p.solved)) p.solved = [];
    return p;
  }

  function setProg(word, patch) {
    Object.assign(wordProg(word), patch || {});
    const st = newProgStore();
    st.cur = word.id;
    if (session && session.mode === "new") st.ids = session.words.map(w => w.id);
    saveState();
  }

  function isWordDone(word) {
    return !!(word && state.cards[word.id]);
  }

  function hasNewWordInProgress() {
    const st = state.newProg;
    if (!st || st.day !== todayStr() || !st.cur) return false;
    const w = wordsById[st.cur];
    const p = st.byId && st.byId[st.cur];
    return !!(w && p && !isWordDone(w) && p.stage !== "guess");
  }

  function startNewWordQueue(fresh) {
    const st = newProgStore();
    const saved = st.ids.map(id => wordsById[id]).filter(Boolean);
    const have = new Set(saved.map(w => w.id));
    const words = saved.concat(fresh.filter(w => !have.has(w.id)));
    session = {
      mode: "new",
      words: words,
      wIdx: 0,
      stage: "guess", // guess -> card -> lab -> recall -> done
      combo: 0,
      xp: 0,
      currentSentence: null,
      currentWord: words[0]
    };
    st.ids = words.map(w => w.id);
    let start = words.findIndex(w => w.id === st.cur && !isWordDone(w));
    if (start < 0) start = words.findIndex(w => !isWordDone(w));
    goWord(start < 0 ? 0 : start);
  }

  function currentNewWord() {
    return session.words[session.wIdx];
  }

  function nextOpenWordIdx() {
    const n = session.words.length;
    for (let k = 1; k <= n; k++) {
      const j = (session.wIdx + k) % n;
      if (!isWordDone(session.words[j])) return j;
    }
    return -1;
  }

  // Open word j at the step the learner last viewed (finished words open on their word card)
  function goWord(j) {
    if (!session || j < 0 || j >= session.words.length) return;
    if (typeof Speech !== "undefined") Speech.stopAll();
    session.wIdx = j;
    const w = session.words[j];
    const p = wordProg(w);
    setProg(w);
    if (isWordDone(w) || p.stage === "card" || p.stage === "done") return renderWordCardStage();
    if (p.stage === "lab") return renderLabStage();
    if (p.stage === "recall") return renderRecallStage();
    return renderGuessStage();
  }

  // k = -1 word card, 0..n-1 a lab sentence, n = final recall
  function goSentence(k) {
    const w = currentNewWord();
    const n = (w.sentences || []).length;
    if (typeof Speech !== "undefined") Speech.stopAll();
    if (k < 0) return renderWordCardStage();
    if (k >= n) {
      if (isWordDone(w)) return;
      setProg(w, { stage: "recall" });
      return renderRecallStage();
    }
    setProg(w, isWordDone(w) ? { labIdx: k } : { stage: "lab", labIdx: k });
    renderLabStage();
  }

  function goNextOpenWord() {
    const j = nextOpenWordIdx();
    if (j >= 0) return goWord(j);
    renderSessionDone();
  }

  function goNextWord() {
    if (session.wIdx + 1 < session.words.length) return goWord(session.wIdx + 1);
    const j = nextOpenWordIdx();
    if (j >= 0) return goWord(j);
    renderSessionDone();
  }

  /* Back/next row under the session bar: last word · last sentence · next sentence · next word */
  function mountNewNav(kind) {
    const bar = $(".hw-sessbar");
    if (!bar || !session || session.mode !== "new") return;
    const w = currentNewWord();
    const n = (w.sentences || []).length;
    const p = wordProg(w);
    const done = isWordDone(w);
    let prevS = null;
    let nextS = null;
    if (kind === "card") {
      nextS = 0;
    } else if (kind === "lab") {
      prevS = p.labIdx - 1;
      nextS = p.labIdx + 1 < n || !done ? p.labIdx + 1 : null;
    } else if (kind === "recall") {
      prevS = n - 1;
    }
    const prevWord = session.wIdx > 0;
    const nextWord = session.wIdx + 1 < session.words.length || nextOpenWordIdx() >= 0;
    const prevSLabel = prevS === -1 ? "◀ Word card" : "◀ Last sentence";
    const nextSLabel = nextS === n ? "Final recall ▶" : "Next sentence ▶";
    const nextWLabel = session.wIdx + 1 < session.words.length ? "Next word ⏭" : "First skipped word ⏭";
    bar.insertAdjacentHTML("afterend", `
      <div class="hw-nav4" id="hw-nav4">
        <button class="btn" id="nav-prev-word" type="button" ${prevWord ? "" : "disabled"} title="Go back to the word before this one">⏮ Last word</button>
        <button class="btn" id="nav-prev-sent" type="button" ${prevS === null ? "disabled" : ""}>${prevSLabel}</button>
        <button class="btn" id="nav-next-sent" type="button" ${nextS === null ? "disabled" : ""} title="Skip ahead (nothing is graded)">${nextSLabel}</button>
        <button class="btn" id="nav-next-word" type="button" ${nextWord ? "" : "disabled"} title="Leave this word for later (it stays in today's list)">${nextWLabel}</button>
      </div>`);
    $("#nav-prev-word").onclick = () => goWord(session.wIdx - 1);
    $("#nav-next-word").onclick = goNextWord;
    $("#nav-prev-sent").onclick = () => { if (prevS !== null) goSentence(prevS); };
    $("#nav-next-sent").onclick = () => { if (nextS !== null) goSentence(nextS); };
  }

  function pickEnglishDistractors(word, count) {
    const used = new Set([word.en.toLowerCase()]);
    const cands = [];
    for (const w of indexWords) {
      if (w.id === word.id) continue;
      const key = String(w.en || "").toLowerCase();
      if (!key || used.has(key)) continue;
      used.add(key);
      cands.push(w.en);
    }
    let picked = sample(cands, count);
    if (picked.length < count) {
      for (const fb of FALLBACK_DISTRACTORS) {
        if (picked.length >= count) break;
        if (!used.has(fb.toLowerCase())) {
          used.add(fb.toLowerCase());
          picked.push(fb);
        }
      }
    }
    return picked;
  }

  /* ---- (a) Guess first ---- */
  function renderGuessStage() {
    screen = "new_guess";
    const word = currentNewWord();
    session.stage = "guess";
    session.currentWord = word;
    session.currentSentence = null;

    const drec = getDayRec();
    const knownUsed = drec.knownSkipped.length;
    const knownCapHit = knownUsed >= KNOWN_DAILY_CAP;

    const distractors = pickEnglishDistractors(word, 3);
    const options = shuffle([
      { en: word.en, right: true },
      ...distractors.map(en => ({ en: en, right: false }))
    ]);
    const displaySv = shownForm(word);

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("New word " + (session.wIdx + 1) + "/" + session.words.length + " · Step 1/4 Guess", 10)}
        <div class="card hw-stage-card">
          <div class="hw-stage-kicker">Step 1 of 4 · Guess first</div>
          <div class="hw-pretest-note">💡 Guessing first helps your brain grab onto the real meaning — even if you miss.</div>
          <div class="hw-big-word">
            <span>${esc(displaySv)}</span>
            <button class="speak" id="play-guess" data-space-audio="1" title="Hear word (Space)">🔊</button>
          </div>
          <div class="hw-choices" id="guess-choices">
            ${options.map((o, i) => `
              <button class="hw-choice" data-idx="${i}">
                <span class="knum">${i + 1}</span>
                <span>${esc(o.en)}</span>
              </button>`).join("")}
          </div>
          <div class="hw-noidea-row">
            <button class="hw-btn-ghost" id="btn-noidea" type="button">No idea (show me)</button>
            <button class="hw-btn-ghost hw-btn-known" id="btn-known" type="button" ${knownCapHit ? "disabled" : ""} title="${knownCapHit ? "Daily limit of 20 'Jag kan det' words reached" : "Prove you already know this word (type it + build 1 sentence)"}">${knownCapHit ? "Jag kan det (20/20 today)" : "Jag kan det (I know this)"}</button>
          </div>
          <div id="guess-after"></div>
        </div>
      </div>`;

    bindSessionHome();
    mountNewNav("guess");
    $("#play-guess").onclick = () => HardAudio.play(displaySv, "A", false);
    setTimeout(() => HardAudio.play(displaySv, "A", true), 250);

    let locked = false;
    function finishGuess(pickedIdx) {
      if (locked) return;
      locked = true;
      // Count this word as started today (daily cap across all sessions)
      markNewWordStarted(word.id);
      setProg(word, { stage: "card" });

      const btns = $$("#guess-choices .hw-choice");
      const rightIdx = options.findIndex(o => o.right);
      btns[rightIdx].classList.add("right");
      const hit = pickedIdx === rightIdx;
      if (pickedIdx >= 0 && !hit) btns[pickedIdx].classList.add("picked-miss");
      btns.forEach(b => { b.disabled = true; });
      $("#btn-noidea").disabled = true;
      $("#btn-known").disabled = true;

      if (hit) {
        Sfx.ok();
        session.xp += 4;
        awardXP(4);
      } else {
        Sfx.click();
      }

      $("#guess-after").innerHTML = `
        <div class="hw-feedback ${hit ? "ok" : "kind-miss"}">
          <div>${hit
            ? "✅ <b>Nice intuition!</b> „" + esc(displaySv) + "” means <b>" + esc(word.en) + "</b>."
            : "✨ Good warm-up! „" + esc(displaySv) + "” means <b>" + esc(word.en) + "</b>."}</div>
          <div class="hw-actions" style="justify-content:flex-start;margin-top:12px">
            <button class="btn primary" id="btn-to-card" data-enter-action="1">Open word card ▸</button>
          </div>
        </div>`;
      $("#btn-to-card").onclick = renderWordCardStage;
    }

    $$("#guess-choices .hw-choice").forEach(b => {
      b.onclick = () => finishGuess(+b.dataset.idx);
    });
    $("#btn-noidea").onclick = () => finishGuess(-1);
    $("#btn-known").onclick = () => {
      if (locked || knownCapHit) return;
      Sfx.click();
      renderKnownProofStep1();
    };
  }

  /* ---- "Jag kan det" quick proof: (a) type word -> (b) build object_first/bisats_neg ---- */
  function renderKnownProofStep1() {
    screen = "known_proof_type";
    const word = currentNewWord();
    session.stage = "known_type";
    session.currentWord = word;
    session.currentSentence = null;
    const displaySv = shownForm(word);
    let done = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("Jag kan det · Proof 1/2", 45)}
        <div class="card hw-stage-card hw-center" id="known-proof-card">
          <div class="hw-stage-kicker">Jag kan det · Proof 1 of 2 · Type the Swedish word</div>
          <p class="hw-small" style="margin:4px 0 6px">Prove it on the first try (no word card first). Type the Swedish word for:</p>
          <div class="hw-meaning">${esc(word.en)}</div>
          <div class="hw-small" style="margin-bottom:16px">(${esc(word.pos)}${word.forms && word.forms.noun ? " · " + esc(word.forms.noun.gender) + "-word" : ""})</div>

          <div>
            <input type="text" class="hw-input" id="known-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in Swedish…">
          </div>
          <div id="known-msg" class="hw-small" style="margin-top:8px"></div>

          <div class="hw-actions" id="known-actions">
            <button class="hw-btn-ghost" id="btn-known-teach" type="button">Actually, teach me this word</button>
            <button class="btn primary" id="btn-known-check" type="button" data-enter-action="1">Check ✓</button>
          </div>

          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();
    const inp = $("#known-input");
    setTimeout(() => inp.focus(), 50);

    function failToNormalFlow(typedVal, gaveUp) {
      if (done) return;
      done = true;
      inp.disabled = true;
      $("#known-actions").style.display = "none";
      $$("button", $("#known-actions")).forEach(b => { b.disabled = true; });
      Sfx.click();
      session.combo = 0;
      markNewWordStarted(word.id);
      HardAudio.play(displaySv, "A", true);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback kind-miss">
          <div>${gaveUp
            ? "✨ Good call — let's walk through „<b>" + esc(displaySv) + "</b>” normally so it sticks."
            : "✨ Close! „<b>" + esc(displaySv) + "</b>” is worth a quick walkthrough — let's do the normal card, lab, and recall."}</div>
          ${!gaveUp ? `<div>${renderLetterDiff(typedVal, word.lemma)}</div>` : ""}
          <div class="hw-actions" style="justify-content:flex-end;margin-top:12px">
            <button class="btn primary" id="btn-known-to-card" data-enter-action="1">Open word card ▸</button>
          </div>
        </div>`;
      $("#btn-known-to-card").onclick = renderWordCardStage;
    }

    $("#btn-known-teach").onclick = () => failToNormalFlow("", true);
    $("#btn-known-check").onclick = () => {
      if (done) return;
      const val = inp.value;
      if (!val.trim()) {
        $("#known-msg").textContent = "Type your Swedish answer first, or tap 'Actually, teach me this word'.";
        return;
      }
      if (matchesTargetWord(val, word)) {
        done = true;
        Sfx.ok();
        renderKnownProofStep2();
      } else {
        failToNormalFlow(val, false);
      }
    };
  }

  function renderKnownProofStep2() {
    screen = "known_proof_sent";
    const word = currentNewWord();
    const sents = word.sentences || [];
    const candidates = sents.filter(s => s.type === "object_first" || s.type === "bisats_neg");
    const sent = candidates.length ? sample(candidates, 1)[0] : sents[0];
    if (!sent) {
      // Defensive fallback if a word somehow has no sentences
      completeKnownWordEasy(word, null);
      return;
    }

    session.stage = "known_sent";
    session.currentWord = word;
    session.currentSentence = sent;
    const tInfo = TYPE_MAP[sent.type] || { name: sent.type, short: sent.type };
    const tiles = prepareShuffledChunks(sent);
    const expectedNorm = sent.chunks.map(c => c.t.toLowerCase()).join(" ");
    let solved = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("Jag kan det · Proof 2/2", 80)}
        <div class="card hw-stage-card" id="known-sent-card">
          <div class="hw-stage-kicker">Jag kan det · Proof 2 of 2 · Build one sentence (first try)</div>
          <div class="hw-type-pill">${esc(tInfo.name)}</div>
          <div class="hw-en-prompt">“${esc(sent.en)}”</div>

          <div id="builder-area">
            <div class="hw-slots" id="hw-slots">
              <span class="hw-slots-placeholder">Tap chunks below in Swedish word order…</span>
            </div>
            <div class="hw-bank" id="hw-bank">
              ${tiles.map(t => `
                <button class="hw-tile" type="button" data-uid="${t.uid}" data-norm="${esc(t.norm)}" data-role="${esc(t.r)}">
                  <span class="rtag">${esc(t.r)}</span>
                  <span class="ttxt">${esc(t.disp)}</span>
                </button>`).join("")}
            </div>
            <div class="hw-role-legend" id="role-legend" style="display:none">
              <span><b>S</b> Subject</span><span><b>V</b> Verb (2nd)</span><span><b>A</b> Adverb/inte</span>
              <span><b>O</b> Object</span><span><b>F</b> 1st-place</span><span><b>P</b> Particle</span><span><b>C</b> Subjunction</span>
            </div>
          </div>

          <div class="hw-actions" id="known-sent-actions">
            <button class="btn" id="btn-reset" type="button">↺ Reset</button>
            <button class="hw-btn-ghost" id="btn-known-giveup" type="button">Not sure — teach me</button>
            <button class="btn primary" id="btn-check" type="button" data-enter-action="1">Check ✓</button>
          </div>

          <div id="hw-feedback"></div>
        </div>
      </div>`;

    bindSessionHome();

    const area = $("#builder-area");
    const slots = $("#hw-slots");
    const bank = $("#hw-bank");
    const fb = $("#hw-feedback");

    function updatePlaceholder() {
      const hasTile = slots.querySelector(".hw-tile");
      let ph = slots.querySelector(".hw-slots-placeholder");
      if (hasTile && ph) ph.remove();
      if (!hasTile && !ph) {
        ph = document.createElement("span");
        ph.className = "hw-slots-placeholder";
        ph.textContent = "Tap chunks below in Swedish word order…";
        slots.appendChild(ph);
      }
    }

    $$(".hw-tile", area).forEach(tile => {
      tile.onclick = () => {
        if (solved) return;
        Sfx.click();
        if (tile.parentElement === bank) slots.appendChild(tile);
        else bank.appendChild(tile);
        updatePlaceholder();
      };
    });

    $("#btn-reset").onclick = () => {
      if (solved) return;
      $$(".hw-tile", slots).forEach(t => bank.appendChild(t));
      updatePlaceholder();
      Sfx.click();
    };

    function lockBuilder() {
      solved = true;
      area.classList.add("show-roles");
      const leg = $("#role-legend");
      if (leg) leg.style.display = "flex";
      $$(".hw-tile", area).forEach(t => { t.disabled = true; });
      const act = $("#known-sent-actions");
      if (act) {
        act.style.display = "none";
        $$("button", act).forEach(b => { b.disabled = true; });
      }
      HardAudio.play(sent.sv, "A", true);
    }

    function handleMiss() {
      if (solved) return;
      lockBuilder();
      Sfx.click();
      session.combo = 0;
      markNewWordStarted(word.id);

      fb.innerHTML = `
        <div class="hw-feedback kind-miss">
          <div>✨ Good check — that sentence order is tricky, so let's do the normal walkthrough for „<b>${esc(shownForm(word))}</b>”.</div>
          <div class="hw-sv-answer">
            <span>${esc(sent.sv)}</span>
            <button class="speak" id="play-sent" data-space-audio="1" title="Hear sentence (Space)">🔊</button>
          </div>
          ${sent.no_target_reason ? `<div class="hw-notarget">ℹ️ ${esc(sent.no_target_reason)}</div>` : ""}
          <div class="hw-explain">${esc(sent.explain)}</div>
          ${renderSlotDiagram(sent)}
          <div class="hw-actions" style="justify-content:flex-end;margin-top:14px">
            <button class="btn primary" id="btn-known-to-card" data-enter-action="1">Open word card ▸</button>
          </div>
        </div>`;
      $("#play-sent").onclick = () => HardAudio.play(sent.sv, "A", false);
      $("#btn-known-to-card").onclick = renderWordCardStage;
    }

    $("#btn-known-giveup").onclick = handleMiss;

    $("#btn-check").onclick = () => {
      if (solved) return;
      const inBank = $$(".hw-tile", bank).length;
      if (inBank > 0) {
        fb.innerHTML = `<div class="hw-feedback kind-miss">Place all ${sent.chunks.length} chunks into the box first.</div>`;
        return;
      }
      const attempt = $$(".hw-tile", slots).map(t => t.dataset.norm).join(" ");
      if (attempt === expectedNorm) {
        lockBuilder();
        completeKnownWordEasy(word, sent);
      } else {
        slots.classList.remove("shake");
        void slots.offsetWidth;
        slots.classList.add("shake");
        handleMiss();
      }
    };
  }

  function completeKnownWordEasy(word, sent) {
    const today = todayStr();
    const card = FSRS.review(null, FSRS.GRADES.EASY, today, state.settings.retention);
    card.learnedDay = today;
    card.knownSkipped = true;
    card.lastSentenceType = sent ? sent.type : null;
    state.cards[word.id] = card;

    const drec = getDayRec(today);
    drec.newStarted = drec.newStarted.filter(id => id !== word.id);
    if (!drec.knownSkipped.includes(word.id)) {
      drec.knownSkipped.push(word.id);
    }

    session.combo++;
    const pts = 20;
    session.xp += pts;
    awardXP(pts);
    Sfx.ok();
    saveState();

    // Preserve daily new-word cap: top up session.words if another unseen word is available
    const remInQueue = session.words.length - (session.wIdx + 1);
    const capLeft = Math.max(0, state.settings.newPerDay - drec.newStarted.length);
    if (remInQueue < capLeft) {
      const queuedIds = new Set(session.words.map(w => w.id));
      const extra = playableWords.find(w => !state.cards[w.id] && !queuedIds.has(w.id));
      if (extra) session.words.push(extra);
    }

    setProg(word, { stage: "done" });
    const hasMoreNew = nextOpenWordIdx() >= 0;
    const fb = $("#hw-feedback");
    if (!fb) {
      goNextOpenWord();
      return;
    }

    fb.innerHTML = `
      <div class="hw-feedback ok" id="known-pass-box">
        <div>
          ✅ <b>Nice — see you in a few weeks!</b>
          <span class="hw-grade-chip">FSRS: Easy · next in ${card.interval}d</span>
        </div>
        <div class="hw-small" style="margin-top:4px">
          +${pts} XP · Doesn't use your daily new-word cap (${drec.knownSkipped.length}/${KNOWN_DAILY_CAP} “Jag kan det” today).
        </div>
        ${sent ? `
          <div class="hw-sv-answer">
            <span>${esc(sent.sv)}</span>
            <button class="speak" id="play-sent" data-space-audio="1" title="Hear sentence (Space)">🔊</button>
          </div>
          ${sent.no_target_reason ? `<div class="hw-notarget">ℹ️ ${esc(sent.no_target_reason)}</div>` : ""}
          <div class="hw-explain">${esc(sent.explain)}</div>
          ${renderSlotDiagram(sent)}
        ` : ""}
        <div class="hw-actions" style="justify-content:flex-end;margin-top:14px">
          ${hasMoreNew
            ? `<button class="btn gold" id="btn-next-word" data-enter-action="1">Next new word ▸</button>`
            : `<button class="btn gold" id="btn-finish-new" data-enter-action="1">Finish session ▸</button>`}
        </div>
      </div>`;

    const ps = $("#play-sent");
    if (ps && sent) ps.onclick = () => HardAudio.play(sent.sv, "A", false);
    const nw = $("#btn-next-word");
    if (nw) nw.onclick = goNextOpenWord;
    const fn = $("#btn-finish-new");
    if (fn) fn.onclick = renderSessionDone;
  }

  /* ---- (b) Word Card ---- */
  function renderFormsHtml(word) {
    const f = word.forms || {};
    if (f.verb) {
      const v = f.verb;
      return `
        <div class="hw-forms-wrap">
          <table class="hw-forms-table">
            <thead>
              <tr><th>Infinitive</th><th>Present</th><th>Past</th><th>Supine</th><th>Imperative</th><th>Group</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>att ${esc(v.inf || word.lemma)}</td>
                <td>${esc(v.pres || "—")}</td>
                <td>${esc(v.past || "—")}</td>
                <td>${esc(v.supine || "—")}</td>
                <td>${esc(v.imper || "—")}</td>
                <td>${esc(v.group || "—")}${v.particle ? " (particle: " + esc(v.particle) + ")" : ""}</td>
              </tr>
            </tbody>
          </table>
        </div>`;
    }
    if (f.noun) {
      const n = f.noun;
      return `
        <div class="hw-forms-wrap">
          <table class="hw-forms-table">
            <thead>
              <tr><th>Gender</th><th>Indef. sg</th><th>Definite sg</th><th>Indef. pl</th><th>Definite pl</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>${esc(n.gender || "—")}</td>
                <td>${esc(n.indef_sg || word.lemma)}</td>
                <td>${esc(n.def_sg || "—")}</td>
                <td>${esc(n.indef_pl || "—")}</td>
                <td>${esc(n.def_pl || "—")}</td>
              </tr>
            </tbody>
          </table>
        </div>`;
    }
    if (f.adj) {
      const a = f.adj;
      return `
        <div class="hw-forms-wrap">
          <table class="hw-forms-table">
            <thead>
              <tr><th>en-form</th><th>ett-form</th><th>Plural / def</th><th>Comparative</th><th>Superlative</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>${esc(a.utr || word.lemma)}</td>
                <td>${esc(a.neu || "—")}</td>
                <td>${esc(a.pl_def || "—")}</td>
                <td>${esc(a.comp || "—")}</td>
                <td>${esc(a.sup || "—")}</td>
              </tr>
            </tbody>
          </table>
        </div>`;
    }
    return `<div class="hw-small" style="margin-bottom:14px">Invariable word — keeps the same spelling <b>${esc(word.lemma)}</b> in every sentence.</div>`;
  }

  // Word card body (head, meaning, voices, false friend, forms, info boxes); used by step 2 and the word sheet
  function wordCardInnerHtml(word, kicker) {
    const displaySv = shownForm(word);
    return `
          <div class="hw-card-head">
            <div>
              <div class="hw-stage-kicker">${esc(kicker)}</div>
              <div class="hw-big-word" style="justify-content:flex-start;margin:4px 0">${esc(displaySv)}</div>
            </div>
            <div class="hw-badges">
              <span class="hw-badge pos">${esc(word.pos)}</span>
              <span class="hw-badge cefr">${esc(word.cefr || "B1")}</span>
              <span class="hw-badge rank">Rank #${word.rank}</span>
            </div>
          </div>

          <div class="hw-meaning">${esc(word.en)}</div>
          ${word.en_more && word.en_more.length
            ? `<div class="hw-meaning-more">Also: ${esc(word.en_more.join(" · "))}</div>` : ""}

          <div class="hw-voices">
            <button class="hw-voice-btn" id="play-va" data-space-audio="1">🔊 Sofie (Voice A)</button>
            <button class="hw-voice-btn" id="play-vb">🔊 Mattias (Voice B)</button>
          </div>

          ${word.false_friend ? `
            <div class="hw-ff-banner">
              ⚠️ <b>False friend:</b> Looks like „<b>${esc(word.false_friend.looks_like)}</b>”,
              actually means <b>${esc(word.false_friend.actually)}</b>.
            </div>` : ""}

          ${renderFormsHtml(word)}

          <div class="hw-info-grid">
            <div class="hw-info-box">
              <div class="lbl">Why it's tricky</div>
              <div>${esc(word.why_hard)}</div>
            </div>
            <div class="hw-info-box">
              <div class="lbl">Memory hook</div>
              <div>${esc(word.hook)}</div>
            </div>
            <div class="hw-info-box">
              <div class="lbl">Sound tip${word.sound && word.sound.trap ? " · " + esc(word.sound.trap) : ""}${word.sound && word.sound.accent ? " · Accent " + word.sound.accent : ""}</div>
              <div>${esc((word.sound && word.sound.tip) || "Listen closely to both voices above.")}</div>
            </div>
          </div>`;
  }

  function bindWordCardVoices(word) {
    const displaySv = shownForm(word);
    $("#play-va").onclick = () => HardAudio.play(displaySv, "A", false);
    $("#play-vb").onclick = () => HardAudio.play(displaySv, "B", false);
  }

  function renderWordCardStage() {
    screen = "new_card";
    const word = currentNewWord();
    session.stage = "card";
    session.currentWord = word;
    session.currentSentence = null;
    const done = isWordDone(word);
    const p = wordProg(word);
    if (!done) setProg(word, { stage: "card" });
    const sents = word.sentences || [];
    const solvedCount = sents.filter((s, i) => p.solved[i]).length;
    const firstOpen = sents.findIndex((s, i) => !p.solved[i]);
    let labLabel = "Start Sentence Lab (" + sents.length + " patterns) ▸";
    if (done) labLabel = "See its " + sents.length + " sentences ▸";
    else if (solvedCount > 0 && firstOpen >= 0) labLabel = "Continue Sentence Lab (" + solvedCount + "/" + sents.length + " done) ▸";
    else if (solvedCount > 0) labLabel = "Final recall ▸";

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("New word " + (session.wIdx + 1) + "/" + session.words.length + (done ? " · Learned ✓" : " · Step 2/4 Word card"), done ? 100 : 25)}
        <div class="card hw-stage-card" id="word-card">
          ${wordCardInnerHtml(word, done ? "Learned word · look back" : "Step 2 of 4 · Word card")}
          <div class="hw-actions" style="justify-content:flex-end">
            <button class="btn gold" id="btn-to-lab" data-enter-action="1">${esc(labLabel)}</button>
          </div>
        </div>
      </div>`;

    bindSessionHome();
    mountNewNav("card");
    bindWordCardVoices(word);
    $("#btn-to-lab").onclick = () => {
      if (done) return goSentence(0);
      goSentence(firstOpen >= 0 ? firstOpen : sents.length);
    };
  }

  /* ---- (c) Sentence Lab (7 types in order) ---- */
  // Answer block shown after a build, and when the learner steps back to a sentence already done
  function sentenceAnswerHtml(sent, headline) {
    return `
          <div>${headline}</div>
          <div class="hw-sv-answer">
            <span>${esc(sent.sv)}</span>
            <button class="speak" id="play-sent" data-space-audio="1" title="Hear sentence (Space)">🔊</button>
          </div>
          ${sent.no_target_reason ? `<div class="hw-notarget">ℹ️ ${esc(sent.no_target_reason)}</div>` : ""}
          <div class="hw-explain">${esc(sent.explain)}</div>
          ${renderSlotDiagram(sent)}`;
  }

  function renderLabStage(opts) {
    screen = "new_lab";
    const word = currentNewWord();
    const sents = word.sentences || [];
    const p = wordProg(word);
    const done = isWordDone(word);
    if (p.labIdx >= sents.length) {
      if (done) p.labIdx = sents.length - 1;
      else return goSentence(sents.length);
    }
    if (p.labIdx < 0) p.labIdx = 0;
    const li = p.labIdx;
    const sent = sents[li];
    session.stage = "lab";
    session.currentSentence = sent;
    const tInfo = TYPE_MAP[sent.type] || { name: sent.type, short: sent.type };
    // A sentence already built (or a word already learned) opens as its answer; "Build it again" is practice only
    const practice = !!(opts && opts.practice);
    const showSolved = !practice && (done || !!p.solved[li]);
    const isLast = li >= sents.length - 1;
    const nextLabel = isLast ? (done ? "" : "Final recall ▸") : "Next pattern ▸";
    const pct = done ? 100 : 30 + Math.round((li / sents.length) * 55);
    const kicker = (done ? "Learned word · Sentence " : "Step 3 of 4 · Sentence Lab · Pattern ") + (li + 1) + " of " + sents.length;
    const tiles = showSolved ? [] : prepareShuffledChunks(sent);

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("Sentence Lab " + (li + 1) + "/" + sents.length + (done ? " · Learned ✓" : ""), pct)}
        <div class="card hw-stage-card" id="lab-card">
          <div class="hw-stage-kicker">${esc(kicker)}</div>
          <div class="hw-type-pill">${esc(tInfo.name)}</div>
          <div class="hw-en-prompt">“${esc(sent.en)}”</div>
          ${showSolved ? `
          <div class="hw-feedback ok">
            ${sentenceAnswerHtml(sent, done && !p.solved[li] ? "Swedish:" : "✓ You built this one:")}
            <div class="hw-actions" style="justify-content:flex-end;margin-top:14px">
              <button class="btn" id="btn-rebuild" type="button">↺ Build it again</button>
              ${nextLabel ? `<button class="btn gold" id="btn-next" data-enter-action="1">${nextLabel}</button>` : ""}
            </div>
          </div>` : `
          <div id="builder-area">
            <div class="hw-slots" id="hw-slots">
              <span class="hw-slots-placeholder">Tap chunks below in Swedish word order…</span>
            </div>
            <div class="hw-bank" id="hw-bank">
              ${tiles.map(t => `
                <button class="hw-tile" type="button" data-uid="${t.uid}" data-norm="${esc(t.norm)}" data-role="${esc(t.r)}">
                  <span class="rtag">${esc(t.r)}</span>
                  <span class="ttxt">${esc(t.disp)}</span>
                </button>`).join("")}
            </div>
            <div class="hw-role-legend" id="role-legend" style="display:none">
              <span><b>S</b> Subject</span><span><b>V</b> Verb (2nd)</span><span><b>A</b> Adverb/inte</span>
              <span><b>O</b> Object</span><span><b>F</b> 1st-place</span><span><b>P</b> Particle</span><span><b>C</b> Subjunction</span>
            </div>
          </div>

          <div class="hw-actions" id="lab-actions">
            <button class="btn" id="btn-reset" type="button">↺ Reset</button>
            <button class="btn" id="btn-hint" type="button">💡 Hint</button>
            <button class="hw-btn-ghost" id="btn-visa" type="button">Visa</button>
            <button class="btn primary" id="btn-check" type="button" data-enter-action="1">Check ✓</button>
          </div>

          <div id="hw-feedback"></div>`}
        </div>
      </div>`;

    bindSessionHome();
    mountNewNav("lab");
    const goOn = () => goSentence(li + 1);

    if (showSolved) {
      $("#play-sent").onclick = () => HardAudio.play(sent.sv, "A", false);
      $("#btn-rebuild").onclick = () => renderLabStage({ practice: true });
      const nb = $("#btn-next");
      if (nb) nb.onclick = goOn;
      return;
    }

    wireChunkBuilder({
      sent: sent,
      onComplete(result) {
        // result: { ok, usedHint, gaveUp, ms, wrongTries }
        const gradedOk = result.ok && !result.gaveUp;
        if (practice || done) {
          if (gradedOk) Sfx.ok(); else Sfx.click();
        } else {
          const patch = { solved: p.solved.slice() };
          patch.solved[li] = true;
          if (result.wrongTries > 0 || result.gaveUp) patch.misses = (p.misses || 0) + 1;
          if (result.usedHint) patch.hints = (p.hints || 0) + 1;
          setProg(word, patch);
          recordZoneAnswer(gradedOk);
          if (gradedOk) {
            session.combo++;
            const pts = result.usedHint ? 8 : 12;
            session.xp += pts;
            awardXP(pts);
            Sfx.ok();
          } else {
            session.combo = 0;
            Sfx.click();
          }
        }
        const nextBtn = $("#btn-next");
        if (nextBtn) {
          if (!nextLabel) {
            nextBtn.textContent = "Back to word card ▸";
            nextBtn.onclick = () => goSentence(-1);
          } else {
            nextBtn.textContent = nextLabel;
            nextBtn.onclick = goOn;
          }
        }
      }
    });
  }

  /* Wrong-order feedback: find the first slot that differs from the answer and explain THAT rule,
     instead of one fixed message. placedNorms = lower-cased chunk texts in the learner's order. */
  const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
  function orderMissHint(sent, placedNorms) {
    const ch = sent.chunks;
    let i = 0;
    while (i < ch.length && placedNorms[i] === ch[i].t.toLowerCase()) i++;
    if (i >= ch.length) return "Almost — check the order once more.";
    const q = t => "„<b>" + esc(t) + "</b>”";
    const want = ch[i];
    const w = q(want.t);
    const gotChunk = ch.find(c => c.t.toLowerCase() === placedNorms[i]);
    const prev = i > 0 ? ch[i - 1] : null;
    const next = i + 1 < ch.length ? ch[i + 1] : null;
    const cIdx = ch.findIndex(c => c.r === "C");
    const inSub = cIdx >= 0 && i > cIdx;            // inside the att/om/när-clause
    const conj = cIdx >= 0 ? q(ch[cIdx].t) : "";
    let rule;
    switch (want.r) {
      case "V":
        if (inSub) rule = "After " + conj + " the order is subject → inte/adverb → verb, so the verb " + w + " comes here.";
        else if (i === 0) rule = "A yes/no question starts with the verb: " + w + " comes 1st.";
        else if (i === 1) rule = "The verb that carries the tense, " + w + ", always stands in 2nd place (V2), whatever comes 1st.";
        else rule = w + " is the verb that carries the tense; it comes right after the 1st-place part (V2).";
        break;
      case "S":
        if (i === 0) rule = "Start with the subject " + w + ".";
        else if (inSub && prev && prev.r === "C") rule = "Right after " + conj + " comes the subject " + w + ".";
        else if (prev && prev.r === "V") rule = "The 1st place is taken, so the subject " + w + " moves to right after the verb " + q(prev.t) + ".";
        else rule = "The subject " + w + " comes here.";
        break;
      case "A":
        if (inSub) rule = "Inside the " + conj + "-clause, " + w + " comes BEFORE the verb (subject → inte → verb).";
        else rule = w + " goes right after " + (prev ? q(prev.t) : "the verb") + (next ? ", before " + q(next.t) : "") +
          ". Small words like inte, aldrig and ju come straight after the 2nd-place verb (or after the subject, when the subject follows the verb).";
        break;
      case "v":
        rule = w + " is the second verb (supine or infinitive): it comes after the 2nd-place verb" +
          (ch.some(c => c.r === "A") ? " and after words like inte/aldrig" : "") + ".";
        break;
      case "P":
        rule = "The particle " + w + " sticks right after its verb" + (prev ? " " + q(prev.t) : "") + ".";
        break;
      case "O":
        rule = i === 0 ? "This pattern puts the object first: " + w + " starts the sentence, then the verb (V2)."
                       : "The object " + w + " comes here, after the verbs.";
        break;
      case "F":
        rule = "This pattern starts with " + w + "; the verb follows straight after it (V2).";
        break;
      case "C":
        rule = w + " starts the second clause.";
        break;
      case "Q":
        rule = "A question word like " + w + " comes 1st, then the verb.";
        break;
      default:
        rule = w + " belongs in " + (ORDINALS[i] || (i + 1) + "th") + " place." +
          (i >= ch.length - 2 ? " Time and place phrases usually come last." : "");
    }
    const where = "<b>" + (ORDINALS[i] || (i + 1) + "th") + " place:</b> you have " +
      (gotChunk ? q(gotChunk.t) : "another tile") + ", but " + w + " belongs here.";
    return where + " " + rule;
  }

  function wireChunkBuilder(cfg) {
    const sent = cfg.sent;
    const expectedNorm = sent.chunks.map(c => c.t.toLowerCase()).join(" ");
    const t0 = Date.now();
    let solved = false;
    let wrongTries = 0;
    let usedHint = false;

    const area = $("#builder-area");
    const slots = $("#hw-slots");
    const bank = $("#hw-bank");
    const fb = $("#hw-feedback");

    function updatePlaceholder() {
      const hasTile = slots.querySelector(".hw-tile");
      let ph = slots.querySelector(".hw-slots-placeholder");
      if (hasTile && ph) ph.remove();
      if (!hasTile && !ph) {
        ph = document.createElement("span");
        ph.className = "hw-slots-placeholder";
        ph.textContent = "Tap chunks below in Swedish word order…";
        slots.appendChild(ph);
      }
    }

    function onTileClick(tile) {
      if (solved) return;
      Sfx.click();
      if (tile.parentElement === bank) {
        slots.appendChild(tile);
      } else {
        bank.appendChild(tile);
      }
      updatePlaceholder();
    }

    $$(".hw-tile", area).forEach(t => {
      t.onclick = () => onTileClick(t);
    });

    $("#btn-reset").onclick = () => {
      if (solved) return;
      $$(".hw-tile", slots).forEach(t => bank.appendChild(t));
      updatePlaceholder();
      Sfx.click();
    };

    $("#btn-hint").onclick = () => {
      if (solved) return;
      usedHint = true;
      area.classList.add("show-roles");
      const leg = $("#role-legend");
      if (leg) leg.style.display = "flex";
      // Also place the next correct chunk if possible
      const placed = $$(".hw-tile", slots);
      let prefixLen = 0;
      while (prefixLen < placed.length && placed[prefixLen].dataset.norm === sent.chunks[prefixLen].t.toLowerCase()) {
        prefixLen++;
      }
      // Return mismatched tail back to bank
      for (let i = placed.length - 1; i >= prefixLen; i--) {
        bank.appendChild(placed[i]);
      }
      if (prefixLen < sent.chunks.length) {
        const wantNorm = sent.chunks[prefixLen].t.toLowerCase();
        const match = $$(".hw-tile", bank).find(t => t.dataset.norm === wantNorm);
        if (match) slots.appendChild(match);
      }
      updatePlaceholder();
      Sfx.click();
    };

    function finishBuilder(ok, gaveUp) {
      solved = true;
      area.classList.add("show-roles");
      const leg = $("#role-legend");
      if (leg) leg.style.display = "flex";
      $$(".hw-tile", area).forEach(t => { t.disabled = true; });
      const act = $("#lab-actions");
      if (act) {
        act.style.display = "none";
        $$("button", act).forEach(b => { b.disabled = true; });
      }

      HardAudio.play(sent.sv, "A", true);

      fb.innerHTML = `
        <div class="hw-feedback ${ok ? "ok" : "kind-miss"}">
          ${sentenceAnswerHtml(sent, ok
            ? (usedHint ? "✅ <b>Got it (with hint)</b>" : "✅ <b>Perfekt!</b>")
            : "✨ Here's the natural Swedish order:")}
          <div class="hw-actions" style="justify-content:flex-end;margin-top:14px">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;

      $("#play-sent").onclick = () => HardAudio.play(sent.sv, "A", false);
      cfg.onComplete({
        ok: ok,
        usedHint: usedHint,
        gaveUp: gaveUp,
        ms: Date.now() - t0,
        wrongTries: wrongTries
      });
    }

    $("#btn-visa").onclick = () => {
      if (solved) return;
      finishBuilder(false, true);
    };

    $("#btn-check").onclick = () => {
      if (solved) return;
      const inBank = $$(".hw-tile", bank).length;
      if (inBank > 0) {
        fb.innerHTML = `<div class="hw-feedback kind-miss">Place all ${sent.chunks.length} chunks into the box first.</div>`;
        return;
      }
      const attempt = $$(".hw-tile", slots).map(t => t.dataset.norm).join(" ");
      if (attempt === expectedNorm) {
        finishBuilder(true, false);
      } else {
        wrongTries++;
        Sfx.click();
        slots.classList.remove("shake");
        void slots.offsetWidth;
        slots.classList.add("shake");
        // Reveal role colours ONLY after a wrong try!
        area.classList.add("show-roles");
        const leg = $("#role-legend");
        if (leg) leg.style.display = "flex";
        const placedNorms = $$(".hw-tile", slots).map(t => t.dataset.norm);
        const extra = wrongTries >= 2 && sent.explain
          ? `<div class="hw-small" style="margin-top:8px">💡 ${esc(sent.explain)}</div>` : "";
        fb.innerHTML = `<div class="hw-feedback kind-miss">Not quite yet. ${orderMissHint(sent, placedNorms)}${extra}
          <div class="hw-small" style="margin-top:8px">Role colours are on now. Fix it and check again, or tap <b>Visa</b>.</div></div>`;
      }
    };
  }

  /* ---- (d) Final Recall ---- */
  function renderRecallStage() {
    screen = "new_recall";
    const word = currentNewWord();
    if (isWordDone(word)) return renderWordCardStage();
    const p = wordProg(word);
    session.stage = "recall";
    session.currentSentence = null;
    const displaySv = shownForm(word);
    const t0 = Date.now();
    let usedHint = false;
    let done = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml("New word " + (session.wIdx + 1) + "/" + session.words.length + " · Step 4/4 Recall", 90)}
        <div class="card hw-stage-card hw-center">
          <div class="hw-stage-kicker">Step 4 of 4 · Active recall</div>
          <p class="hw-small" style="margin:4px 0 6px">Type the Swedish word for:</p>
          <div class="hw-meaning">${esc(word.en)}</div>
          <div class="hw-small" style="margin-bottom:16px">(${esc(word.pos)}${word.forms && word.forms.noun ? " · " + esc(word.forms.noun.gender) + "-word" : ""})</div>

          <div>
            <input type="text" class="hw-input" id="recall-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in Swedish…">
          </div>
          <div id="recall-hint-line" class="hw-small" style="margin-top:8px"></div>

          <div class="hw-actions" id="recall-actions">
            <button class="btn" id="btn-recall-hint" type="button">💡 Hint</button>
            <button class="hw-btn-ghost" id="btn-recall-visa" type="button">Visa</button>
            <button class="btn primary" id="btn-recall-check" type="button" data-enter-action="1">Check ✓</button>
          </div>

          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();
    mountNewNav("recall");
    const inp = $("#recall-input");
    setTimeout(() => inp.focus(), 50);

    $("#btn-recall-hint").onclick = () => {
      if (done) return;
      usedHint = true;
      const bare = word.lemma;
      $("#recall-hint-line").textContent = "Starts with \"" + bare.slice(0, 2) + "…\" (" + bare.length + " chars)";
      inp.focus();
    };

    function gradeNewWord(recallOk, gaveUp, typedVal) {
      if (done) return;
      done = true;
      const ms = Date.now() - t0;
      inp.disabled = true;
      $("#recall-actions").style.display = "none";
      $$("button", $("#recall-actions")).forEach(b => { b.disabled = true; });

      // First FSRS rating combines (d) recall + how (c) lab went
      let grade;
      if (!recallOk || gaveUp) {
        grade = FSRS.GRADES.AGAIN;
      } else if (usedHint || ms > 12000 || (p.misses || 0) >= 3) {
        grade = FSRS.GRADES.HARD;
      } else if (ms < 6000 && !p.misses && !p.hints) {
        grade = FSRS.GRADES.EASY;
      } else {
        grade = FSRS.GRADES.GOOD;
      }

      const today = todayStr();
      const card = FSRS.review(null, grade, today, state.settings.retention);
      card.learnedDay = today;
      card.lastSentenceType = null;
      state.cards[word.id] = card;

      const drec = getDayRec(today);
      drec.newCardsDone = (drec.newCardsDone || 0) + 1;

      recordZoneAnswer(recallOk && !gaveUp);
      if (recallOk && !gaveUp) {
        session.combo++;
        const pts = 16;
        session.xp += pts;
        awardXP(pts);
        Sfx.ok();
      } else {
        session.combo = 0;
        Sfx.click();
      }
      saveState();

      HardAudio.play(displaySv, "A", true);

      setProg(word, { stage: "done" });
      const gradeNames = { 1: "Again", 2: "Hard", 3: "Good", 4: "Easy" };
      const hasMoreNew = nextOpenWordIdx() >= 0;

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${recallOk && !gaveUp ? "ok" : "kind-miss"}">
          <div>
            ${recallOk && !gaveUp
              ? "✅ <b>Spot on!</b>"
              : (gaveUp ? "✨ Here's the word — it'll come back tomorrow." : "✨ Close! Here's a letter check:")}
            <span class="hw-grade-chip">FSRS: ${gradeNames[grade]} · next in ${card.interval}d</span>
          </div>
          ${!recallOk && !gaveUp ? `<div>${renderLetterDiff(typedVal, word.lemma)}</div>` : ""}
          <div class="hw-sv-answer">
            <span>${esc(displaySv)}</span>
            <span class="hw-small" style="color:var(--gold)">= ${esc(word.en)}</span>
            <button class="speak" id="play-rec" data-space-audio="1">🔊</button>
          </div>
          <div class="hw-actions" style="justify-content:flex-end;margin-top:12px">
            ${hasMoreNew
              ? `<button class="btn gold" id="btn-next-word" data-enter-action="1">Next new word ▸</button>`
              : `<button class="btn gold" id="btn-finish-new" data-enter-action="1">Finish session ▸</button>`}
          </div>
        </div>`;

      $("#play-rec").onclick = () => HardAudio.play(displaySv, "A", false);
      const nw = $("#btn-next-word");
      if (nw) nw.onclick = goNextOpenWord;
      const fn = $("#btn-finish-new");
      if (fn) fn.onclick = renderSessionDone;
    }

    $("#btn-recall-visa").onclick = () => gradeNewWord(false, true, "");
    $("#btn-recall-check").onclick = () => {
      const val = inp.value;
      if (!val.trim()) {
        $("#recall-hint-line").textContent = "Type your answer first, or tap Visa to see it.";
        return;
      }
      gradeNewWord(matchesTargetWord(val, word), false, val);
    };
  }

  /* ======================== REVIEW & MORGONREPRIS ======================== */
  function startReviewQueue(words, opts) {
    session = {
      mode: opts.isMorgon ? "morgon" : "review",
      isMorgon: !!opts.isMorgon,
      isExtra: !!opts.isExtra,
      words: words,
      idx: 0,
      prevTask: null,
      prevSentType: null,
      combo: 0,
      xp: 0,
      correctCount: 0,
      currentWord: words[0],
      currentSentence: null
    };
    renderNextReviewItem();
  }

  function pickReviewTask(word, card) {
    if (session.isMorgon) {
      const pool = ["listen_mc", "en_to_sv_mc"];
      const pick = session.prevTask === pool[0] ? pool[1] : pool[0];
      return { task: pick, sent: null };
    }

    const bias = state.settings.taskBias || "normal";
    const lowCut = bias === "easier" ? 6 : bias === "harder" ? 1.5 : 3;
    const highCut = bias === "easier" ? 20 : bias === "harder" ? 7 : 12;
    const S = card ? card.S : 1;

    let candidates;
    if (S < lowCut) {
      candidates = ["listen_mc", "en_to_sv_mc"];
    } else if (S < highCut) {
      candidates = ["type_word", "build_sentence"];
    } else {
      candidates = ["transform_front", "transform_past", "predict_last"];
    }

    // Filter out tasks that don't have a suitable sentence on this word
    candidates = candidates.filter(t => {
      if (t === "transform_front") {
        return (word.sentences || []).some(s => s.type === "object_first" && s.chunks.some(c => c.r === "F"));
      }
      if (t === "transform_past") {
        return (word.sentences || []).some(s => s.type === "past" && s.chunks.some(c => c.r === "V"));
      }
      if (t === "predict_last") {
        return (word.sentences || []).some(s => (s.chunks || []).length >= 3);
      }
      return true;
    });
    if (!candidates.length) candidates = ["type_word", "build_sentence"];

    // Interleave task types
    const varied = candidates.filter(t => t !== session.prevTask);
    const task = sample(varied.length ? varied : candidates, 1)[0];

    // Pick an interleaved sentence when task needs one
    let sent = null;
    const sents = word.sentences || [];
    if (task === "transform_front") {
      sent = sents.find(s => s.type === "object_first") || sents[0];
    } else if (task === "transform_past") {
      sent = sents.find(s => s.type === "past") || sents[0];
    } else if (task === "build_sentence" || task === "predict_last") {
      const eligible = sents.filter(s => task !== "predict_last" || (s.chunks && s.chunks.length >= 3));
      const fresh = eligible.filter(s => s.type !== (card && card.lastSentenceType) && s.type !== session.prevSentType);
      const pool = fresh.length ? fresh : eligible.filter(s => s.type !== session.prevSentType);
      sent = sample(pool.length ? pool : eligible, 1)[0];
    }

    return { task: task, sent: sent };
  }

  function applyReviewGrade(word, grade, sentType) {
    const today = todayStr();
    const prev = state.cards[word.id] || null;
    const updated = FSRS.review(prev, grade, today, state.settings.retention);
    updated.learnedDay = (prev && prev.learnedDay) || today;
    updated.lastSentenceType = sentType || (prev && prev.lastSentenceType) || null;
    if (!session.isExtra) {
      state.cards[word.id] = updated;
    }
    session.gradedIdx = session.idx;
    const ok = grade >= 2;
    recordZoneAnswer(ok);
    if (ok) {
      session.correctCount++;
      session.combo++;
      const pts = grade === 4 ? 16 : (grade === 3 ? 12 : 8);
      session.xp += pts;
      awardXP(pts);
      Sfx.ok();
    } else {
      session.combo = 0;
      Sfx.click();
    }
    saveState();
    return updated;
  }

  function renderNextReviewItem() {
    if (session.idx >= session.words.length) {
      if (session.isMorgon) {
        const drec = getDayRec();
        drec.morgonDone = true;
        saveState();
      }
      return renderSessionDone();
    }

    screen = "review";
    const word = session.words[session.idx];
    const card = state.cards[word.id];
    const picked = pickReviewTask(word, card);
    session.prevTask = picked.task;
    if (picked.sent) session.prevSentType = picked.sent.type;
    session.currentWord = word;
    session.currentSentence = picked.sent;

    const pct = Math.round((session.idx / session.words.length) * 100);
    const barLabel = (session.isMorgon ? "🌅 Morgonrepris " : "Review ") + (session.idx + 1) + "/" + session.words.length;

    if (picked.task === "listen_mc") {
      renderReviewListenMC(word, barLabel, pct);
    } else if (picked.task === "en_to_sv_mc") {
      renderReviewEnToSvMC(word, barLabel, pct);
    } else if (picked.task === "type_word") {
      renderReviewTypeWord(word, barLabel, pct);
    } else if (picked.task === "build_sentence" || picked.task === "transform_front") {
      renderReviewBuildSentence(word, picked.sent, picked.task === "transform_front", barLabel, pct);
    } else if (picked.task === "transform_past") {
      renderReviewTransformPast(word, picked.sent, barLabel, pct);
    } else if (picked.task === "predict_last") {
      renderReviewPredictLast(word, picked.sent, barLabel, pct);
    }
    mountReviewNav();
  }

  // Reviews: "Last word" opens the word before as a read-only sheet; coming back skips an item already graded
  function mountReviewNav() {
    const bar = $(".hw-sessbar");
    if (!bar || !session || session.idx < 1) return;
    bar.insertAdjacentHTML("afterend", `
      <div class="hw-nav4 hw-nav-review" id="hw-nav4">
        <button class="btn" id="nav-prev-word" type="button" title="See the word before this one, with all its sentences">⏮ Last word</button>
      </div>`);
    $("#nav-prev-word").onclick = () => {
      const back = session.idx;
      const prevWord = session.words[back - 1];
      if (typeof Speech !== "undefined") Speech.stopAll();
      renderWordSheet(prevWord, {
        backLabel: "Back to review ▸",
        onBack: () => {
          if (!session) return renderHome();
          if (session.gradedIdx === back) advanceReview();
          else renderNextReviewItem();
        }
      });
    };
  }

  function advanceReview() {
    session.idx++;
    renderNextReviewItem();
  }

  function gradeLabelHtml(grade, card) {
    const names = { 1: "Again", 2: "Hard", 3: "Good", 4: "Easy" };
    return `<span class="hw-grade-chip">FSRS: ${names[grade]} · next in ${card.interval}d</span>`;
  }

  /* -- Review Task 1: Listen -> Meaning MC (alternating voices A/B) -- */
  function renderReviewListenMC(word, barLabel, pct) {
    const voice = nextVoice();
    const displaySv = shownForm(word);
    const distractors = pickEnglishDistractors(word, 3);
    const options = shuffle([
      { en: word.en, right: true },
      ...distractors.map(en => ({ en: en, right: false }))
    ]);
    const t0 = Date.now();
    let locked = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card hw-center">
          <div class="hw-stage-kicker">${session.isMorgon ? "🌅 Morgonrepris · " : ""}Listen &amp; choose meaning · Voice ${voice} (${voice === "A" ? "Sofie" : "Mattias"})</div>
          <div style="margin:18px 0">
            <button class="btn primary" id="play-rev-audio" data-space-audio="1" style="font-size:1.35rem;padding:16px 28px">🔊 Play word</button>
          </div>
          <div class="hw-choices" id="rev-choices">
            ${options.map((o, i) => `
              <button class="hw-choice" data-idx="${i}">
                <span class="knum">${i + 1}</span>
                <span>${esc(o.en)}</span>
              </button>`).join("")}
          </div>
          <div class="hw-noidea-row">
            <button class="hw-btn-ghost" id="btn-visa">Visa</button>
          </div>
          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();
    $("#play-rev-audio").onclick = () => HardAudio.play(displaySv, voice, false);
    setTimeout(() => HardAudio.play(displaySv, voice, true), 250);

    function answer(idx) {
      if (locked) return;
      locked = true;
      const ms = Date.now() - t0;
      const rightIdx = options.findIndex(o => o.right);
      const ok = idx === rightIdx;
      const btns = $$("#rev-choices .hw-choice");
      btns[rightIdx].classList.add("right");
      if (idx >= 0 && !ok) btns[idx].classList.add("picked-miss");
      btns.forEach(b => { b.disabled = true; });
      $("#btn-visa").disabled = true;

      const grade = FSRS.autoGrade({ correct: ok, ms: ms, hintUsed: false, isMC: true });
      const updated = applyReviewGrade(word, grade, null);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${ok ? "ok" : "kind-miss"}">
          <div>${ok ? "✅ <b>Correct!</b>" : "✨ Right answer:"} ${gradeLabelHtml(grade, updated)}</div>
          <div class="hw-sv-answer"><span>${esc(displaySv)}</span> <span class="hw-small" style="color:var(--gold)">= ${esc(word.en)}</span></div>
          <div class="hw-explain">${esc(word.why_hard)}</div>
          <div class="hw-actions" style="justify-content:flex-end">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;
      $("#btn-next").onclick = advanceReview;
    }

    $$("#rev-choices .hw-choice").forEach(b => { b.onclick = () => answer(+b.dataset.idx); });
    $("#btn-visa").onclick = () => answer(-1);
  }

  /* -- Review Task 2: Meaning -> Swedish MC -- */
  function renderReviewEnToSvMC(word, barLabel, pct) {
    const displaySv = shownForm(word);
    const otherSv = indexWords
      .filter(w => w.id !== word.id && w.lemma.toLowerCase() !== word.lemma.toLowerCase())
      .map(w => w.lemma);
    let distractors = sample(otherSv, 3);
    const fallbacks = ["dessutom", "samhälle", "försöka", "egentligen"];
    for (const fb of fallbacks) {
      if (distractors.length >= 3) break;
      if (fb !== word.lemma && !distractors.includes(fb)) distractors.push(fb);
    }
    const options = shuffle([
      { sv: displaySv, right: true },
      ...distractors.map(sv => ({ sv: sv, right: false }))
    ]);
    const t0 = Date.now();
    let locked = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card hw-center">
          <div class="hw-stage-kicker">${session.isMorgon ? "🌅 Morgonrepris · " : ""}Pick the Swedish word</div>
          <div class="hw-meaning" style="margin:14px 0">${esc(word.en)}</div>
          <div class="hw-choices" id="rev-choices">
            ${options.map((o, i) => `
              <button class="hw-choice" data-idx="${i}">
                <span class="knum">${i + 1}</span>
                <span>${esc(o.sv)}</span>
              </button>`).join("")}
          </div>
          <div class="hw-noidea-row">
            <button class="hw-btn-ghost" id="btn-visa">Visa</button>
          </div>
          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();

    function answer(idx) {
      if (locked) return;
      locked = true;
      const ms = Date.now() - t0;
      const rightIdx = options.findIndex(o => o.right);
      const ok = idx === rightIdx;
      const btns = $$("#rev-choices .hw-choice");
      btns[rightIdx].classList.add("right");
      if (idx >= 0 && !ok) btns[idx].classList.add("picked-miss");
      btns.forEach(b => { b.disabled = true; });
      $("#btn-visa").disabled = true;

      const grade = FSRS.autoGrade({ correct: ok, ms: ms, hintUsed: false, isMC: true });
      const updated = applyReviewGrade(word, grade, null);
      HardAudio.play(displaySv, nextVoice(), true);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${ok ? "ok" : "kind-miss"}">
          <div>${ok ? "✅ <b>Correct!</b>" : "✨ Right answer:"} ${gradeLabelHtml(grade, updated)}</div>
          <div class="hw-sv-answer">
            <span>${esc(displaySv)}</span>
            <button class="speak" id="play-after" data-space-audio="1">🔊</button>
          </div>
          <div class="hw-explain">${esc(word.hook)}</div>
          <div class="hw-actions" style="justify-content:flex-end">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;
      $("#play-after").onclick = () => HardAudio.play(displaySv, "A", false);
      $("#btn-next").onclick = advanceReview;
    }

    $$("#rev-choices .hw-choice").forEach(b => { b.onclick = () => answer(+b.dataset.idx); });
    $("#btn-visa").onclick = () => answer(-1);
  }

  /* -- Review Task 3: Type the Swedish word -- */
  function renderReviewTypeWord(word, barLabel, pct) {
    const displaySv = shownForm(word);
    const t0 = Date.now();
    let usedHint = false;
    let done = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card hw-center">
          <div class="hw-stage-kicker">Active recall · Type the Swedish word</div>
          <div class="hw-meaning" style="margin:10px 0 4px">${esc(word.en)}</div>
          <div class="hw-small" style="margin-bottom:16px">(${esc(word.pos)})</div>
          <div>
            <input type="text" class="hw-input" id="rev-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in Swedish…">
          </div>
          <div id="rev-hint" class="hw-small" style="margin-top:8px"></div>
          <div class="hw-actions" id="rev-actions">
            <button class="btn" id="btn-hint" type="button">💡 Hint</button>
            <button class="hw-btn-ghost" id="btn-visa" type="button">Visa</button>
            <button class="btn primary" id="btn-check" type="button" data-enter-action="1">Check ✓</button>
          </div>
          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();
    const inp = $("#rev-input");
    setTimeout(() => inp.focus(), 50);

    $("#btn-hint").onclick = () => {
      if (done) return;
      usedHint = true;
      $("#rev-hint").textContent = "Starts with \"" + word.lemma.slice(0, 2) + "…\" (" + word.lemma.length + " chars)";
      inp.focus();
    };

    function finish(ok, gaveUp, typedVal) {
      if (done) return;
      done = true;
      const ms = Date.now() - t0;
      inp.disabled = true;
      $("#rev-actions").style.display = "none";
      $$("button", $("#rev-actions")).forEach(b => { b.disabled = true; });

      const grade = FSRS.autoGrade({ correct: ok && !gaveUp, ms: ms, hintUsed: usedHint, isMC: false });
      const updated = applyReviewGrade(word, grade, null);
      HardAudio.play(displaySv, nextVoice(), true);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${ok && !gaveUp ? "ok" : "kind-miss"}">
          <div>${ok && !gaveUp ? "✅ <b>Great recall!</b>" : "✨ Right answer:"} ${gradeLabelHtml(grade, updated)}</div>
          ${!ok && !gaveUp ? `<div>${renderLetterDiff(typedVal, word.lemma)}</div>` : ""}
          <div class="hw-sv-answer">
            <span>${esc(displaySv)}</span>
            <button class="speak" id="play-after" data-space-audio="1">🔊</button>
          </div>
          <div class="hw-explain">${esc(word.why_hard)}</div>
          <div class="hw-actions" style="justify-content:flex-end">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;
      $("#play-after").onclick = () => HardAudio.play(displaySv, "A", false);
      $("#btn-next").onclick = advanceReview;
    }

    $("#btn-visa").onclick = () => finish(false, true, "");
    $("#btn-check").onclick = () => {
      const val = inp.value;
      if (!val.trim()) { $("#rev-hint").textContent = "Type your answer first, or tap Visa."; return; }
      finish(matchesTargetWord(val, word), false, val);
    };
  }

  /* -- Review Task 4 & 5: Build sentence / Transform "put <F chunk> first" -- */
  function renderReviewBuildSentence(word, sent, isFrontTransform, barLabel, pct) {
    const tInfo = TYPE_MAP[sent.type] || { name: sent.type };
    const fChunk = sent.chunks.find(c => c.r === "F");
    const tiles = prepareShuffledChunks(sent);

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card">
          <div class="hw-stage-kicker">${isFrontTransform ? "Transform task · V2 inversion" : "Build the sentence"}</div>
          <div class="hw-type-pill">${isFrontTransform && fChunk
            ? "Put „" + esc(fChunk.t) + "” first (remember V2!)"
            : esc(tInfo.name)}</div>
          <div class="hw-en-prompt">“${esc(sent.en)}”</div>

          <div id="builder-area">
            <div class="hw-slots" id="hw-slots">
              <span class="hw-slots-placeholder">Tap chunks below in Swedish word order…</span>
            </div>
            <div class="hw-bank" id="hw-bank">
              ${tiles.map(t => `
                <button class="hw-tile" type="button" data-uid="${t.uid}" data-norm="${esc(t.norm)}" data-role="${esc(t.r)}">
                  <span class="rtag">${esc(t.r)}</span>
                  <span class="ttxt">${esc(t.disp)}</span>
                </button>`).join("")}
            </div>
            <div class="hw-role-legend" id="role-legend" style="display:none">
              <span><b>S</b> Subject</span><span><b>V</b> Verb (2nd)</span><span><b>A</b> Adverb/inte</span>
              <span><b>O</b> Object</span><span><b>F</b> 1st-place</span><span><b>P</b> Particle</span><span><b>C</b> Subjunction</span>
            </div>
          </div>

          <div class="hw-actions" id="lab-actions">
            <button class="btn" id="btn-reset" type="button">↺ Reset</button>
            <button class="btn" id="btn-hint" type="button">💡 Hint</button>
            <button class="hw-btn-ghost" id="btn-visa" type="button">Visa</button>
            <button class="btn primary" id="btn-check" type="button" data-enter-action="1">Check ✓</button>
          </div>
          <div id="hw-feedback"></div>
        </div>
      </div>`;

    bindSessionHome();
    wireChunkBuilder({
      sent: sent,
      onComplete(res) {
        const grade = FSRS.autoGrade({
          correct: res.ok && !res.gaveUp,
          ms: res.ms,
          hintUsed: res.usedHint || res.wrongTries > 0,
          isMC: false
        });
        const updated = applyReviewGrade(word, grade, sent.type);
        const header = $("#hw-feedback .hw-feedback > div");
        if (header) header.innerHTML += " " + gradeLabelHtml(grade, updated);
        const nb = $("#btn-next");
        if (nb) nb.onclick = advanceReview;
      }
    });
  }

  /* -- Review Task 6: Transform "make it past tense" (type the past verb) -- */
  function renderReviewTransformPast(word, sent, barLabel, pct) {
    const vIdx = sent.chunks.findIndex(c => c.r === "V");
    const targetVerb = sent.chunks[vIdx].t;
    const blanked = sent.chunks.map((c, i) => (i === vIdx ? "______" : c.t)).join(" ") + sent.end;
    const t0 = Date.now();
    let usedHint = false;
    let done = false;

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card hw-center">
          <div class="hw-stage-kicker">Transform task · Make it past tense</div>
          <div class="hw-type-pill">Type the past-tense verb (preteritum)</div>
          <div class="hw-en-prompt">“${esc(sent.en)}”</div>
          <div style="font-size:1.25rem;font-weight:700;margin:10px 0 16px;color:var(--hw-gold)">${esc(blanked)}</div>
          ${word.forms && word.forms.verb
            ? `<div class="hw-small" style="margin-bottom:12px">Base verb: <b>att ${esc(word.forms.verb.inf)}</b></div>` : ""}

          <div>
            <input type="text" class="hw-input" id="past-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Past-tense verb…">
          </div>
          <div id="past-hint" class="hw-small" style="margin-top:8px"></div>
          <div class="hw-actions" id="past-actions">
            <button class="btn" id="btn-hint" type="button">💡 Hint</button>
            <button class="hw-btn-ghost" id="btn-visa" type="button">Visa</button>
            <button class="btn primary" id="btn-check" type="button" data-enter-action="1">Check ✓</button>
          </div>
          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();
    const inp = $("#past-input");
    setTimeout(() => inp.focus(), 50);

    $("#btn-hint").onclick = () => {
      if (done) return;
      usedHint = true;
      $("#past-hint").textContent = "Starts with \"" + targetVerb.slice(0, 2) + "…\" (" + targetVerb.length + " letters)";
      inp.focus();
    };

    function finish(ok, gaveUp, typedVal) {
      if (done) return;
      done = true;
      const ms = Date.now() - t0;
      inp.disabled = true;
      $("#past-actions").style.display = "none";
      $$("button", $("#past-actions")).forEach(b => { b.disabled = true; });

      const grade = FSRS.autoGrade({ correct: ok && !gaveUp, ms: ms, hintUsed: usedHint, isMC: false });
      const updated = applyReviewGrade(word, grade, sent.type);
      HardAudio.play(sent.sv, "A", true);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${ok && !gaveUp ? "ok" : "kind-miss"}">
          <div>${ok && !gaveUp ? "✅ <b>Exact past form!</b>" : "✨ Past verb: <b>" + esc(targetVerb) + "</b>"} ${gradeLabelHtml(grade, updated)}</div>
          ${!ok && !gaveUp ? `<div>${renderLetterDiff(typedVal, targetVerb)}</div>` : ""}
          <div class="hw-sv-answer">
            <span>${esc(sent.sv)}</span>
            <button class="speak" id="play-after" data-space-audio="1">🔊</button>
          </div>
          <div class="hw-explain">${esc(sent.explain)}</div>
          ${renderSlotDiagram(sent)}
          <div class="hw-actions" style="justify-content:flex-end;margin-top:12px">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;
      $("#play-after").onclick = () => HardAudio.play(sent.sv, "A", false);
      $("#btn-next").onclick = advanceReview;
    }

    $("#btn-visa").onclick = () => finish(false, true, "");
    $("#btn-check").onclick = () => {
      const val = inp.value;
      if (!val.trim()) { $("#past-hint").textContent = "Type the past-tense verb first, or tap Visa."; return; }
      finish(matchesTargetString(val, targetVerb), false, val);
    };
  }

  /* -- Review Task 7: Prediction (sentence minus last chunk silent -> pick ending) -- */
  function renderReviewPredictLast(word, sent, barLabel, pct) {
    const prefixText = sent.chunks.slice(0, -1).map(c => c.t).join(" ");
    const rightLast = sent.chunks[sent.chunks.length - 1].t;

    // Collect distinct last chunks from other sentences as distractors
    const pool = [];
    const used = new Set([rightLast.toLowerCase()]);
    for (const w of playableWords) {
      for (const s of (w.sentences || [])) {
        const last = s.chunks && s.chunks.length ? s.chunks[s.chunks.length - 1].t : "";
        if (last && !used.has(last.toLowerCase())) {
          used.add(last.toLowerCase());
          pool.push(last);
        }
      }
    }
    const fallbacks = ["imorgon", "förra året", "på kontoret", "hemma"];
    for (const fb of fallbacks) {
      if (pool.length >= 3) break;
      if (!used.has(fb.toLowerCase())) { used.add(fb.toLowerCase()); pool.push(fb); }
    }
    const distractors = sample(pool, 3);
    const options = shuffle([
      { t: rightLast, right: true },
      ...distractors.map(t => ({ t: t, right: false }))
    ]);
    const t0 = Date.now();
    let locked = false;

    // Audio chain: HARD_AUDIO clip -> shared Speech (browser Swedish TTS) -> show text directly
    const hasClip = HardAudio.hasClip(prefixText, "A");
    const hasTTS = !hasClip && hasSwedishSpeech(prefixText);
    const audioMode = hasClip ? "clip" : (hasTTS ? "tts" : "text");

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        ${sessionBarHtml(barLabel, pct)}
        <div class="card hw-stage-card hw-center" id="predict-card" data-audio-mode="${audioMode}">
          <div class="hw-stage-kicker">Prediction task · ${audioMode === "text" ? "Complete the sentence" : "Complete what you hear"}</div>
          <p class="hw-small">${audioMode === "text"
            ? "No Swedish voice clip available — read the start of the sentence and pick what completes it:"
            : "Listen to the beginning — the last chunk is silent. Pick what completes it:"}</p>
          <div class="hw-en-prompt">“${esc(sent.en)}”</div>
          <div class="hw-predict-text" id="predict-text-fallback" style="display:${audioMode === "text" ? "block" : "none"}">
            ${esc(prefixText)} <span style="color:var(--hw-gold)">______</span>${esc(sent.end)}
          </div>
          ${audioMode !== "text" ? `
            <div style="margin-bottom:14px">
              <button class="btn primary" id="play-prefix" data-space-audio="1">🔊 Play start of sentence</button>
              ${audioMode === "tts" ? `<div class="hw-small" style="margin-top:6px">Using browser Swedish voice</div>` : ""}
            </div>` : ""}
          <div class="hw-choices" id="rev-choices">
            ${options.map((o, i) => `
              <button class="hw-choice" data-idx="${i}">
                <span class="knum">${i + 1}</span>
                <span>${esc(o.t)}</span>
              </button>`).join("")}
          </div>
          <div class="hw-noidea-row">
            <button class="hw-btn-ghost" id="btn-visa">Visa</button>
          </div>
          <div id="hw-feedback" style="text-align:left"></div>
        </div>
      </div>`;

    bindSessionHome();

    function showPrefixTextFallback() {
      const box = $("#predict-text-fallback");
      if (box) box.style.display = "block";
    }

    function playPrefix(isAuto) {
      if (audioMode === "clip") {
        HardAudio.play(prefixText, "A", isAuto, () => {
          if (hasSwedishSpeech(prefixText)) {
            if (!isAuto) Speech.say(prefixText);
          } else {
            showPrefixTextFallback();
          }
        });
      } else if (audioMode === "tts") {
        if (hasSwedishSpeech(prefixText)) {
          Speech.say(prefixText);
        } else {
          showPrefixTextFallback();
        }
      }
    }

    if (audioMode !== "text") {
      const pbtn = $("#play-prefix");
      if (pbtn) pbtn.onclick = () => playPrefix(false);
      setTimeout(() => playPrefix(true), 250);
    }

    function answer(idx) {
      if (locked) return;
      locked = true;
      const ms = Date.now() - t0;
      const rightIdx = options.findIndex(o => o.right);
      const ok = idx === rightIdx;
      const btns = $$("#rev-choices .hw-choice");
      btns[rightIdx].classList.add("right");
      if (idx >= 0 && !ok) btns[idx].classList.add("picked-miss");
      btns.forEach(b => { b.disabled = true; });
      $("#btn-visa").disabled = true;

      const grade = FSRS.autoGrade({ correct: ok, ms: ms, hintUsed: false, isMC: true });
      const updated = applyReviewGrade(word, grade, sent.type);
      HardAudio.play(sent.sv, "A", true);

      $("#hw-feedback").innerHTML = `
        <div class="hw-feedback ${ok ? "ok" : "kind-miss"}">
          <div>${ok ? "✅ <b>Sharp prediction!</b>" : "✨ Missing ending: <b>" + esc(rightLast) + "</b>"} ${gradeLabelHtml(grade, updated)}</div>
          <div class="hw-sv-answer">
            <span>${esc(sent.sv)}</span>
            <button class="speak" id="play-full" data-space-audio="1">🔊</button>
          </div>
          <div class="hw-explain">${esc(sent.explain)}</div>
          ${renderSlotDiagram(sent)}
          <div class="hw-actions" style="justify-content:flex-end;margin-top:12px">
            <button class="btn gold" id="btn-next" data-enter-action="1">Next ▸</button>
          </div>
        </div>`;
      $("#play-full").onclick = () => HardAudio.play(sent.sv, "A", false);
      $("#btn-next").onclick = advanceReview;
    }

    $$("#rev-choices .hw-choice").forEach(b => { b.onclick = () => answer(+b.dataset.idx); });
    $("#btn-visa").onclick = () => answer(-1);
  }

  /* ======================== SESSION COMPLETE ======================== */
  /* ======================== WORD SHEET & MY WORDS ======================== */
  // One word on one page: the word card plus all its sentences with audio and the "why" notes
  function renderWordSheet(word, opts) {
    screen = "sheet";
    const sents = word.sentences || [];
    const list = opts.list || null;
    const at = list ? list.findIndex(w => w.id === word.id) : -1;
    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="hw-sessbar">
          <button class="btn hw-back-inline" id="sheet-back">${esc(opts.backLabel || "◀ Back")}</button>
          ${list ? `<span class="chip">${at + 1} / ${list.length}</span>` : ""}
        </div>
        ${list ? `
        <div class="hw-nav4 hw-nav-sheet">
          <button class="btn" id="sheet-prev" type="button" ${at > 0 ? "" : "disabled"}>⏮ Last word</button>
          <button class="btn" id="sheet-next" type="button" ${at >= 0 && at < list.length - 1 ? "" : "disabled"}>Next word ⏭</button>
        </div>` : ""}
        <div class="card hw-stage-card">
          ${wordCardInnerHtml(word, "Word sheet")}
          <h3 class="hw-sheet-h">Its ${sents.length} sentences</h3>
          ${sents.map((s, i) => {
            const tInfo = TYPE_MAP[s.type] || { name: s.type };
            return `
            <div class="hw-sheet-sent">
              <div class="hw-type-pill">${esc(tInfo.name)}</div>
              <div class="hw-sv-answer">
                <span>${esc(s.sv)}</span>
                <button class="speak" data-sheet-play="${i}" title="Hear sentence">🔊</button>
              </div>
              <div class="hw-small">“${esc(s.en)}”</div>
              <details class="hw-sheet-why">
                <summary>Why this word order</summary>
                ${s.no_target_reason ? `<div class="hw-notarget">ℹ️ ${esc(s.no_target_reason)}</div>` : ""}
                <div class="hw-explain">${esc(s.explain)}</div>
                ${renderSlotDiagram(s)}
              </details>
            </div>`;
          }).join("")}
        </div>
      </div>`;
    bindWordCardVoices(word);
    $$("[data-sheet-play]").forEach(b => {
      b.onclick = () => HardAudio.play(sents[+b.dataset.sheetPlay].sv, "A", false);
    });
    $("#sheet-back").onclick = () => {
      if (typeof Speech !== "undefined") Speech.stopAll();
      opts.onBack();
    };
    const open = j => {
      if (typeof Speech !== "undefined") Speech.stopAll();
      renderWordSheet(list[j], opts);
      window.scrollTo(0, 0);
    };
    if (list) {
      $("#sheet-prev").onclick = () => { if (at > 0) open(at - 1); };
      $("#sheet-next").onclick = () => { if (at < list.length - 1) open(at + 1); };
    }
  }

  // Every word with a card, newest first, so any word's sentences can be looked up later
  function renderMyWords() {
    screen = "mywords";
    session = null;
    const today = todayStr();
    const words = playableWords
      .filter(w => state.cards[w.id])
      .sort((a, b) => String(state.cards[b.id].learnedDay || "").localeCompare(String(state.cards[a.id].learnedDay || "")) || (a.rank - b.rank));
    const dayLabel = d => d === today ? "Today" : d === todayStr(-1) ? "Yesterday" : (d || "");
    let lastDay = null;
    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="hw-sessbar">
          <button class="btn hw-back-inline" id="mw-back">← Plan</button>
          <span class="chip">📚 My words · ${words.length}</span>
        </div>
        <div class="card">
          ${words.length ? words.map((w, i) => {
            const d = state.cards[w.id].learnedDay || "";
            const head = d !== lastDay ? `<div class="hw-mw-day">${esc(dayLabel(d))}</div>` : "";
            lastDay = d;
            return head + `
              <button class="hw-mw-row" type="button" data-mw="${i}">
                <span class="sv">${esc(shownForm(w))}</span>
                <span class="en">${esc(w.en)}</span>
              </button>`;
          }).join("") : `<p class="hw-small">No words learned yet. Words show up here after their first card.</p>`}
        </div>
      </div>`;
    $("#mw-back").onclick = renderHome;
    $$("[data-mw]").forEach(b => {
      b.onclick = () => {
        renderWordSheet(words[+b.dataset.mw], { backLabel: "◀ My words", onBack: renderMyWords, list: words });
        window.scrollTo(0, 0);
      };
    });
  }

  function renderSessionDone() {
    screen = "done";
    const due = getDueReviews();
    const newLeft = getNewWordsRemaining();
    const drec = getDayRec();
    const sxp = session ? session.xp : 0;

    let nextBtnHtml = "";
    if (due.length > 0) {
      nextBtnHtml = `<button class="btn gold" id="btn-continue" data-enter-action="1">Continue reviews (${due.length} due) ▸</button>`;
    } else if (newLeft.length > 0) {
      nextBtnHtml = `<button class="btn gold" id="btn-continue" data-enter-action="1">Learn new words (${newLeft.length} left today) ▸</button>`;
    }

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="card hw-done-box pop">
          <div class="big">${drec.passed ? "🎉" : "✨"}</div>
          <h2>${drec.passed ? "Dagen klar!" : "Round complete!"}</h2>
          <p class="hw-small" style="font-size:1rem">
            You earned <b style="color:var(--hw-gold)">+${sxp} XP</b> ·
            Today: <b>${drec.graded}</b> graded answers, <b>${drec.newCardsDone}</b> new word card${drec.newCardsDone === 1 ? "" : "s"}.
          </p>
          <div class="hw-actions" style="margin-top:22px">
            ${nextBtnHtml}
            <button class="btn" id="btn-home">Back to Today's plan</button>
          </div>
        </div>
      </div>`;

    const c = $("#btn-continue");
    if (c) c.onclick = startTodaySession;
    $("#btn-home").onclick = renderHome;
  }

  /* ======================== GRAMMAR GUIDE ======================== */
  function renderGrammarGuide() {
    screen = "guide";
    // Gather up to 2 real examples per sentence type from currently loaded words
    const examplesByType = {};
    SENTENCE_TYPES.forEach(t => { examplesByType[t.key] = []; });
    for (const w of playableWords) {
      for (const s of (w.sentences || [])) {
        if (examplesByType[s.type] && examplesByType[s.type].length < 2) {
          examplesByType[s.type].push({ word: w, sent: s });
        }
      }
    }

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="hw-section-head">
          <h2>📘 Grammar guide</h2>
          <button class="btn" id="back-home">← Back</button>
        </div>

        <div class="card hw-guide-card">
          <h3>Verb tense cheat sheet</h3>
          <div class="hw-forms-wrap" style="margin-bottom:4px">
            <table class="hw-forms-table">
              <thead>
                <tr><th>Tense</th><th>How it's made</th><th>Example</th><th>English</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Present</td>
                  <td>-r / -er / -ar</td>
                  <td>Jag <b>håller</b> med</td>
                  <td>I agree</td>
                </tr>
                <tr>
                  <td>Past (preteritum)</td>
                  <td>-de / -te / -dde or irregular</td>
                  <td>Vi <b>bodde</b> där / Alla <b>höll</b> med</td>
                  <td>We lived there / Everyone agreed</td>
                </tr>
                <tr>
                  <td>Supine</td>
                  <td>-t / -tt / -it (used with har/hade)</td>
                  <td>läs<b>t</b> · håll<b>it</b> · fatta<b>t</b></td>
                  <td>read · held/agreed · made</td>
                </tr>
                <tr>
                  <td>Perfect</td>
                  <td><b>har</b> + supine</td>
                  <td>Du <b>har</b> redan <b>läst</b> den</td>
                  <td>You have already read it</td>
                </tr>
                <tr>
                  <td>Future</td>
                  <td><b>ska</b> / <b>kommer att</b> + infinitive</td>
                  <td>Vi <b>ska träffas</b> / Hon <b>kommer att hålla</b> med</td>
                  <td>We'll meet / She's going to agree</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="hw-biff-box">
            <b>The BIFF rule (Bisats: Inte Före Finita verbet):</b><br>
            After <b>att / eftersom / om / när</b>: put <b>subject → inte → verb</b>.<br>
            <div class="hw-small" style="margin-top:6px;color:var(--ink)">
              Main clause (V2): <i>Han <b>håller inte</b> med.</i> &nbsp;→&nbsp;
              Subordinate clause (BIFF): <i>… att han <b>inte håller</b> med.</i>
            </div>
          </div>
        </div>

        ${SENTENCE_TYPES.map((t, ti) => {
          const exs = examplesByType[t.key] || [];
          return `
            <div class="card hw-guide-card">
              <h3>${ti + 1}. ${esc(t.name)}</h3>
              <p class="hw-small" style="color:var(--ink);margin:0 0 8px">${esc(t.rule)}</p>
              ${exs.map((ex, ei) => `
                <div class="hw-guide-ex">
                  <div class="hw-sv-answer" style="font-size:1.05rem">
                    <span>${esc(ex.sent.sv)}</span>
                    <button class="speak" data-guide-say="${esc(ex.sent.sv)}">🔊</button>
                    <span class="hw-small">(${esc(ex.word.lemma)})</span>
                  </div>
                  <div class="hw-small" style="margin-bottom:6px">“${esc(ex.sent.en)}”</div>
                  ${ex.sent.no_target_reason ? `<div class="hw-notarget">ℹ️ ${esc(ex.sent.no_target_reason)}</div>` : ""}
                  ${renderSlotDiagram(ex.sent)}
                  <div class="hw-small" style="margin-top:8px">${esc(ex.sent.explain)}</div>
                </div>`).join("")}
            </div>`;
        }).join("")}
      </div>`;

    $("#back-home").onclick = renderHome;
    $$("[data-guide-say]").forEach(btn => {
      btn.onclick = () => HardAudio.play(btn.dataset.guideSay, "A", false);
    });
  }

  /* ======================== WHY IT WORKS ======================== */
  function renderWhyItWorks() {
    screen = "why";
    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="hw-section-head">
          <h2>🧠 Why it works</h2>
          <button class="btn" id="back-home">← Back</button>
        </div>
        <p class="hw-small" style="margin-bottom:14px">Every part of Svåra ord maps directly to memory and language-learning research:</p>
        <div class="hw-why-list">
          ${RESEARCH_LINES.map((r, i) => `
            <div class="card hw-why-item">
              <div class="hw-why-num">${i + 1}</div>
              <div>
                <h4>${esc(r.title)}</h4>
                <p>${esc(r.body)}</p>
              </div>
            </div>`).join("")}
        </div>
      </div>`;
    $("#back-home").onclick = renderHome;
  }

  /* ======================== SETTINGS ======================== */
  function renderSettings() {
    screen = "settings";
    const newChoices = [5, 10, 15, 20];
    const retChoices = [
      { v: 0.85, label: "85% (lighter review load)" },
      { v: 0.90, label: "90% (recommended)" },
      { v: 0.95, label: "95% (stronger recall, more reviews)" }
    ];

    app.innerHTML = `
      <div class="fadein">
        ${demoBadgeHtml()}
        <div class="hw-section-head">
          <h2>⚙️ Settings</h2>
          <button class="btn" id="back-home">← Back</button>
        </div>

        <div class="card">
          <div style="font-weight:700;margin-bottom:4px">New words per day</div>
          <div class="hw-small">Counts new words started today across all sessions. Currently: <b>${state.settings.newPerDay}/day</b>.</div>
          <div class="hw-pill-group" id="set-new-group">
            ${newChoices.map(n => `
              <button class="hw-pill-opt ${state.settings.newPerDay === n ? "sel" : ""}" data-n="${n}">${n} / day</button>`).join("")}
          </div>

          <div style="font-weight:700;margin-bottom:4px">FSRS target retention</div>
          <div class="hw-small">Higher retention schedules shorter intervals so you remember a higher share of words.</div>
          <div class="hw-pill-group" id="set-ret-group">
            ${retChoices.map(r => `
              <button class="hw-pill-opt ${Math.abs(state.settings.retention - r.v) < 0.001 ? "sel" : ""}" data-r="${r.v}">${esc(r.label)}</button>`).join("")}
          </div>

          <hr style="border:none;border-top:1px solid var(--line);margin:20px 0">

          <div style="font-weight:700;margin-bottom:6px">Reset Svåra ord progress</div>
          <div class="hw-small" style="margin-bottom:12px">Clears only Svåra ord (localStorage key <code>${STORAGE_KEY}</code>). Your other Svenska Spel scores stay untouched.</div>
          <div id="reset-area">
            <button class="hw-btn-ghost" id="btn-reset-ask">Reset Svåra ord data…</button>
          </div>
        </div>
      </div>`;

    $("#back-home").onclick = renderHome;

    $$("#set-new-group .hw-pill-opt").forEach(b => {
      b.onclick = () => {
        state.settings.newPerDay = +b.dataset.n;
        state.settings.taskBias = "normal";
        saveState();
        Sfx.click();
        renderSettings();
      };
    });
    $$("#set-ret-group .hw-pill-opt").forEach(b => {
      b.onclick = () => {
        state.settings.retention = +b.dataset.r;
        saveState();
        Sfx.click();
        renderSettings();
      };
    });
    $("#btn-reset-ask").onclick = () => {
      $("#reset-area").innerHTML = `
        <div class="hw-feedback kind-miss" style="margin-top:0">
          <div style="margin-bottom:10px">Are you sure you want to erase all Svåra ord cards, streak, and zone history?</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn primary" id="btn-reset-confirm">Yes, reset everything</button>
            <button class="btn" id="btn-reset-cancel">Cancel</button>
          </div>
        </div>`;
      $("#btn-reset-confirm").onclick = () => {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        saveState();
        Sfx.click();
        if (typeof toast === "function") toast("Svåra ord progress reset.", 3500);
        renderHome();
      };
      $("#btn-reset-cancel").onclick = renderSettings;
    };
  }

  /* ======================== KEYBOARD SHORTCUTS ======================== */
  document.addEventListener("keydown", e => {
    const active = document.activeElement;
    const inInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");

    if (e.key === "Enter") {
      const btn = $$("[data-enter-action]:not(:disabled)").find(el => el.offsetParent !== null);
      if (btn) {
        e.preventDefault();
        btn.click();
      }
      return;
    }

    if (inInput) return;

    if (e.code === "Space") {
      const audioBtn = $$("[data-space-audio]").find(el => el.offsetParent !== null);
      if (audioBtn) {
        e.preventDefault();
        audioBtn.click();
      }
      return;
    }

    if (e.key >= "1" && e.key <= "4") {
      const idx = Number(e.key) - 1;
      const choice = $('.hw-choice[data-idx="' + idx + '"]:not(:disabled)');
      if (choice) {
        e.preventDefault();
        choice.click();
      }
      return;
    }

    if (e.key === "0" || e.key === "5") {
      const noIdea = $("#btn-noidea:not(:disabled)");
      if (noIdea) {
        e.preventDefault();
        noIdea.click();
      }
    }
  });

  /* ======================== DYNAMIC SCRIPT LOADER ======================== */
  function setLoadingLine(text) {
    const el = $("#hw-loading");
    if (el) {
      el.textContent = text;
    } else {
      app.innerHTML = `<div class="hw-loading-line" id="hw-loading">${esc(text)}</div>`;
    }
  }

  function hasWordContent(w) {
    return !!(w && typeof w === "object" && w.id && w.lemma && Array.isArray(w.sentences) && w.sentences.length > 0);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(true);
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
  }

  async function loadDatasetFrom(dir) {
    window.HARD_INDEX = undefined;
    window.HARD_WORDS = [];
    setLoadingLine("Loading words…");
    await loadScript(dir + "/index.js");
    if (!window.HARD_INDEX || !Array.isArray(window.HARD_INDEX.files)) {
      throw new Error("Invalid HARD_INDEX in " + dir);
    }
    const files = window.HARD_INDEX.files;
    const total = files.length;
    let done = 0;
    let failed = 0;
    const BATCH = 6;
    for (let i = 0; i < total; i += BATCH) {
      const slice = files.slice(i, i + BATCH);
      await Promise.all(slice.map(f => {
        const src = dir + "/" + f;
        return loadScript(src).catch(err => {
          failed++;
          console.warn("[Svåra ord] Skipping data file that failed to load:", src, err && err.message ? err.message : err);
          return false;
        });
      }));
      done = Math.min(total, i + slice.length);
      if (total > 1) {
        setLoadingLine("Loading words… (" + done + "/" + total + ")");
      }
    }
    return { total: total, failed: failed };
  }

  async function boot() {
    loadState();
    setLoadingLine("Loading words…");

    // Load generated hard audio map if available (ignore if not generated yet)
    try {
      await loadScript("hard/audio-map-hard.js");
    } catch (e) {
      console.warn("[Svåra ord] hard/audio-map-hard.js not loaded; using fallback audio.");
    }

    const params = new URLSearchParams(location.search);
    const forceFixture = params.get("fixture") === "1";

    if (forceFixture) {
      isDemoData = true;
      try {
        await loadDatasetFrom("hard/fixture");
      } catch (e) {
        console.warn("[Svåra ord] Failed to load fixture dataset:", e && e.message ? e.message : e);
      }
    } else {
      try {
        await loadDatasetFrom("hard/data");
        isDemoData = false;
      } catch (e) {
        console.warn("[Svåra ord] hard/data unavailable, falling back to fixture:", e && e.message ? e.message : e);
        isDemoData = true;
        try {
          await loadDatasetFrom("hard/fixture");
        } catch (e2) {
          console.warn("[Svåra ord] Failed to load fixture fallback:", e2 && e2.message ? e2.message : e2);
        }
      }
    }

    indexWords = (window.HARD_INDEX && Array.isArray(window.HARD_INDEX.words)) ? window.HARD_INDEX.words : [];
    wordsById = {};
    for (const w of (window.HARD_WORDS || [])) {
      if (hasWordContent(w)) {
        wordsById[w.id] = w;
      }
    }
    playableWords = Object.values(wordsById).sort((a, b) => (a.rank || 99999) - (b.rank || 99999));

    // Read-only debug/test handle
    window.HARD_DEBUG = {
      isDemoData: () => isDemoData,
      getState: () => state,
      getSession: () => session,
      getCurrentWord: () => session && session.currentWord,
      getCurrentSentence: () => session && session.currentSentence,
      playableCount: () => playableWords.length,
      openPredictTask: (wordId) => {
        const w = (wordId && wordsById[wordId]) || playableWords[0];
        if (!w || !w.sentences || !w.sentences.length) return false;
        const sent = w.sentences.find(s => (s.chunks || []).length >= 3) || w.sentences[0];
        session = {
          mode: "review",
          isMorgon: false,
          isExtra: true,
          words: [w],
          idx: 0,
          prevTask: "predict_last",
          prevSentType: sent.type,
          combo: 0,
          xp: 0,
          correctCount: 0,
          currentWord: w,
          currentSentence: sent
        };
        screen = "review";
        renderReviewPredictLast(w, sent, "Review 1/1", 0);
        return true;
      }
    };

    renderHome();
  }

  boot().catch(err => {
    console.warn("[Svåra ord] Boot warning:", err && err.message ? err.message : err);
    renderHome();
  });
})();
