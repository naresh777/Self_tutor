// Grow Every Day: the kid card (feelings check-in, three small habits a day, a weekly
// challenge and calm-down breathing) and the Parent corner card (the parent's own daily and
// weekly practices, plus how each child's week went). Data lives in family.habits.
import "./habits.css";
import { PILLARS, PILLAR, FEELINGS, FEELING, FEEL_TIP, isoDay, weekKey, weekDays, kidToday, parentToday, kidWeek, parentWeek, doneOn, weekSummary, habitStreak, prune } from "./logic.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const $$ = (s) => document.querySelectorAll(s);
const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
let calmFor = null; // which child has the breathing panel open

function root(family) {
  family.habits ??= {};
  family.habits.kids ??= {};
  family.habits.parent ??= {};
  return family.habits;
}
const fresh = (r) => { r.days ??= {}; r.weeks ??= {}; return r; };
export const kidData = (family, kidId) => fresh((root(family).kids[kidId] ??= {}));
export const parentData = (family) => fresh(root(family).parent);
export const removeKid = (family, kidId) => { if (family.habits?.kids) delete family.habits.kids[kidId]; };

const sayBtn = (text) => `<button type="button" class="speak sm" data-say="${esc(text)}" aria-label="Hear it" title="Hear it"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></button>`;
const checkRow = (attr, id, done, icon, text, extra = "", after = "") => `<div class="hb-row"><button class="hb-check ${done ? "done" : ""}" ${attr}="${esc(id)}" aria-pressed="${done}"><span class="bx" aria-hidden="true">${done ? "✓" : ""}</span>${icon ? `<span class="hb-ic" aria-hidden="true">${icon}</span>` : ""}<span class="hb-tx">${esc(text)}</span>${extra}</button>${after}</div>`;

