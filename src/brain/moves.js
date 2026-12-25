// Off-screen "brain activation" exercises: a 5-minute Warm-Up that Pip leads out loud, and
// Build It, where the child copies a pattern with real blocks, crayons or coins.
// These are original exercises of the kind child-development guides suggest (movement with
// rules, copying sequences, balance, counting while moving, waiting for a signal, calming
// down). They're practice and fun, not a promise of results. Kept DOM-free for tests.

// Each step: id, icon, title, say (what Pip reads), secs (a timer) or none (child taps Next).
// level is 1 to 10 (from age and difficulty, see logic.js); grade picks the counting.

const pickBy = (arr, n) => arr[((n % arr.length) + arr.length) % arr.length];

const WAKE = [
  (l) => ({ id: "jacks", icon: "⭐", title: "Star jumps", say: `Let's wake up your body! Do ${10 + Math.min(10, l)} star jumps. Arms and legs out, then in. Count out loud!`, secs: 30 }),
  (l) => ({ id: "march", icon: "🥁", title: "March and count", say: `March on the spot, knees up high, and count to ${20 + l * 2}. Swing your arms!`, secs: 30 }),
  (l) => ({ id: "frog", icon: "🐸", title: "Frog jumps", say: `Squat down like a frog and do ${5 + Math.ceil(l / 2)} big frog jumps. Land softly!`, secs: 30 }),
  () => ({ id: "bear", icon: "🐻", title: "Bear walk", say: "Walk like a bear on your hands and feet, across the room and back.", secs: 30 }),
];

const COORD = [
  (l) => ({ id: "cross", icon: "✖️", title: "Cross the middle", say: `Touch your right hand to your left knee, then your left hand to your right knee. Keep going and count to ${10 + l * 2}.`, secs: 30 }),
  () => ({ id: "patrub", icon: "🤚", title: "Pat and rub", say: "Pat your head with one hand and rub your tummy in circles with the other. Now swap hands! It's tricky. Keep trying.", secs: 30 }),
  (l) => ({ id: "fingers", icon: "🖐️", title: "Finger tap", say: `Touch your thumb to each finger, one, two, three, four, then back again. ${l >= 5 ? "Now do both hands at the same time!" : "Then try the other hand."}`, secs: 30 }),
  () => ({ id: "elbow", icon: "💪", title: "Elbow to knee", say: "Lift one knee and touch it with the opposite elbow. Switch sides, slowly, ten times.", secs: 30 }),
];

const BALANCE = [
  (l) => ({ id: "flamingo", icon: "🦩", title: "Flamingo balance", say: `Stand on one foot like a flamingo for ${l >= 4 ? 15 : 10} seconds. Then switch feet.${l >= 7 ? " Super hard: close your eyes!" : ""}`, secs: l >= 4 ? 30 : 20, half: "Switch feet!" }),
  (l) => ({ id: "tree", icon: "🌳", title: "Tree pose", say: `Stand tall, put one foot on your other leg, and hands together like a tree. Hold still. ${l >= 6 ? "Now reach your branches up high!" : ""}`, secs: 30, half: "Switch legs!" }),
  () => ({ id: "statue", icon: "🗿", title: "Statue", say: "Freeze like a statue. Don't move, don't laugh, don't even blink if you can! Hold it until the timer ends.", secs: 20 }),
];

// Counting while tossing a ball (or a rolled-up sock) mixes movement with math facts.
export function countBy(grade, day = 0) {
  const g = grade === "K" ? 0 : +grade || 2;
  const steps = g <= 0 ? [1] : g === 1 ? [1, 2, 10] : g === 2 ? [2, 5, 10] : g === 3 ? [2, 3, 4, 5] : [3, 4, 6, 7, 8];
  const by = pickBy(steps, day);
  const to = by === 1 ? 20 : by * (g <= 2 ? 10 : 12);
  return { by, to };
}
const TOSS = (grade, day) => {
  const { by, to } = countBy(grade, day);
  return { id: "toss", icon: "🧦", title: "Toss and count", say: `Get a soft ball or a rolled-up sock. Toss it up and catch it. Every catch, count by ${by === 1 ? "ones" : by + "s"}: ${[1, 2, 3].map((i) => i * by).join(", ")}, all the way to ${to}. If you drop it, keep counting from where you were!` };
};

