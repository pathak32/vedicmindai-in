// 60-second Speed Round: quick mental-maths questions that get harder as the
// player answers correctly. Each question names the Vedic trick behind it.

import { randInt, pick } from './rng.js';

const KINDS = [
  // level 0: warm-up
  { level: 0, make: (r) => { const a = randInt(r, 12, 49), b = randInt(r, 11, 49); return { text: `${a} + ${b}`, answer: a + b, trick: 'Add tens first, then ones.' }; } },
  { level: 0, make: (r) => { const a = randInt(r, 2, 9), b = randInt(r, 3, 12); return { text: `${a} × ${b}`, answer: a * b, trick: 'Times tables.' }; } },
  { level: 0, make: (r) => { const a = randInt(r, 40, 99), b = randInt(r, 11, a - 10); return { text: `${a} − ${b}`, answer: a - b, trick: 'Subtract tens first, then ones.' }; } },
  // level 1: Vedic shortcuts on 2-digit numbers
  { level: 1, make: (r) => { const a = randInt(r, 11, 99); return { text: `${a} × 11`, answer: a * 11, trick: '×11: write the two digits and put their sum in the middle.' }; } },
  { level: 1, make: (r) => { const a = randInt(r, 12, 98); return { text: `${a} × 5`, answer: a * 5, trick: '×5: halve the number, then multiply by 10 (Anurupyena).' }; } },
  { level: 1, make: (r) => { const t = randInt(r, 1, 9); const a = t * 10 + 5; return { text: `${a}²`, answer: a * a, trick: 'Ending in 5: tens × (tens + 1), then write 25 (Ekadhikena Purvena).' }; } },
  { level: 1, make: (r) => { const a = randInt(r, 12, 99); return { text: `${a} × 9`, answer: a * 9, trick: '×9: multiply by 10, then subtract the number.' }; } },
  // level 2: Nikhilam near 100 and same-tens
  { level: 2, make: (r) => { const a = randInt(r, 88, 99), b = randInt(r, 88, 99); return { text: `${a} × ${b}`, answer: a * b, trick: 'Near 100 (Nikhilam): cross-subtract the shortfalls, then multiply them.' }; } },
  { level: 2, make: (r) => { const t = randInt(r, 2, 9); const u = randInt(r, 1, 9); const a = t * 10 + u, b = t * 10 + (10 - u); return { text: `${a} × ${b}`, answer: a * b, trick: 'Same tens, ones add to 10: tens × (tens + 1), then ones × ones.' }; } },
  { level: 2, make: (r) => { const a = randInt(r, 101, 112), b = randInt(r, 101, 112); return { text: `${a} × ${b}`, answer: a * b, trick: 'Just above 100: add the extras across, then multiply them.' }; } },
];

export function makeSpeedQuestion(rng, streak) {
  const level = streak >= 8 ? 2 : streak >= 3 ? 1 : 0;
  const options = KINDS.filter((k) => k.level <= level && k.level >= Math.max(0, level - 1));
  return { ...pick(rng, options).make(rng), level };
}

export const SPEED_ROUND_SECONDS = 60;

// Points: 1 for warm-up, 2 for Vedic shortcuts, 3 for the hardest.
export function pointsFor(level) {
  return level + 1;
}
