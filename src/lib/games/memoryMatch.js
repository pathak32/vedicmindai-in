// Memory Match for young minds: find the pairs, a sum or product and its answer.

import { mulberry32, randInt, shuffle } from './rng.js';

export const MEMORY_LEVELS = {
  easy:   { label: 'Easy',   pairs: 4, make: (r) => { const a = randInt(r, 1, 9), b = randInt(r, 1, 9); return [`${a} + ${b}`, a + b]; } },
  medium: { label: 'Medium', pairs: 6, make: (r) => { const a = randInt(r, 2, 9), b = randInt(r, 2, 9); return [`${a} × ${b}`, a * b]; } },
  hard:   { label: 'Vedic',  pairs: 8, make: (r) => { const t = randInt(r, 1, 9); const n = t * 10 + 5; return [`${n}²`, n * n]; } },
};

export function makeMemoryBoard(seed, levelId = 'easy') {
  const level = MEMORY_LEVELS[levelId] || MEMORY_LEVELS.easy;
  const rng = mulberry32(seed);
  const pairs = []; const usedAnswers = new Set();
  let guard = 0;
  while (pairs.length < level.pairs && guard++ < 500) {
    const [q, a] = level.make(rng);
    if (usedAnswers.has(a)) continue; // each answer appears once, so every match is clear
    usedAnswers.add(a);
    pairs.push({ id: pairs.length, q, a: String(a) });
  }
  const cards = shuffle(rng, pairs.flatMap((p) => [
    { key: `q${p.id}`, pair: p.id, text: p.q },
    { key: `a${p.id}`, pair: p.id, text: p.a },
  ]));
  return { cards, pairs: pairs.length };
}