// Clap and stomp: Pip calls a pattern; the child copies it with their body.
export const BEATS = ["clap", "stomp", "snap", "pat your knees"];
export function beatPattern(level, rnd = Math.random) {
  const len = Math.min(7, 2 + Math.ceil(level / 2)), kinds = level <= 2 ? 2 : level <= 5 ? 3 : 4, out = [];
  for (let i = 0; i < len; i++) out.push(BEATS[Math.floor(rnd() * kinds)]);
  return out;
}
const BEAT_ICON = { clap: "👏", stomp: "🦶", snap: "🫰", "pat your knees": "🦵" };
export const beatIcons = (p) => p.map((b) => BEAT_ICON[b]).join(" ");

// Wait for GO: jump only on "GO!", never on a word that starts the same way.
export const TRICKS = ["GOAT!", "GOLD!", "GRAPE!", "GLOW!", "GO-KART!", "GOOSE!"];
export function goRounds(level, rnd = Math.random) {
  const n = 6, out = [];
  for (let i = 0; i < n; i++) out.push(rnd() < (level >= 5 ? 0.45 : 0.35) ? TRICKS[Math.floor(rnd() * TRICKS.length)] : "GO!");
  if (!out.includes("GO!")) out[n - 1] = "GO!";
  return out;
}

// The whole warm-up for a day: about 5 minutes, ending with a calm-down.
export function warmup({ level = 4, grade = "2", day = 0 } = {}) {
  return [
    pickBy(WAKE, day)(level),
    pickBy(COORD, day + 1)(level),
    { id: "beats", icon: "👏", title: "Clap and stomp", say: "Listen to Pip's pattern, then copy it with your body. Ready?", rounds: 3 },
    pickBy(BALANCE, day + 2)(level),
    TOSS(grade, Math.floor(day / 2)),
    { id: "go", icon: "🚦", title: "Wait for GO", say: "Crouch down. When Pip says GO, jump up high! But if Pip says a different word, like goat, stay down. Wait for it…" },
    { id: "cool", icon: "🎈", title: "Cool down", say: "Last one. Squeeze your fists and scrunch your face up tight… hold it… and let go. Now three slow balloon breaths. In through your nose, out through your mouth.", secs: 30 },
  ];
}

/* ---------- Build It ---------- */
export const BLOCKS = [
  { id: "r", icon: "🟥", name: "red" },
  { id: "b", icon: "🟦", name: "blue" },
  { id: "y", icon: "🟨", name: "yellow" },
  { id: "g", icon: "🟩", name: "green" },
];
// Two kinds of round: copy a row from memory, or work out what comes next in a repeating pattern.
export function buildRound(level, round = 0, rnd = Math.random) {
  const colors = BLOCKS.slice(0, level <= 2 ? 2 : level <= 5 ? 3 : 4);
  const pick = () => colors[Math.floor(rnd() * colors.length)];
  if (round % 2 === 1 && level >= 2) {
    const unitLen = level <= 4 ? 2 : level <= 7 ? 3 : 4;
    let unit = Array.from({ length: unitLen }, pick);
    if (new Set(unit.map((u) => u.id)).size === 1) unit[unitLen - 1] = colors.find((c) => c.id !== unit[0].id);
    const shown = [...unit, ...unit, ...unit.slice(0, 1)];
    const next = [...unit.slice(1), unit[0]].slice(0, Math.min(3, unitLen));
    return { kind: "next", shown, answer: next, secs: 0 };
  }
  const len = Math.min(8, 3 + Math.floor(level / 2));
  const row = Array.from({ length: len }, pick);
  return { kind: "copy", shown: row, answer: row, secs: Math.round(2 + len * 0.8) };
}
export const blockIcons = (row) => row.map((b) => b.icon).join("");
