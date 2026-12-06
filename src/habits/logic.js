// Grow Every Day: small daily habits and one weekly challenge for kids, and matching daily
// and weekly practices for parents. They follow seven skills for an unpredictable future.
// Kept DOM-free so the rotation and counting can be tested in Node.

export const PILLARS = [
  { id: "learn", icon: "🧗", name: "Learning how to learn", why: "Praise effort and strategy, and get comfortable with being confused for a while. Kids who know how to learn can pick up whatever the future needs." },
  { id: "basics", icon: "📚", name: "Strong basics", why: "Reading, writing, numbers and logic, plus the habit of checking whether an answer could be wrong." },
  { id: "agency", icon: "🛠️", name: "Doing it myself", why: "Owning real small problems, failing safely, and learning how money works." },
  { id: "heart", icon: "💛", name: "Kindness and character", why: "Kindness, honesty and working well with others matter more as machines do more." },
  { id: "feel", icon: "🌡️", name: "Handling feelings", why: "Naming feelings, calming down, and being OK with boredom." },
  { id: "tech", icon: "🤖", name: "Tech as a tool", why: "Use screens and AI to build and to question, while protecting sleep, attention and play." },
  { id: "wonder", icon: "🔭", name: "Curiosity", why: "Going deep on a few interests and trying lots of new things." },
];
export const PILLAR = Object.fromEntries(PILLARS.map((p) => [p.id, p]));

// Kid habits: one short line each. `young` replaces the text for Kindergarten to Grade 2.
export const KID_DAILY = {
  learn: [
    { id: "k-yet", icon: "🧗", text: "Try something tricky. If it feels hard, say \"I can't do it… YET!\"" },
    { id: "k-oops", icon: "🔍", text: "Find one mistake you made today and tell a grown-up what you learned from it." },
    { id: "k-explain", icon: "🗣️", text: "Explain out loud how you solved a problem." },
  ],
  basics: [
    { id: "k-read", icon: "📖", text: "Read for 20 minutes.", young: "Read a book for 10 minutes, or read to a grown-up." },
    { id: "k-write", icon: "✏️", text: "Write 3 sentences about your day.", young: "Draw your day and write one sentence about it." },
    { id: "k-check", icon: "🕵️", text: "Be an answer detective: check one answer a second way." },
  ],
  agency: [
    { id: "k-job", icon: "🧹", text: "Do one job at home all by yourself, with no reminder." },
    { id: "k-bag", icon: "🎒", text: "Get your own bag and clothes ready for tomorrow." },
    { id: "k-solve", icon: "🙋", text: "Try to solve one small problem yourself before asking for help." },
  ],
  heart: [
    { id: "k-kind", icon: "💛", text: "Do one kind thing for someone." },
    { id: "k-thanks", icon: "🙏", text: "Say thank you to someone and tell them why." },
    { id: "k-promise", icon: "🤝", text: "Keep a promise, or tell the truth when it's hard." },
  ],
  feel: [
    { id: "k-feel", icon: "🌡️", text: "Name a feeling you had today and what you did about it." },
    { id: "k-breathe", icon: "🎈", text: "Take 5 slow balloon breaths." },
    { id: "k-bored", icon: "🧩", text: "Feeling bored? Make up a game with no screen." },
  ],
  tech: [
    { id: "k-night", icon: "🌙", text: "Screens off one hour before bed." },
    { id: "k-move", icon: "🏃", text: "Play outside or move your body for 30 minutes." },
    { id: "k-true", icon: "🤔", text: "Check one thing you saw or heard: is it really true?", young: "Ask a grown-up: \"How do we know that's true?\"" },
  ],
  wonder: [
    { id: "k-why", icon: "❓", text: "Ask a big \"why\" question and find the answer with a grown-up." },
    { id: "k-notice", icon: "🐞", text: "Notice something new outside, like a bug, a cloud or a leaf. Draw it!" },
    { id: "k-make", icon: "🎨", text: "Make something: a drawing, a song, a block build or a story." },
  ],
};

