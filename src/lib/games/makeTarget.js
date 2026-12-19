// Make the Target: use all four numbers once, with + − × ÷, to reach the target.
// The generator only picks targets it can solve itself, so every puzzle has an answer.

import { randInt, mulberry32, shuffle } from './rng.js';

// Fractions as [numerator, denominator] so division stays exact.
function frac(n, d = 1) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(Math.abs(n), d) || 1;
  return [n / g, d / g];
}
function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }

export function combine(x, y, op) {
  const [a, b] = x; const [c, d] = y;
  if (op === '+') return frac(a * d + c * b, b * d);
  if (op === '−') return frac(a * d - c * b, b * d);
  if (op === '×') return frac(a * c, b * d);
  if (op === '÷') return c === 0 ? null : frac(a * d, b * c);
  return null;
}

export const OPS = ['+', '−', '×', '÷'];

// Every value reachable using all items once. Items: { v: frac, e: 'expression' }.
function solveAll(items, out) {
  if (items.length === 1) {
    const [n, d] = items[0].v;
    if (d === 1 && !out.has(n)) out.set(n, items[0].e);
    return;
  }
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++) {
      if (i === j) continue;
      const rest = items.filter((_, k) => k !== i && k !== j);
      for (const op of OPS) {
        if ((op === '+' || op === '×') && j < i) continue; // order doesn't matter
        const v = combine(items[i].v, items[j].v, op);
        if (!v) continue;
        solveAll([...rest, { v, e: `(${items[i].e} ${op} ${items[j].e})` }], out);
      }
    }
  }
}

export function reachableTargets(numbers) {
  const out = new Map();
  solveAll(numbers.map((n) => ({ v: frac(n), e: String(n) })), out);
  return out;
}

function tidy(expr) {
  return expr.replace(/^\((.*)\)$/, '$1');
}

export const TARGET_LEVELS = {
  easy:   { label: 'Easy',   lo: 1, hi: 9,  tLo: 10, tHi: 30 },
  medium: { label: 'Medium', lo: 1, hi: 12, tLo: 20, tHi: 60 },
  hard:   { label: 'Hard',   lo: 2, hi: 15, tLo: 50, tHi: 150 },
};

export function makeTargetPuzzle(seed, levelId = 'easy') {
  const level = TARGET_LEVELS[levelId] || TARGET_LEVELS.easy;
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 200; attempt++) {
    const numbers = [0, 0, 0, 0].map(() => randInt(rng, level.lo, level.hi));
    const reach = reachableTargets(numbers);
    // Skip targets that are just the sum of the numbers: too easy.
    const sum = numbers.reduce((a, b) => a + b, 0);
    const choices = [...reach.keys()].filter((t) => t >= level.tLo && t <= level.tHi && t !== sum);
    if (choices.length === 0) continue;
    const target = shuffle(rng, choices)[0];
    return { numbers, target, solution: tidy(reach.get(target)) };
  }
  return { numbers: [2, 3, 4, 6], target: 24, solution: '(6 × 4) × (3 − 2)' };
}

export function fracToString([n, d]) {
  return d === 1 ? String(n) : `${n}/${d}`;
}

export function toFrac(n) {
  return frac(n);
}
