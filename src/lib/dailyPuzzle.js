// ─── Daily Vedic Puzzle engine ──────────────────────────────────────────────
// One puzzle a day, the same for every player, worked out from the date alone
// (no server, no database). The board shows a result, e.g. "□□ × □□ = 9312",
// and the player finds the calculation in a limited number of tries. Each try
// is coloured digit by digit, Wordle style.
//
// Two boards a day:
//   main   — Class 6 and up, 6 tries
//   junior — Class 1-5, 4 tries
//
// Every answer comes from a pool that is checked to have exactly ONE answer
// for its template (the two numbers swapped counts as the same answer).
// scripts/check-daily-puzzles.mjs re-checks the next 365 days independently.
//
// Pure functions only: no React, no browser APIs, so it runs in Node too.

// Day 1 of the puzzle. Change this to the real launch date before release;
// puzzle numbers (#1, #2 …) count from here using the player's own date.
export const PUZZLE_EPOCH = '2026-12-21';

export const BOARDS = {
  main:   { id: 'main',   tries: 6, label: 'Main board',   labelHi: 'मुख्य बोर्ड' },
  junior: { id: 'junior', tries: 4, label: 'Junior board', labelHi: 'जूनियर बोर्ड' },
};

// ─── Small helpers ──────────────────────────────────────────────────────────