export const KID_WEEKLY = [
  { id: "kw-chef", pillar: "agency", icon: "🍳", name: "Junior Chef", text: "Help plan and cook one meal. Measure the ingredients yourself!" },
  { id: "kw-teach", pillar: "learn", icon: "🧑‍🏫", name: "Be the teacher", text: "Teach a grown-up something you learned this week." },
  { id: "kw-box", pillar: "wonder", icon: "📦", name: "Box Builder", text: "Build something amazing from a cardboard box, tape and string." },
  { id: "kw-jars", pillar: "agency", icon: "🪙", name: "Money jars", text: "Split your coins into Save, Spend and Share jars. Count each jar." },
  { id: "kw-note", pillar: "heart", icon: "💌", name: "Thank-you note", text: "Write or draw a thank-you note for someone special and give it to them." },
  { id: "kw-dive", pillar: "wonder", icon: "🦈", name: "Deep dive", text: "Pick one thing you love (sharks, space, trains…) and learn 5 new facts about it." },
  { id: "kw-calm", pillar: "feel", icon: "😌", name: "My calm-down plan", text: "Draw 3 things that help you feel better when you're upset. Put it on the fridge." },
  { id: "kw-puzzle", pillar: "learn", icon: "🧩", name: "Stick with it", text: "Finish a hard puzzle or brain teaser, even if it takes lots of tries." },
  { id: "kw-unplug", pillar: "tech", icon: "📵", name: "Screen-free afternoon", text: "Spend one afternoon with no screens. Tell a grown-up what you did instead." },
  { id: "kw-plant", pillar: "wonder", icon: "🌱", name: "Grow a plant", text: "Plant a seed and check on it every day this week." },
  { id: "kw-fix", pillar: "agency", icon: "🔧", name: "Fix-it mission", text: "Find something messy or broken at home and fix it with a grown-up." },
  { id: "kw-ai", pillar: "tech", icon: "🤖", name: "Ask and check", text: "With a grown-up, ask an AI one question. Then check the answer in a book or with an expert." },
  { id: "kw-helper", pillar: "heart", icon: "🎁", name: "Secret helper", text: "Do a surprise job for your family without being asked." },
  { id: "kw-plan", pillar: "agency", icon: "🗺️", name: "Trip planner", text: "Plan a family outing: where to go, what to bring and how long it takes." },
  { id: "kw-story", pillar: "basics", icon: "📝", name: "Story maker", text: "Write and draw a little book with a beginning, a middle and an end." },
];

export const PARENT_DAILY = {
  learn: [
    { id: "p-praise", text: "Praise effort and strategy, not smarts: \"You kept trying a new way!\"" },
    { id: "p-wait", text: "When they're stuck, wait two minutes, then ask a question instead of giving the answer." },
    { id: "p-dontknow", text: "Say \"I don't know, let's find out\" at least once today." },
  ],
  basics: [
    { id: "p-read", text: "Read together for 15 minutes, or listen to them read." },
    { id: "p-howknow", text: "Ask \"How do you know?\" about an answer, even a right one." },
    { id: "p-math", text: "Do some everyday math together: prices, time, a recipe or a score." },
  ],
  agency: [
    { id: "p-job", text: "Hand over one real job you'd usually do yourself." },
    { id: "p-letfail", text: "Let a small mistake happen (a forgotten snack, a messy job) and talk about it calmly later." },
    { id: "p-choice", text: "Give a choice instead of an order: \"Homework before or after snack?\"" },
  ],
  heart: [
    { id: "p-notice", text: "Notice out loud one kind or honest thing they did." },
    { id: "p-sorry", text: "Model a real apology when you get something wrong." },
    { id: "p-helped", text: "Ask: \"Who did you help today? Who helped you?\"" },
  ],
  feel: [
    { id: "p-myfeel", text: "Name your own feeling out loud and say how you'll calm down." },
    { id: "p-name", text: "When they're upset, name the feeling before fixing anything: \"You're frustrated. That's OK.\"" },
    { id: "p-bored", text: "Allow some boredom. Don't fill every gap with a screen." },
  ],
  tech: [
    { id: "p-dinner", text: "Phones away at dinner, yours too." },
    { id: "p-sleep", text: "Screens off an hour before bed, to protect 9 to 12 hours of sleep." },
    { id: "p-play", text: "Give 10 minutes of play that they lead, with your full attention." },
  ],
  wonder: [
    { id: "p-day", text: "Ask about the best and the hardest part of their day." },
    { id: "p-question", text: "Follow one of their questions all the way to an answer together." },
    { id: "p-curious", text: "Share something that made you curious today." },
  ],
};

