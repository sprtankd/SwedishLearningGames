// FSRS-4.5 scheduler for Svåra ord (no build step; browser + Node compatible)
(function (root) {
  "use strict";

  const F = 19 / 81;
  const C = -0.5;
  const MAX_INTERVAL = 1000;
  const MIN_INTERVAL = 1;
  const DEFAULT_RETENTION = 0.90;

  const W = [
    0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031,
    1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755
  ];

  const GRADES = { AGAIN: 1, HARD: 2, GOOD: 3, EASY: 4 };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function parseDay(dayStr) {
    const parts = String(dayStr).split("-").map(Number);
    return Date.UTC(parts[0], parts[1] - 1, parts[2]);
  }

  function formatDay(utcMs) {
    const d = new Date(utcMs);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function daysBetween(fromDay, toDay) {
    if (!fromDay || !toDay) return 0;
    return Math.max(0, Math.round((parseDay(toDay) - parseDay(fromDay)) / 86400000));
  }

  function addDays(dayStr, days) {
    return formatDay(parseDay(dayStr) + days * 86400000);
  }

  function retrievability(t, S) {
    if (!(S > 0)) return 0;
    const elapsed = Math.max(0, t);
    if (elapsed === 0) return 1;
    return Math.pow(1 + (F * elapsed) / S, C);
  }

  function interval(S, targetRetention) {
    const r = targetRetention == null ? DEFAULT_RETENTION : targetRetention;
    const raw = (S / F) * (Math.pow(r, 1 / C) - 1);
    return clamp(Math.round(raw), MIN_INTERVAL, MAX_INTERVAL);
  }

  function d0(grade) {
    return clamp(W[4] - (grade - 3) * W[5], 1, 10);
  }

  /**
   * Schedule a card given a grade G in {1, 2, 3, 4}.
   * @param {object|null} card Existing card { S, D, last, reps, lapses } or null for first rating
   * @param {number} grade 1=Again, 2=Hard, 3=Good, 4=Easy
   * @param {string} today YYYY-MM-DD day string
   * @param {number} [targetRetention=0.90]
   * @param {number} [elapsedDays] Optional explicit t override (days since last review)
   */
  function review(card, grade, today, targetRetention, elapsedDays) {
    const G = clamp(Math.round(grade), 1, 4);
    const r = targetRetention == null ? DEFAULT_RETENTION : targetRetention;
    const day = today || formatDay(Date.now());

    // First rating
    if (!card || !card.reps) {
      const S = W[G - 1];
      const D = d0(G);
      const lapses = G === 1 ? 1 : 0;
      const ivl = G === 1 ? 1 : interval(S, r);
      return {
        S: S,
        D: D,
        last: day,
        due: addDays(day, ivl),
        interval: ivl,
        reps: 1,
        lapses: lapses
      };
    }

    // Later rating
    const t = elapsedDays != null ? Math.max(0, elapsedDays) : daysBetween(card.last, day);
    const R = retrievability(t, card.S);
    const D0_3 = W[4];
    const nextD = clamp(W[7] * D0_3 + (1 - W[7]) * (card.D - W[6] * (G - 3)), 1, 10);

    let nextS;
    let lapses = card.lapses || 0;
    let ivl;

    if (G >= 2) {
      const hardMult = G === 2 ? W[15] : 1;
      const easyMult = G === 4 ? W[16] : 1;
      const factor =
        Math.exp(W[8]) *
        (11 - card.D) *
        Math.pow(card.S, -W[9]) *
        (Math.exp(W[10] * (1 - R)) - 1) *
        hardMult *
        easyMult;
      nextS = card.S * (factor + 1);
      ivl = interval(nextS, r);
    } else {
      const lapseS =
        W[11] *
        Math.pow(card.D, -W[12]) *
        (Math.pow(card.S + 1, W[13]) - 1) *
        Math.exp(W[14] * (1 - R));
      nextS = Math.min(card.S, Math.max(0.05, lapseS));
      lapses += 1;
      ivl = 1; // due tomorrow
    }

    return {
      S: nextS,
      D: nextD,
      last: day,
      due: addDays(day, ivl),
      interval: ivl,
      reps: (card.reps || 0) + 1,
      lapses: lapses
    };
  }

  /**
   * Auto-grade per spec:
   * - wrong -> 1 (Again)
   * - correct but slow (MC > 6s, typed/built > 12s) or hintUsed -> 2 (Hard)
   * - correct -> 3 (Good)
   * - typed/built correct in under 6s (and no hint) -> 4 (Easy)
   * - multiple-choice NEVER gives 4
   */
  function autoGrade(opts) {
    const correct = !!(opts && opts.correct);
    const ms = opts && typeof opts.ms === "number" ? opts.ms : 5000;
    const hintUsed = !!(opts && opts.hintUsed);
    const isMC = !!(opts && opts.isMC);

    if (!correct) return GRADES.AGAIN;
    if (hintUsed) return GRADES.HARD;
    if (isMC) {
      return ms > 6000 ? GRADES.HARD : GRADES.GOOD;
    }
    if (ms > 12000) return GRADES.HARD;
    if (ms < 6000) return GRADES.EASY;
    return GRADES.GOOD;
  }

  const FSRS = {
    F: F,
    C: C,
    W: W,
    GRADES: GRADES,
    MAX_INTERVAL: MAX_INTERVAL,
    DEFAULT_RETENTION: DEFAULT_RETENTION,
    retrievability: retrievability,
    interval: interval,
    review: review,
    autoGrade: autoGrade,
    daysBetween: daysBetween,
    addDays: addDays
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = FSRS;
  }
  if (root) {
    root.FSRS = FSRS;
  }
})(typeof window !== "undefined" ? window : globalThis);