/* ---------- kid dashboard card ---------- */
export function kidCard(family, k, speak) {
  const r = kidData(family, k.id), t = isoDay(), rec = r.days[t] || {}, done = rec.done || [];
  const habits = kidToday(k.grade), ch = kidWeek(), chDone = !!r.weeks[weekKey()]?.done;
  const st = habitStreak(r), all = habits.every((h) => done.includes(h.id));
  const feel = rec.feel && FEELING[rec.feel];
  return `<div class="card hb"><div class="row spread"><h2>🌱 Grow Every Day</h2><div class="row">${st ? `<span class="pill warn">${st}-day habit streak</span>` : ""}<span class="muted small">Little habits that make you strong</span></div></div>
  <div><h3>How do you feel today?</h3><div class="hb-feel" role="group" aria-label="How do you feel today?">${FEELINGS.map((f) => `<button class="hb-face ${rec.feel === f.id ? "sel" : ""}" data-hfeel="${f.id}" aria-pressed="${rec.feel === f.id}" title="${f.name}"><span aria-hidden="true">${f.icon}</span><small>${f.name}</small></button>`).join("")}</div>
  ${feel ? `<p class="small ${FEEL_TIP[feel.id] ? "hb-tip" : "muted"}">${FEEL_TIP[feel.id] ? esc(FEEL_TIP[feel.id]) : `You feel ${feel.name.toLowerCase()} today. Thanks for telling me!`}</p>` : ""}</div>
  <div><div class="row spread"><h3>Today's 3 habits</h3><span class="small muted">${done.filter((id) => habits.some((h) => h.id === id)).length} of 3 · +1 star each</span></div>
  <div class="hb-list">${habits.map((h) => checkRow("data-hdo", h.id, done.includes(h.id), h.icon, h.text, "", speak ? sayBtn(h.text) : "")).join("")}</div>
  ${all ? `<div class="fb good">All 3 habits done today. You're growing every day!</div>` : ""}</div>
  <div class="hb-week ${chDone ? "done" : ""}"><span class="hb-big" aria-hidden="true">${ch.icon}</span><div class="hb-wmain"><span class="small muted">This week's challenge · ${esc(PILLAR[ch.pillar].name)}</span><b>${esc(ch.name)}</b><span>${esc(ch.text)}</span></div>
  <div class="row">${speak ? sayBtn(`${ch.name}. ${ch.text}`) : ""}${chDone ? `<span class="pill good">Done! +3 stars</span><button class="btn ghost" data-hweek="undo">Undo</button>` : `<button class="btn primary" data-hweek="do">We did it!</button>`}</div></div>
  <div class="row"><button class="btn" data-hcalm aria-expanded="${calmFor === k.id}">🎈 ${calmFor === k.id ? "Close calm-down breaths" : "Calm-down breaths"}</button></div>
  ${calmFor === k.id ? `<div class="hb-calm"><div class="hb-balloon" aria-hidden="true"></div><p class="hb-breath" aria-live="polite"><span class="in">Breathe in… blow up the balloon</span><span class="out">Breathe out… let it float away</span></p><p class="small muted">Breathe in through your nose while the balloon grows, and out through your mouth while it shrinks. Do it 5 times.</p></div>` : ""}
  </div>`;
}

export function bindKid(family, k, save, addStars, rerender) {
  const r = kidData(family, k.id), t = isoDay();
  const day = () => (r.days[t] ??= { done: [], starred: [] });
  $$("[data-hfeel]").forEach((b) => b.addEventListener("click", () => { const d = day(); d.feel = d.feel === b.dataset.hfeel ? null : b.dataset.hfeel; save(); rerender(); }));
  $$("[data-hdo]").forEach((b) => b.addEventListener("click", () => {
    const d = day(), id = b.dataset.hdo;
    d.done ??= []; d.starred ??= [];
    if (d.done.includes(id)) d.done = d.done.filter((x) => x !== id);
    else { d.done.push(id); if (!d.starred.includes(id)) { d.starred.push(id); addStars(1); } }
    prune(r); save(); rerender();
  }));
  $$("[data-hweek]").forEach((b) => b.addEventListener("click", () => {
    const w = (r.weeks[weekKey()] ??= {});
    if (b.dataset.hweek === "do") { w.done = true; w.at = Date.now(); w.id = kidWeek().id; if (!w.starred) { w.starred = true; addStars(3); } }
    else w.done = false;
    save(); rerender();
  }));
  $$("[data-hcalm]").forEach((b) => b.addEventListener("click", () => { calmFor = calmFor === k.id ? null : k.id; rerender(); }));
}

/* ---------- Parent corner card ---------- */
export function parentCard(family, kid, msg) {
  const p = parentData(family), t = isoDay(), done = doneOn(p, t), wk = p.weeks[weekKey()] || {};
  const mine = parentToday(), pw = parentWeek(), me = weekSummary(p);
  const r = kidData(family, kid.id), ks = weekSummary(r), ch = kidWeek();
  const days = weekDays();
  const tag = (pid) => `<span class="hb-tag">${PILLAR[pid].icon} ${esc(PILLAR[pid].name)}</span>`;
  return `<div class="card hb"><div class="row spread"><h2>🌱 Growing together</h2><span class="pill ${me.days >= 5 ? "good" : me.days >= 2 ? "warn" : ""}">You: ${me.days}/7 days this week</span></div>
  <p class="muted small">Small things, done often, build the skills kids need for a future nobody can predict. Your own example matters most: kids copy what you do far more than what you say. These are for you, the grown-up, and they change every day and every week.</p>
  <h3>Today for you</h3><div class="hb-list">${mine.map((h) => checkRow("data-pdo", h.id, done.includes(h.id), "", h.text, tag(h.pillar))).join("")}</div>
  <h3>This week for you</h3><div class="hb-list">${checkRow("data-pweek", "1", !!wk.done, "", pw.text, tag(pw.pillar))}</div>
  <form id="hbnote" class="hb-note"><label class="f">Sunday check-in: one win this week, and one thing to try next week<textarea id="hbnotetext" rows="2" maxlength="600" placeholder="e.g. Maya fixed her bike chain herself. Next week: phones away at dinner.">${esc(wk.note || "")}</textarea></label><div class="row"><button class="btn" type="submit">Save note</button>${msg === "note" ? `<span class="pill good">Saved</span>` : ""}</div></form>
  <h3>${esc(kid.name)}'s week</h3>
  <div class="stats">
    <div class="stat"><div class="n">${ks.days}/7</div><div class="l">Days with a habit done</div></div>
    <div class="stat"><div class="n">${ks.habits}</div><div class="l">Habits checked off</div></div>
    <div class="stat"><div class="n">${ks.challenge ? "✓" : "–"}</div><div class="l">Challenge: ${esc(ch.name)}</div></div>
  </div>
  <div><span class="small muted">Feelings this week</span><div class="hb-feelweek">${days.map((d, i) => { const f = FEELING[ks.feelings[i]]; return `<span class="${d === t ? "today" : ""}" title="${d}${f ? ": " + f.name : ""}"><small>${DAY_LETTERS[i]}</small>${f ? f.icon : "·"}</span>`; }).join("")}</div>
  ${ks.feelings.filter((f) => ["worried", "sad", "angry"].includes(f)).length >= 2 ? `<p class="small hb-tip">${esc(kid.name)} picked a hard feeling more than once this week. A calm, curious chat ("I noticed… tell me about it") can help, and so can the balloon breaths on ${esc(kid.name)}'s page.</p>` : ""}</div>
  <details><summary class="small"><b>Why these habits?</b> The seven skills behind them</summary><ul class="hb-pillars">${PILLARS.map((x) => `<li><b>${x.icon} ${esc(x.name)}.</b> ${esc(x.why)}</li>`).join("")}</ul></details>
  </div>`;
}

export function bindParent(family, save, rerender) {
  const p = parentData(family), t = isoDay();
  $$("[data-pdo]").forEach((b) => b.addEventListener("click", () => {
    const d = (p.days[t] ??= { done: [] }), id = b.dataset.pdo;
    d.done = d.done.includes(id) ? d.done.filter((x) => x !== id) : [...d.done, id];
    prune(p); save(); rerender(null);
  }));
  $$("[data-pweek]").forEach((b) => b.addEventListener("click", () => { const w = (p.weeks[weekKey()] ??= {}); w.done = !w.done; w.id = parentWeek().id; save(); rerender(null); }));
  document.querySelector("#hbnote")?.addEventListener("submit", (e) => {
    e.preventDefault();
    (p.weeks[weekKey()] ??= {}).note = document.querySelector("#hbnotetext").value.trim().slice(0, 600);
    save(); rerender("note");
  });
}
