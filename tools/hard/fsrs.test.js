"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const FSRS = require("../../hard/fsrs.js");

test("R(0, S) equals 1 for any positive stability", () => {
  for (const S of [0.2, 1, 3.7, 15, 250]) {
    assert.equal(FSRS.retrievability(0, S), 1);
  }
  assert.ok(FSRS.retrievability(5, 5) < 1);
  assert.ok(Math.abs(FSRS.retrievability(10, 10) - 0.9) < 1e-9);
});

test("interval grows with repeated Good reviews", () => {
  let day = "2026-01-01";
  let card = FSRS.review(null, FSRS.GRADES.GOOD, day, 0.90);
  const intervals = [card.interval];

  for (let i = 0; i < 6; i++) {
    day = card.due;
    card = FSRS.review(card, FSRS.GRADES.GOOD, day, 0.90);
    intervals.push(card.interval);
  }

  for (let i = 1; i < intervals.length; i++) {
    assert.ok(
      intervals[i] > intervals[i - 1],
      `Expected interval[${i}]=${intervals[i]} > interval[${i - 1}]=${intervals[i - 1]} (all: ${intervals.join(", ")})`
    );
  }
});

test("Again shrinks stability, increments lapses, and schedules due tomorrow", () => {
  let day = "2026-01-01";
  let card = FSRS.review(null, FSRS.GRADES.GOOD, day, 0.90);
  day = card.due;
  card = FSRS.review(card, FSRS.GRADES.GOOD, day, 0.90);
  const prevS = card.S;
  const prevLapses = card.lapses;

  day = card.due;
  const lapsed = FSRS.review(card, FSRS.GRADES.AGAIN, day, 0.90);

  assert.ok(lapsed.S < prevS, `Expected lapsed S (${lapsed.S}) < prevS (${prevS})`);
  assert.equal(lapsed.lapses, prevLapses + 1);
  assert.equal(lapsed.interval, 1);
  assert.equal(lapsed.due, FSRS.addDays(day, 1));
});

test("Easy > Good > Hard intervals on first and subsequent reviews", () => {
  const day0 = "2026-02-01";
  const firstHard = FSRS.review(null, FSRS.GRADES.HARD, day0, 0.90);
  const firstGood = FSRS.review(null, FSRS.GRADES.GOOD, day0, 0.90);
  const firstEasy = FSRS.review(null, FSRS.GRADES.EASY, day0, 0.90);

  assert.ok(firstEasy.interval > firstGood.interval, "first Easy > Good");
  assert.ok(firstGood.interval > firstHard.interval, "first Good > Hard");

  const nextDay = firstGood.due;
  const nextHard = FSRS.review(firstGood, FSRS.GRADES.HARD, nextDay, 0.90);
  const nextGood = FSRS.review(firstGood, FSRS.GRADES.GOOD, nextDay, 0.90);
  const nextEasy = FSRS.review(firstGood, FSRS.GRADES.EASY, nextDay, 0.90);

  assert.ok(nextEasy.interval > nextGood.interval, `later Easy (${nextEasy.interval}) > Good (${nextGood.interval})`);
  assert.ok(nextGood.interval > nextHard.interval, `later Good (${nextGood.interval}) > Hard (${nextHard.interval})`);
});

test("higher target retention yields shorter interval", () => {
  const S = 30;
  const i85 = FSRS.interval(S, 0.85);
  const i90 = FSRS.interval(S, 0.90);
  const i95 = FSRS.interval(S, 0.95);

  assert.ok(i95 < i90, `Expected 0.95 (${i95}) < 0.90 (${i90})`);
  assert.ok(i90 < i85, `Expected 0.90 (${i90}) < 0.85 (${i85})`);
});

test("interval never exceeds 1000 days and is at least 1 day", () => {
  assert.equal(FSRS.interval(1e6, 0.85), 1000);
  assert.equal(FSRS.interval(0.01, 0.95), 1);

  let day = "2026-01-01";
  let card = FSRS.review(null, FSRS.GRADES.EASY, day, 0.85);
  for (let i = 0; i < 30; i++) {
    day = card.due;
    card = FSRS.review(card, FSRS.GRADES.EASY, day, 0.85);
    assert.ok(card.interval >= 1 && card.interval <= 1000);
  }
});

test("difficulty D always stays within 1..10", () => {
  let day = "2026-01-01";
  let easyCard = FSRS.review(null, FSRS.GRADES.EASY, day, 0.90);
  let hardCard = FSRS.review(null, FSRS.GRADES.AGAIN, day, 0.90);

  for (let i = 0; i < 40; i++) {
    easyCard = FSRS.review(easyCard, FSRS.GRADES.EASY, easyCard.due, 0.90);
    hardCard = FSRS.review(hardCard, FSRS.GRADES.AGAIN, hardCard.due, 0.90);
    assert.ok(easyCard.D >= 1 && easyCard.D <= 10, `easyCard.D out of bounds: ${easyCard.D}`);
    assert.ok(hardCard.D >= 1 && hardCard.D <= 10, `hardCard.D out of bounds: ${hardCard.D}`);
  }
});

test("autoGrade enforces spec rules including MC never Easy", () => {
  assert.equal(FSRS.autoGrade({ correct: false, ms: 1000, isMC: false }), 1);
  assert.equal(FSRS.autoGrade({ correct: true, ms: 2000, hintUsed: true, isMC: false }), 2);
  assert.equal(FSRS.autoGrade({ correct: true, ms: 7000, isMC: true }), 2);
  assert.equal(FSRS.autoGrade({ correct: true, ms: 2000, isMC: true }), 3); // MC never 4
  assert.equal(FSRS.autoGrade({ correct: true, ms: 13000, isMC: false }), 2);
  assert.equal(FSRS.autoGrade({ correct: true, ms: 8000, isMC: false }), 3);
  assert.equal(FSRS.autoGrade({ correct: true, ms: 4000, isMC: false }), 4);
});
