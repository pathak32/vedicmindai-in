// Brain Skills Check: 15 quick questions across 5 skills, with a report.
// It is a fun skills check for practice, not an IQ test or any kind of
// psychological or medical assessment, and the page says so.

import { mulberry32, randInt, pick, shuffle } from './rng.js';

export const SKILLS = {
  speed: {
    name: 'Calculation speed',
    blurb: 'How quickly and accurately you work out numbers in your head.',
    helps: 'Vedic Maths lessons teach shortcuts like Nikhilam and Ekadhikena, so big sums become one-line answers.',
    lesson: { label: 'Try a free Vedic Maths lesson', to: '/demo' },
  },
  patterns: {
    name: 'Number patterns',
    blurb: 'Spotting the rule behind a series of numbers.',
    helps: 'The Reasoning chapters on number series and analogies practise exactly this, step by step.',
    lesson: { label: 'Open the Reasoning chapters', to: '/reasoning' },
  },
  logic: {
    name: 'Logical reasoning',
    blurb: 'Following clues to a conclusion, like order and coding puzzles.',
    helps: 'Reasoning chapters cover ordering, coding-decoding and syllogisms, the same types used in Olympiads and competitive exams.',
    lesson: { label: 'Open the Reasoning chapters', to: '/reasoning' },
  },
  memory: {
    name: 'Working memory',
    blurb: 'Holding numbers in mind for a few seconds.',
    helps: 'Mental Vedic methods train you to carry digits in your head instead of on paper, and Memory Match keeps it fun.',
    lesson: { label: 'Play Memory Match', to: '/games/memory-match' },
  },
  attention: {
    name: 'Focus and attention',
    blurb: 'Noticing the one thing that does not fit.',
    helps: 'Aptitude practice builds careful checking, so you catch the odd one out under time pressure.',
    lesson: { label: 'Open the Aptitude chapters', to: '/aptitude' },
  },
};

export const SKILL_ORDER = ['speed', 'patterns', 'logic', 'memory', 'attention'];

function optionsAround(rng, answer, spread, count = 4) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < count && guard++ < 100) {
    const delta = randInt(rng, 1, spread) * (rng() < 0.5 ? -1 : 1);
    const v = answer + delta;
    if (v > 0) set.add(v);
  }
  return shuffle(rng, [...set]).map(String);
}