export const PARENT_WEEKLY = [
  { id: "pw-meeting", pillar: "agency", text: "Family meeting (15 minutes): look at the week ahead and let each child plan or own one thing." },
  { id: "pw-money", pillar: "agency", text: "Money talk: give a small allowance or budget and let them decide how to save, spend and share it." },
  { id: "pw-deep", pillar: "wonder", text: "Go deep on one interest: a library trip, a museum, or a project about something they love." },
  { id: "pw-ai", pillar: "tech", text: "Use AI together: ask it something, check the answer, and talk about how it could be wrong." },
  { id: "pw-sleep", pillar: "tech", text: "Tech and sleep check: devices out of bedrooms and bedtimes kept? Adjust one thing." },
  { id: "pw-kind", pillar: "heart", text: "Family kindness project: help a neighbor, give away toys, or write cards." },
  { id: "pw-new", pillar: "wonder", text: "Try something new together: a food, a sport, a place or a skill." },
  { id: "pw-lead", pillar: "agency", text: "Let them lead: they plan a family activity from start to finish." },
  { id: "pw-oneone", pillar: "heart", text: "30 minutes of one-on-one time with each child, doing what they choose." },
  { id: "pw-fail", pillar: "learn", text: "Tell them about something you struggled with, and how you kept going." },
  { id: "pw-unplug", pillar: "feel", text: "Unplugged afternoon: a few hours with no screens for the whole family." },
  { id: "pw-problem", pillar: "agency", text: "Give them a real small problem to own this week, like planning a lunch or sorting a shelf." },
];

export const FEELINGS = [
  { id: "happy", icon: "😊", name: "Happy" },
  { id: "calm", icon: "😌", name: "Calm" },
  { id: "excited", icon: "🤩", name: "Excited" },
  { id: "tired", icon: "🥱", name: "Tired" },
  { id: "worried", icon: "😟", name: "Worried" },
  { id: "sad", icon: "😢", name: "Sad" },
  { id: "angry", icon: "😠", name: "Angry" },
];
export const FEELING = Object.fromEntries(FEELINGS.map((f) => [f.id, f]));
export const FEEL_TIP = {
  tired: "Being tired makes everything harder. A good sleep tonight will help!",
  worried: "It's OK to feel worried. Try balloon breaths, then tell a grown-up what's on your mind.",
  sad: "It's OK to feel sad. A hug or talking to a grown-up can help.",
  angry: "It's OK to feel angry. Stop, take balloon breaths, and wait until you feel calmer to talk.",
};

/* ---------- dates ---------- */
export const isoDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
// Whole days since 1 Jan 1970 for the local calendar date.
export const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
export function monday(d = new Date()) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return m;
}
export const weekKey = (d = new Date()) => isoDay(monday(d));
// Weeks counted from Monday 5 Jan 1970 (day 4).
export const weekNum = (d = new Date()) => Math.floor((dayNum(monday(d)) - 4) / 7);
export const weekDays = (d = new Date()) => Array.from({ length: 7 }, (_, i) => { const x = monday(d); x.setDate(x.getDate() + i); return isoDay(x); });

/* ---------- today's picks ---------- */
export const isYoung = (grade) => ["K", "1", "2"].includes(String(grade));
const OFFSETS = [0, 3, 5]; // three different skills each day; every skill comes up 3 days a week
function pick(bank, d) {
  const n = dayNum(d), round = Math.floor(n / 7);
  return OFFSETS.map((o, j) => { const p = PILLARS[(n + o) % PILLARS.length].id, list = bank[p]; return { ...list[(round + j) % list.length], pillar: p }; });
}
export function kidToday(grade, d = new Date()) {
  const young = isYoung(grade);
  return pick(KID_DAILY, d).map((h) => ({ ...h, text: young && h.young ? h.young : h.text }));
}
export const parentToday = (d = new Date()) => pick(PARENT_DAILY, d);
export const kidWeek = (d = new Date()) => KID_WEEKLY[weekNum(d) % KID_WEEKLY.length];
export const parentWeek = (d = new Date()) => PARENT_WEEKLY[weekNum(d) % PARENT_WEEKLY.length];

/* ---------- counting ---------- */
// rec: { days: { "2026-12-07": { done: [ids], feel } }, weeks: { "2026-12-07": { done } } }
export const doneOn = (rec, day) => rec?.days?.[day]?.done || [];
export function weekSummary(rec, d = new Date()) {
  const days = weekDays(d);
  const per = days.map((x) => doneOn(rec, x).length);
  return { days: per.filter((n) => n > 0).length, habits: per.reduce((a, b) => a + b, 0), challenge: !!rec?.weeks?.[weekKey(d)]?.done, feelings: days.map((x) => rec?.days?.[x]?.feel || null) };
}
// Days in a row (ending today, or yesterday if today has nothing yet) with at least one habit done.
export function habitStreak(rec, d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  if (!doneOn(rec, isoDay(x)).length) x.setDate(x.getDate() - 1);
  let n = 0;
  while (doneOn(rec, isoDay(x)).length) { n++; x.setDate(x.getDate() - 1); }
  return n;
}
// Keep about four months of days and weeks.
export function prune(rec, d = new Date()) {
  const cut = new Date(d); cut.setDate(cut.getDate() - 120);
  const c = isoDay(cut);
  for (const k of ["days", "weeks"]) for (const day of Object.keys(rec?.[k] || {})) if (day < c) delete rec[k][day];
  return rec;
}
