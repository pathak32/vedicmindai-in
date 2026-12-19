// Checks the Daily Vedic Puzzle for the next N days (default 365), both boards.
// Run: node scripts/check-daily-puzzles.mjs [days] [--print 30]
//
// For every day it re-checks, with its own brute-force code (not the engine's):
//   • the target really equals the answer's calculation
//   • the answer fits the boxes and the template's number range
//   • there is exactly ONE answer (swapping the two numbers counts as one)
//   • the answer solves its own puzzle, and a wrong try does not
//   • no answer repeats on the same board within 30 days
// It also tests the colouring on tricky repeated-digit cases.
// Exits with code 1 on any failure.

import {
  getPuzzle, checkGuess, colourDigits, buildShareText, boardText,
  templateFor, puzzleNumberForDate, dateForPuzzleNumber, PUZZLE_EPOCH,
} from '../src/lib/dailyPuzzle.js';

const args = process.argv.slice(2);
const days = Number(args.find((a) => /^\d+$/.test(a))) || 365;
const printIdx = args.indexOf('--print');
const printCount = printIdx >= 0 ? Number(args[printIdx + 1]) || 30 : 0;

let failures = 0;
const fail = (msg) => { failures++; console.error('FAIL ' + msg); };

// Independent: every answer in the template's space that gives this target.
function allAnswers(template, target) {
  const found = [];
  if (template.kind === 'pair') {
    for (let a = template.lo; a <= template.hi; a++) {
      for (let b = a; b <= template.hi; b++) {
        if (a * b === target) found.push([a, b]);
      }
    }
  } else {
    for (let n = template.lo; n <= template.hi; n++) {
      if (template.op === 'sq' && n % 10 !== 5) continue;
      const v = template.op === 'x11' ? n * 11 : template.op === 'x5' ? n * 5 : n * n;
      if (v === target) found.push([n]);
    }
  }
  return found;
}

// ── Colouring tests ──
const colourCases = [
  ['1234', '1234', 'gggg'],
  ['4321', '1234', 'yyyy'],
  ['1122', '1234', 'gxyx'],   // only one 1 and one 2 in the answer
  ['9999', '9312', 'gxxx'],
  ['3912', '9312', 'yygg'],
  ['1100', '1012', 'gyyx'],
];
for (const [g, a, want] of colourCases) {
  const got = colourDigits(g, a).join('');
  if (got !== want) fail(`colour ${g} vs ${a}: got ${got}, want ${want}`);
}

// ── Date mapping ──
if (puzzleNumberForDate(PUZZLE_EPOCH) !== 1) fail('epoch is not puzzle #1');
if (dateForPuzzleNumber(1) !== PUZZLE_EPOCH) fail('puzzle #1 date mismatch');
if (puzzleNumberForDate(dateForPuzzleNumber(400)) !== 400) fail('date round trip #400');

// ── Every day, both boards ──
const rows = [];
for (const board of ['main', 'junior']) {
  const lastSeen = new Map();
  for (let n = 1; n <= days; n++) {
    const p = getPuzzle(n, board);
    const t = templateFor(p.templateId);
    const label = `${board} #${n} (${p.templateId})`;

    // target matches the answer
    const calc = t.kind === 'pair' ? p.answer[0] * p.answer[1]
      : t.op === 'x11' ? p.answer[0] * 11 : t.op === 'x5' ? p.answer[0] * 5 : p.answer[0] ** 2;
    if (calc !== p.target) fail(`${label}: target ${p.target} ≠ ${calc}`);

    // fits the boxes and range
    p.answer.forEach((v, i) => {
      if (String(v).length !== p.boxes[i]) fail(`${label}: ${v} does not fit ${p.boxes[i]} boxes`);
      if (v < t.lo || v > t.hi) fail(`${label}: ${v} outside ${t.lo}-${t.hi}`);
    });

    // exactly one answer
    const answers = allAnswers(t, p.target);
    if (answers.length !== 1) fail(`${label}: ${answers.length} answers for ${p.target}: ${JSON.stringify(answers)}`);

    // the answer solves it, both orders for pairs
    if (!checkGuess(p, p.answer).solved) fail(`${label}: answer does not solve`);
    if (p.kind === 'pair' && !checkGuess(p, [p.answer[1], p.answer[0]]).solved) fail(`${label}: swapped answer does not solve`);

    // a wrong but valid try does not solve
    const wrong = p.answer.slice();
    wrong[0] = wrong[0] === t.lo ? wrong[0] + (t.op === 'sq' ? 10 : 1) : wrong[0] - (t.op === 'sq' ? 10 : 1);
    if (String(wrong[0]).length === p.boxes[0]) {
      const r = checkGuess(p, wrong);
      if (!r.error && r.solved) fail(`${label}: wrong try ${wrong} solved it`);
    }

    // no repeat within 30 days on this board
    const key = p.answer.join('x') + ':' + p.templateId;
    if (lastSeen.has(key) && n - lastSeen.get(key) < 30) fail(`${label}: repeats #${lastSeen.get(key)}`);
    lastSeen.set(key, n);

    if (n <= printCount) rows.push({ n, board, p });
  }
}

// share text sanity
const sample = getPuzzle(1, 'main');
const share = buildShareText(sample, [['g', 'y', 'x', 'x'], ['g', 'g', 'g', 'g']]);
if (!share.includes('#1') || !share.includes('2/6') || share.includes(String(sample.answer[0]) + ' ×')) {
  fail('share text looks wrong:\n' + share);
}

if (printCount) {
  for (let n = 1; n <= printCount; n++) {
    const m = rows.find((r) => r.n === n && r.board === 'main').p;
    const j = rows.find((r) => r.n === n && r.board === 'junior').p;
    console.log([n, m.date, boardText(m), m.answer.join(' × '), m.sutra, boardText(j), j.answer.join(' × '), j.sutra].join(' | '));
  }
}

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log(`OK: ${days} days × 2 boards checked, each has exactly one answer, no repeats within 30 days.`);