const MAKERS = {
  speed: [
    (r) => { const a = randInt(r, 21, 89); return { prompt: `${a} × 11 = ?`, answer: a * 11, spread: 22 }; },
    (r) => { const t = randInt(r, 2, 9); const n = t * 10 + 5; return { prompt: `${n} × ${n} = ?`, answer: n * n, spread: 100 }; },
    (r) => { const a = randInt(r, 91, 98), b = randInt(r, 91, 98); return { prompt: `${a} × ${b} = ?`, answer: a * b, spread: 30 }; },
    (r) => { const a = randInt(r, 24, 98); return { prompt: `${a} × 5 = ?`, answer: a * 5, spread: 15 }; },
  ].map((f) => (r) => { const q = f(r); return { prompt: q.prompt, options: optionsAround(r, q.answer, q.spread), answer: String(q.answer) }; }),

  patterns: [
    (r) => { const s = randInt(r, 2, 9), d = randInt(r, 3, 9); const seq = [0, 1, 2, 3].map((i) => s + i * d); return { seq, answer: s + 4 * d }; },
    (r) => { const s = randInt(r, 1, 4), m = randInt(r, 2, 3); const seq = [0, 1, 2, 3].map((i) => s * m ** i); return { seq, answer: s * m ** 4 }; },
    (r) => { const s = randInt(r, 1, 5); const seq = [0, 1, 2, 3].map((i) => (s + i) ** 2); return { seq, answer: (s + 4) ** 2 }; },
    (r) => { const a = randInt(r, 1, 5), b = randInt(r, 1, 5); const seq = [a, b, a + b, a + 2 * b]; return { seq, answer: 2 * a + 3 * b }; },
    (r) => { const s = randInt(r, 3, 9), d = randInt(r, 1, 3); const seq = [s, s + d, s + 3 * d, s + 6 * d]; return { seq, answer: s + 10 * d }; },
  ].map((f) => (r) => { const q = f(r); return { prompt: `What comes next?  ${q.seq.join(', ')}, ?`, options: optionsAround(r, q.answer, Math.max(3, Math.round(q.answer / 6))), answer: String(q.answer) }; }),

  logic: [
    (r) => {
      const names = shuffle(r, ['Asha', 'Ravi', 'Meera', 'Kabir', 'Isha', 'Arjun']).slice(0, 4);
      // names[0] tallest ... names[3] shortest
      const clues = shuffle(r, [`${names[0]} is taller than ${names[1]}.`, `${names[1]} is taller than ${names[2]}.`, `${names[2]} is taller than ${names[3]}.`]);
      const askTall = r() < 0.5;
      return { prompt: `${clues.join(' ')} Who is the ${askTall ? 'tallest' : 'shortest'}?`, options: shuffle(r, names), answer: askTall ? names[0] : names[3] };
    },
    (r) => {
      const shift = randInt(r, 1, 3);
      const enc = (w) => w.split('').map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + shift) % 26) + 65)).join('');
      const [w1, w2] = shuffle(r, ['CAT', 'DOG', 'SUN', 'PEN', 'BAT', 'CUP', 'MAP']).slice(0, 2);
      const right = enc(w2);
      const wrong = new Set([right]);
      const enc2 = (w, s) => w.split('').map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + s + 26) % 26) + 65)).join('');
      [shift + 1, shift - 1, shift + 2].forEach((s) => wrong.add(enc2(w2, s)));
      return { prompt: `If ${w1} is written as ${enc(w1)}, how is ${w2} written?`, options: shuffle(r, [...wrong].slice(0, 4)), answer: right };
    },
    (r) => {
      const [a, b, c] = shuffle(r, ['roses', 'tulips', 'lilies', 'daisies']);
      const valid = r() < 0.5;
      const prompt = valid
        ? `All ${a} are flowers. All flowers need water. Do all ${a} need water?`
        : `Some ${b} are red. Some red things are ${c}. Must some ${b} be ${c}?`;
      return { prompt, options: ['Yes, it must be true', 'No, not necessarily', 'No, it can never be true'], answer: valid ? 'Yes, it must be true' : 'No, not necessarily' };
    },
    (r) => {
      const start = pick(r, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const n = randInt(r, 9, 20);
      const ans = days[(days.indexOf(start) + n) % 7];
      const opts = new Set([ans]);
      while (opts.size < 4) opts.add(pick(r, days));
      return { prompt: `Today is ${start}. What day will it be in ${n} days?`, options: shuffle(r, [...opts]), answer: ans };
    },
  ],

  memory: [4, 5, 6].map((len) => (r) => {
    const digits = Array.from({ length: len }, () => randInt(r, 1, 9));
    const right = digits.join('');
    const opts = new Set([right]);
    let guard = 0;
    while (opts.size < 4 && guard++ < 50) {
      const d = digits.slice();
      const i = randInt(r, 0, len - 2);
      if (r() < 0.5) [d[i], d[i + 1]] = [d[i + 1], d[i]]; else d[i] = ((d[i] + randInt(r, 1, 7)) % 9) + 1;
      opts.add(d.join(''));
    }
    return { memorise: right, showMs: 1200 + len * 400, prompt: 'Which number did you see?', options: shuffle(r, [...opts]), answer: right };
  }),

  attention: [
    (r) => { const k = randInt(r, 3, 9); const nums = shuffle(r, Array.from({ length: 12 }, (_, i) => (i + 2) * k)).slice(0, 3); let odd; do { odd = randInt(r, 10, 99); } while (odd % k === 0); return { prompt: 'Which number is the odd one out?', options: shuffle(r, [...nums, odd].map(String)), answer: String(odd) }; },
    (r) => { const evens = shuffle(r, [12, 18, 24, 36, 42, 48, 56, 64, 72]).slice(0, 3); const odd = pick(r, [15, 27, 33, 45, 51, 63, 77]); return { prompt: 'Which number is the odd one out?', options: shuffle(r, [...evens, odd].map(String)), answer: String(odd) }; },
    (r) => { const sq = shuffle(r, [16, 25, 36, 49, 64, 81, 100, 121]).slice(0, 3); const odd = pick(r, [24, 35, 48, 50, 63, 80, 99]); return { prompt: 'Three of these are perfect squares. Which is not?', options: shuffle(r, [...sq, odd].map(String)), answer: String(odd) }; },
    (r) => { const target = randInt(r, 1, 9); const row = Array.from({ length: 16 }, () => randInt(r, 1, 9)); const count = row.filter((d) => d === target).length; return { prompt: `How many times does ${target} appear?  ${row.join(' ')}`, options: shuffle(r, [count, count + 1, count + 2, count > 0 ? count - 1 : count + 3].map(String)), answer: String(count) }; },
  ],
};

