// Pure helpers behind the free Vedic Maths tool pages (no React), so they can be checked with node.

// Ekadhikena Purvena: for a number ending in 5, multiply the part before the 5
// by one more than itself, then write 25 after it.
export function squareEndingIn5(n) {
  const t = Math.floor(n / 10);
  const left = t * (t + 1);
  return {
    left,
    answer: n * n,
    steps: [
      `Take the part before the 5: ${t}.`,
      `Multiply it by one more than itself: ${t} × ${t + 1} = ${left}.`,
      `Write 25 after it: ${left} | 25.`,
    ],
  };
}


// Write the last digit, then the sum of each neighbouring pair (right to left),
// then the first digit, carrying any extra 1 to the left.
export function multiplyBy11(n) {
  const digits = String(n).split('').map(Number);
  if (digits.length === 1) {
    return { answer: n * 11, steps: [`A single digit just repeats: ${n} × 11 = ${n * 11}.`] };
  }
  const steps = [];
  const out = [];
  let carry = 0;
  const last = digits[digits.length - 1];
  out.unshift(last);
  steps.push(`Write the last digit: ${last}.`);
  for (let i = digits.length - 2; i >= 0; i -= 1) {
    const s = digits[i] + digits[i + 1] + carry;
    const write = s % 10;
    const carryNote = carry ? ` + carry ${carry}` : '';
    carry = Math.floor(s / 10);
    out.unshift(write);
    steps.push(`Add neighbours ${digits[i]} + ${digits[i + 1]}${carryNote} = ${s}: write ${write}${carry ? ', carry 1' : ''}.`);
  }
  const first = digits[0] + carry;
  out.unshift(first);
  steps.push(carry ? `Write the first digit plus the carry: ${digits[0]} + 1 = ${first}.` : `Write the first digit: ${digits[0]}.`);
  return { answer: Number(out.join('')), steps };
}


export function nearestBase(n) {
  let best = 10;
  for (let b = 10; b <= 100000; b *= 10) {
    if (Math.abs(n - b) < Math.abs(n - best)) best = b;
  }
  return best;
}

export const signed = (d) => (d >= 0 ? `+${d}` : `${d}`);

// Nikhilam: for two numbers near the same base (10, 100, 1000…),
// left part = one number plus the other's distance from the base,
// right part = the two distances multiplied, written with as many digits as the base has zeros.
export function nikhilam(a, b) {
  const base = nearestBase(a);
  if (nearestBase(b) !== base) return null;
  const zeros = String(base).length - 1;
  const da = a - base;
  const db = b - base;
  const left = a + db;
  const right = da * db;
  const steps = [
    `Both numbers are close to ${base}, so ${base} is the base.`,
    `Distance from the base: ${a} is ${signed(da)}, ${b} is ${signed(db)}.`,
    `Left part: ${a} ${db >= 0 ? '+' : '−'} ${Math.abs(db)} = ${left} (the same as ${b} ${da >= 0 ? '+' : '−'} ${Math.abs(da)}).`,
    `Right part: (${signed(da)}) × (${signed(db)}) = ${right}.`,
  ];
  let L = left;
  let R = right;
  if (R < 0) {
    const borrow = Math.ceil(-R / base);
    L -= borrow;
    R += borrow * base;
    steps.push(`The right part is negative, so borrow ${borrow} from the left: left becomes ${L}, right becomes ${R}.`);
  } else if (R >= base) {
    const carry = Math.floor(R / base);
    L += carry;
    R -= carry * base;
    steps.push(`The right part has more than ${zeros} digit${zeros > 1 ? 's' : ''}, so carry ${carry} to the left: left becomes ${L}, right becomes ${R}.`);
  }
  const rightText = String(R).padStart(zeros, '0');
  steps.push(`Write the right part with ${zeros} digit${zeros > 1 ? 's' : ''}: ${L} | ${rightText}.`);
  return { base, left: L, rightText, answer: a * b, steps };
}


// Digit sum (navasesh): keep adding digits until one digit is left; 9 counts as 0.
export function digitSum(n) {
  const r = Math.abs(n) % 9;
  return r;
}

export function sumText(n) {
  const digits = String(Math.abs(n)).split('');
  const total = digits.reduce((s, d) => s + Number(d), 0);
  return `${digits.join(' + ')} = ${total} → ${digitSum(n)}`;
}

export function checkAnswer(a, b, op, given) {
  const da = digitSum(a);
  const db = digitSum(b);
  const combined = op === '×' ? (da * db) % 9 : (da + db) % 9;
  const dg = digitSum(given);
  const correct = op === '×' ? a * b : a + b;
  const steps = [
    `Digit sum of ${a}: ${sumText(a)}.`,
    `Digit sum of ${b}: ${sumText(b)}.`,
    `${op === '×' ? 'Multiply' : 'Add'} them: ${da} ${op} ${db} = ${op === '×' ? da * db : da + db} → ${combined}.`,
    `Digit sum of your answer ${given}: ${sumText(given)}.`,
  ];
  return { passes: combined === dg, correct, isCorrect: correct === given, steps };
}