// mulberry32 — tiny deterministic PRNG, same output in every browser and Node
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffled(list, seed) {
  const out = list.slice();
  const r = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const digitsOf = (n) => String(n).length;

// All unordered pairs (a ≤ b) inside [lo, hi] whose product is `product`.
export function factorPairsInRange(product, lo, hi) {
  const pairs = [];
  for (let a = lo; a <= hi; a++) {
    if (product % a !== 0) continue;
    const b = product / a;
    if (b < a) break;
    if (b <= hi) pairs.push([a, b]);
  }
  return pairs;
}

// ─── Templates ──────────────────────────────────────────────────────────────
// kind 'pair'   : find two numbers, both in [lo, hi], whose product is shown.
// kind 'single' : find one number n in [lo, hi]; the board shows the fixed
//                 operation and its result (n × 11, n × 5, n²).

function pairPool(candidates, lo, hi) {
  return candidates.filter(([a, b]) => factorPairsInRange(a * b, lo, hi).length === 1);
}

function range(lo, hi, step = 1) {
  const out = [];
  for (let n = lo; n <= hi; n += step) out.push(n);
  return out;
}

const TEMPLATES = {
  // ── Main board ──
  near100Below: {
    id: 'near100Below', kind: 'pair', lo: 10, hi: 99,
    sutra: 'Nikhilam', sutraHi: 'निखिलम्',
    hint: 'Nikhilam: both numbers are just below 100',
    hintHi: 'निखिलम्: दोनों संख्याएँ 100 से थोड़ी कम हैं',
    pool: () => {
      const c = [];
      for (let a = 88; a <= 99; a++) for (let b = a; b <= 99; b++) c.push([a, b]);
      return pairPool(c, 10, 99);
    },
  },
  near100Above: {
    id: 'near100Above', kind: 'pair', lo: 100, hi: 999,
    sutra: 'Nikhilam', sutraHi: 'निखिलम्',
    hint: 'Nikhilam: both numbers are just above 100',
    hintHi: 'निखिलम्: दोनों संख्याएँ 100 से थोड़ी ज़्यादा हैं',
    pool: () => {
      const c = [];
      for (let a = 101; a <= 112; a++) for (let b = a; b <= 112; b++) c.push([a, b]);
      return pairPool(c, 100, 999);
    },
  },
  near1000Below: {
    id: 'near1000Below', kind: 'pair', lo: 100, hi: 999,
    sutra: 'Nikhilam', sutraHi: 'निखिलम्',
    hint: 'Nikhilam: both numbers are just below 1000',
    hintHi: 'निखिलम्: दोनों संख्याएँ 1000 से थोड़ी कम हैं',
    pool: () => {
      const c = [];
      for (let a = 985; a <= 999; a++) for (let b = a; b <= 999; b++) c.push([a, b]);
      return pairPool(c, 100, 999);
    },
  },
  sameTens: {
    id: 'sameTens', kind: 'pair', lo: 10, hi: 99,
    sutra: 'Ekadhikena Purvena', sutraHi: 'एकाधिकेन पूर्वेण',
    hint: 'Ekadhikena: same tens digit, units add up to 10',
    hintHi: 'एकाधिकेन: दहाई का अंक एक जैसा, इकाई का जोड़ 10',
    pool: () => {
      const c = [];
      for (let t = 1; t <= 9; t++) for (let u = 1; u <= 4; u++) c.push([10 * t + u, 10 * t + 10 - u]);
      return pairPool(c, 10, 99);
    },
  },
  times11: {
    id: 'times11', kind: 'single', lo: 100, hi: 999, op: 'x11',
    sutra: 'Multiply by 11', sutraHi: '11 से गुणा',
    hint: 'Times 11: the middle digits are sums of neighbouring digits',
    hintHi: '11 का गुणा: बीच के अंक पास-पास के अंकों का जोड़ हैं',
    pool: () => range(100, 999).map((n) => [n]),
  },
  square5: {
    id: 'square5', kind: 'single', lo: 105, hi: 995, op: 'sq',
    sutra: 'Ekadhikena Purvena', sutraHi: 'एकाधिकेन पूर्वेण',
    hint: 'Ekadhikena: a number ending in 5, squared',
    hintHi: 'एकाधिकेन: 5 पर ख़त्म होने वाली संख्या का वर्ग',
    pool: () => range(105, 995, 10).map((n) => [n]),
  },

  // ── Junior board ──
  table: {
    id: 'table', kind: 'pair', lo: 1, hi: 9,
    sutra: 'Times tables', sutraHi: 'पहाड़े',
    hint: 'Two single-digit numbers',
    hintHi: 'एक-एक अंक की दो संख्याएँ',
    pool: () => {
      const c = [];
      for (let a = 2; a <= 9; a++) for (let b = a; b <= 9; b++) c.push([a, b]);
      return pairPool(c, 1, 9);
    },
  },
  times11Junior: {
    id: 'times11Junior', kind: 'single', lo: 10, hi: 99, op: 'x11',
    sutra: 'Multiply by 11', sutraHi: '11 से गुणा',
    hint: 'Times 11: the middle digit is the sum of the two digits',
    hintHi: '11 का गुणा: बीच का अंक दोनों अंकों का जोड़ है',
    pool: () => range(10, 99).map((n) => [n]),
  },
  times5Junior: {
    id: 'times5Junior', kind: 'single', lo: 10, hi: 99, op: 'x5',
    sutra: 'Anurupyena', sutraHi: 'आनुरूप्येण',
    hint: 'Times 5: halve the number, then multiply by 10',
    hintHi: '5 का गुणा: संख्या का आधा करें, फिर 10 से गुणा करें',
    pool: () => range(10, 99).map((n) => [n]),
  },
};

const ROTATION = {
  main:   ['near100Below', 'sameTens', 'times11', 'near100Above', 'square5', 'near1000Below'],
  junior: ['table', 'times11Junior', 'times5Junior'],
};

// Pools are built once and shuffled with a fixed seed, so the order is the
// same everywhere. Each template walks its own shuffled pool, so an answer
// does not come back until the whole pool has been used.
const POOL_CACHE = {};
function shuffledPool(templateId) {
  if (!POOL_CACHE[templateId]) {
    POOL_CACHE[templateId] = shuffled(TEMPLATES[templateId].pool(), hashString('vedicmind-puzzle:' + templateId));
  }
  return POOL_CACHE[templateId];
}

export function templateFor(templateId) {
  return TEMPLATES[templateId];
}

export function opResult(template, numbers) {
  if (template.kind === 'pair') return numbers[0] * numbers[1];
  const n = numbers[0];
  if (template.op === 'x11') return n * 11;
  if (template.op === 'x5') return n * 5;
  if (template.op === 'sq') return n * n;
  throw new Error('Unknown op ' + template.op);
}

// ─── Dates and puzzle numbers ───────────────────────────────────────────────

function dayIndexFromYMD(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

// Local calendar date of the player as 'YYYY-MM-DD'.
export function localDateString(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Puzzle #1 is PUZZLE_EPOCH. Returns 0 or less before launch.
export function puzzleNumberForDate(ymd) {
  return dayIndexFromYMD(ymd) - dayIndexFromYMD(PUZZLE_EPOCH) + 1;
}

export function dateForPuzzleNumber(n) {
  const ms = (dayIndexFromYMD(PUZZLE_EPOCH) + n - 1) * 86400000;
  return new Date(ms).toISOString().slice(0, 10);
}

// ─── The puzzle for a day ───────────────────────────────────────────────────

export function getPuzzle(puzzleNumber, boardId = 'main') {
  if (!BOARDS[boardId]) throw new Error('Unknown board ' + boardId);
  if (!Number.isInteger(puzzleNumber) || puzzleNumber < 1) throw new Error('Puzzle number must be 1 or more');
  const rotation = ROTATION[boardId];
  const slot = (puzzleNumber - 1) % rotation.length;
  const templateId = rotation[slot];
  const template = TEMPLATES[templateId];
  const timesUsedBefore = Math.floor((puzzleNumber - 1) / rotation.length);
  const pool = shuffledPool(templateId);
  const answer = pool[timesUsedBefore % pool.length];
  const target = opResult(template, answer);
  return {
    number: puzzleNumber,
    date: dateForPuzzleNumber(puzzleNumber),
    board: boardId,
    tries: BOARDS[boardId].tries,
    templateId,
    kind: template.kind,
    op: template.op || 'pair',
    // digits per box group, e.g. [2, 2] for □□ × □□, [3] for □□□ × 11
    boxes: answer.map((n) => digitsOf(n)),
    target,
    answer, // [a, b] or [n]
    sutra: template.sutra,
    sutraHi: template.sutraHi,
    hint: template.hint,
    hintHi: template.hintHi,
  };
}

export function getTodaysPuzzle(boardId = 'main', date = new Date()) {
  const n = puzzleNumberForDate(localDateString(date));
  return n >= 1 ? getPuzzle(n, boardId) : null;
}

// How the board reads, e.g. "□□ × □□ = 9312", "□□□ × 11 = 5093", "□□□² = 13225"
export function boardText(puzzle) {
  const box = (k) => '□'.repeat(k);
  if (puzzle.kind === 'pair') return `${box(puzzle.boxes[0])} × ${box(puzzle.boxes[1])} = ${puzzle.target}`;
  if (puzzle.op === 'x11') return `${box(puzzle.boxes[0])} × 11 = ${puzzle.target}`;
  if (puzzle.op === 'x5') return `${box(puzzle.boxes[0])} × 5 = ${puzzle.target}`;
  return `${box(puzzle.boxes[0])}² = ${puzzle.target}`;
}

// ─── Checking a try ─────────────────────────────────────────────────────────

// A try is an array of numbers in the same shape as the answer.
// Returns null if valid, or a short reason code if not.
export function validateGuess(puzzle, guess) {
  const template = TEMPLATES[puzzle.templateId];
  if (!Array.isArray(guess) || guess.length !== puzzle.answer.length) return 'shape';
  for (let i = 0; i < guess.length; i++) {
    const n = guess[i];
    if (!Number.isInteger(n)) return 'not_number';
    if (digitsOf(n) !== puzzle.boxes[i]) return 'digits';
    if (n < template.lo || n > template.hi) return 'range';
  }
  if (template.op === 'sq' && guess[0] % 10 !== 5) return 'must_end_in_5';
  return null;
}

// Wordle-style colours for one string against another, handling repeated
// digits properly: 'g' right digit right place, 'y' in the answer elsewhere,
// 'x' not in the answer (or all copies already used).
export function colourDigits(guessStr, answerStr) {
  const out = new Array(guessStr.length).fill('x');
  const left = {};
  for (let i = 0; i < answerStr.length; i++) {
    if (guessStr[i] === answerStr[i]) out[i] = 'g';
    else left[answerStr[i]] = (left[answerStr[i]] || 0) + 1;
  }
  for (let i = 0; i < guessStr.length; i++) {
    if (out[i] === 'g') continue;
    const ch = guessStr[i];
    if (left[ch] > 0) { out[i] = 'y'; left[ch] -= 1; }
  }
  return out;
}

const score = (colours) => colours.reduce((s, c) => s + (c === 'g' ? 2 : c === 'y' ? 1 : 0), 0);

// Returns { solved, colours: [...per digit], value } for a valid try.
// For pair puzzles the two numbers may be in either order: 97 × 96 solves
// 96 × 97, and colours are worked out against whichever order fits the try
// better (only matters when both numbers have the same length).
export function checkGuess(puzzle, guess) {
  const reason = validateGuess(puzzle, guess);
  if (reason) return { error: reason };
  const template = TEMPLATES[puzzle.templateId];
  const value = opResult(template, guess);
  const guessStr = guess.join('');
  const orders = [puzzle.answer];
  if (puzzle.kind === 'pair' && puzzle.boxes[0] === puzzle.boxes[1]) {
    orders.push([puzzle.answer[1], puzzle.answer[0]]);
  }
  let best = null;
  for (const order of orders) {
    const colours = colourDigits(guessStr, order.join(''));
    if (!best || score(colours) > score(best)) best = colours;
  }
  const solved = best.every((c) => c === 'g');
  return { solved, colours: best, value };
}

// ─── Share text ─────────────────────────────────────────────────────────────

const EMOJI = { g: '🟩', y: '🟨', x: '⬜' };
export const SHARE_URL = 'https://www.vedicmindai.in/games/daily-puzzle';

// results: array of colour arrays from checkGuess, in order played.
export function buildShareText(puzzle, results, language = 'en') {
  const solved = results.length > 0 && results[results.length - 1].every((c) => c === 'g');
  const tries = solved ? `${results.length}/${puzzle.tries}` : `X/${puzzle.tries}`;
  const grid = results.map((row) => row.map((c) => EMOJI[c]).join('')).join('\n');
  const board = puzzle.board === 'junior' ? (language === 'hi' ? ' जूनियर' : ' Junior') : '';
  const head = language === 'hi'
    ? `VedicMindAI डेली पज़ल${board} #${puzzle.number} 🧮 ${tries}`
    : `VedicMindAI Daily Puzzle${board} #${puzzle.number} 🧮 ${tries}`;
  const ask = language === 'hi' ? 'क्या आप मुझे हरा सकते हैं?' : 'Can you beat me?';
  return `${head}\n${grid}\n${ask} ${SHARE_URL}`;
}