export const QUESTION_SECONDS = 20;

export function makeBrainCheck(seed) {
  const rng = mulberry32(seed);
  const questions = [];
  for (const skill of SKILL_ORDER) {
    const makers = shuffle(rng, MAKERS[skill]);
    for (let i = 0; i < 3; i++) questions.push({ skill, ...makers[i % makers.length](rng) });
  }
  // Mix the order but keep one memory question from coming first.
  const mixed = shuffle(rng, questions);
  if (mixed[0].skill === 'memory') mixed.push(mixed.shift());
  return mixed;
}

// answers: [{ skill, correct, ms }]
export function scoreBrainCheck(answers) {
  const per = {};
  for (const s of SKILL_ORDER) per[s] = { correct: 0, total: 0, ms: 0 };
  for (const a of answers) {
    const p = per[a.skill];
    p.total++; p.ms += a.ms;
    if (a.correct) p.correct++;
  }
  const skills = SKILL_ORDER.map((id) => {
    const p = per[id];
    const accuracy = p.total ? p.correct / p.total : 0;
    // A little credit for speed on correct answers: up to 10% of the skill score.
    const avgSec = p.total ? p.ms / p.total / 1000 : QUESTION_SECONDS;
    const speed = Math.max(0, 1 - avgSec / QUESTION_SECONDS);
    const score = Math.round(100 * (0.9 * accuracy + 0.1 * speed * accuracy));
    return { id, ...SKILLS[id], correct: p.correct, total: p.total, score };
  });
  const total = Math.round(skills.reduce((s, k) => s + k.score, 0) / skills.length);
  const sorted = [...skills].sort((a, b) => b.score - a.score);
  return {
    total,
    correct: answers.filter((a) => a.correct).length,
    questions: answers.length,
    skills,
    top: sorted[0],
    grow: sorted[sorted.length - 1],
    band: bandFor(total),
  };
}

export function bandFor(total) {
  return total >= 85 ? 'Sharp' : total >= 65 ? 'Strong' : total >= 45 ? 'Growing' : 'Just starting';
}

// What we keep in the browser after a check, so the full report can be shown
// and shared again later: the score, the band, and each skill's score.
export function compactReport(r) {
  const skills = {};
  for (const s of r.skills) skills[s.id] = s.score;
  return { total: r.total, band: r.band, correct: r.correct, questions: r.questions, skills, top: r.top.id, grow: r.grow.id };
}

// Turns a saved report back into the shape the report screen uses. Reports saved
// before Dec 2026 only kept the score, top skill and skill to grow, so their
// skills list comes back as null.
export function expandReport(saved) {
  if (!saved || typeof saved.total !== 'number') return null;
  const top = SKILLS[saved.top] ? { id: saved.top, ...SKILLS[saved.top] } : null;
  const grow = SKILLS[saved.grow] ? { id: saved.grow, ...SKILLS[saved.grow] } : null;
  if (!top || !grow) return null;
  const hasSkills = saved.skills && typeof saved.skills === 'object' && SKILL_ORDER.every((id) => typeof saved.skills[id] === 'number');
  return {
    total: saved.total,
    band: saved.band || bandFor(saved.total),
    correct: typeof saved.correct === 'number' ? saved.correct : null,
    questions: typeof saved.questions === 'number' ? saved.questions : null,
    skills: hasSkills ? SKILL_ORDER.map((id) => ({ id, ...SKILLS[id], score: saved.skills[id] })) : null,
    top,
    grow,
    at: saved.at || null,
  };
}

export function brainShareText(report) {
  return `I scored ${report.total}/100 on the VedicMindAI Brain Skills Check 🧠 My top skill: ${report.top.name}. Try it free, no sign-up: https://www.vedicmindai.in/games/brain-skills-check`;
}
