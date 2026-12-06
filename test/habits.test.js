import { test } from "node:test";
import assert from "node:assert/strict";
import { PILLARS, KID_DAILY, PARENT_DAILY, KID_WEEKLY, PARENT_WEEKLY, kidToday, parentToday, kidWeek, parentWeek, weekKey, weekNum, weekDays, weekSummary, habitStreak, prune, isoDay } from "../src/habits/logic.js";

const on = (y, m, d) => new Date(y, m - 1, d);

test("every skill has kid and parent habits, and ids are unique", () => {
  for (const p of PILLARS) { assert.ok(KID_DAILY[p.id]?.length >= 3, p.id); assert.ok(PARENT_DAILY[p.id]?.length >= 3, p.id); }
  const ids = [...Object.values(KID_DAILY).flat(), ...Object.values(PARENT_DAILY).flat(), ...KID_WEEKLY, ...PARENT_WEEKLY].map((h) => h.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const w of [...KID_WEEKLY, ...PARENT_WEEKLY]) assert.ok(PILLARS.some((p) => p.id === w.pillar), w.id);
});

test("three habits a day from three different skills, the same all day, different the next day", () => {
  for (let d = 1; d <= 60; d++) {
    const day = on(2026, 12, d), k = kidToday("3", day), p = parentToday(day);
    assert.equal(k.length, 3); assert.equal(p.length, 3);
    assert.equal(new Set(k.map((h) => h.pillar)).size, 3);
    assert.equal(new Set(p.map((h) => h.pillar)).size, 3);
  }
  const morning = new Date(2026, 11, 7, 7), night = new Date(2026, 11, 7, 22);
  assert.deepEqual(kidToday("2", morning), kidToday("2", night));
  assert.notDeepEqual(kidToday("2", on(2026, 12, 7)).map((h) => h.id), kidToday("2", on(2026, 12, 8)).map((h) => h.id));
});

test("every kid habit shows up within a few weeks", () => {
  const seen = new Set();
  for (let d = 0; d < 28; d++) for (const h of kidToday("4", new Date(2026, 11, 7 + d))) seen.add(h.id);
  assert.equal(seen.size, Object.values(KID_DAILY).flat().length);
});

test("younger kids get simpler wording", () => {
  for (let d = 0; d < 28; d++) {
    const day = new Date(2026, 11, 7 + d), young = kidToday("K", day), old = kidToday("5", day);
    young.forEach((h, i) => { const src = Object.values(KID_DAILY).flat().find((x) => x.id === h.id); assert.equal(h.text, src.young || src.text); assert.equal(old[i].text, src.text); });
  }
});

test("weeks start on Monday and the challenge changes each week", () => {
  assert.equal(weekKey(on(2026, 12, 6)), "2026-11-30"); // Sunday belongs to the week before
  assert.equal(weekKey(on(2026, 12, 7)), "2026-12-07");
  assert.equal(weekKey(on(2026, 12, 13)), "2026-12-07");
  assert.equal(weekNum(on(2026, 12, 13)) - weekNum(on(2026, 12, 7)), 0);
  assert.equal(weekNum(on(2026, 12, 14)) - weekNum(on(2026, 12, 7)), 1);
  assert.notEqual(kidWeek(on(2026, 12, 7)).id, kidWeek(on(2026, 12, 14)).id);
  assert.notEqual(parentWeek(on(2026, 12, 7)).id, parentWeek(on(2026, 12, 14)).id);
  assert.deepEqual(weekDays(on(2026, 12, 9)), ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13"]);
});

test("week summary, streak and pruning", () => {
  const rec = { days: { "2026-12-07": { done: ["a", "b"], feel: "happy" }, "2026-12-08": { done: ["c"] }, "2026-12-09": { done: [], feel: "sad" }, "2026-12-05": { done: ["x"] }, "2026-07-01": { done: ["old"] } }, weeks: { "2026-12-07": { done: true }, "2026-06-29": { done: true } } };
  const s = weekSummary(rec, on(2026, 12, 9));
  assert.equal(s.days, 2); assert.equal(s.habits, 3); assert.equal(s.challenge, true);
  assert.deepEqual(s.feelings, ["happy", null, "sad", null, null, null, null]);
  assert.equal(habitStreak(rec, on(2026, 12, 8)), 2);
  assert.equal(habitStreak(rec, on(2026, 12, 9)), 2); // today has nothing yet: count up to yesterday
  assert.equal(habitStreak(rec, on(2026, 12, 11)), 0);
  prune(rec, on(2026, 12, 9));
  assert.equal(rec.days["2026-07-01"], undefined); assert.equal(rec.weeks["2026-06-29"], undefined);
  assert.ok(rec.days["2026-12-05"]);
  assert.equal(isoDay(on(2026, 1, 5)), "2026-01-05");
});
