// Helpers for building Level 3 Reasoning & Aptitude questions.
// Every question is bilingual: prompt, options and explanation carry { en, hi }.
// Answers keep the English key, same as Levels 1 and 2.

let counter = 0;

const toOpt = (o) => (Array.isArray(o) ? { en: o[0], hi: o[1] } : o);
const keyOf = (o) => (typeof o === 'string' ? o : o.en);

// ch: chapter id, d: easy | medium | hard
// p: [en, hi] prompt; a: correct option; w: wrong options; e: [en, hi] explanation.
// An option is a plain string (numbers) or [en, hi].
export function mkQ(ch, d, p, a, w, e) {
  const correct = toOpt(a);
  const wrong = w.map(toOpt);
  const options = [...wrong];
  options.splice(counter % (wrong.length + 1), 0, correct);
  counter += 1;
  return {
    chapter: ch,
    difficulty: d,
    prompt: { en: p[0], hi: p[1] },
    options,
    answer: keyOf(correct),
    exp: { en: e[0], hi: e[1] },
  };
}

// Common unit formatters returning [en, hi]. Numbers are rounded to 2 decimals so
// computed answers never show floating-point noise.
const r2 = (n) => Math.round(n * 100) / 100;
export const kmh = (v) => { const n = r2(v); return [`${n} km/h`, `${n} किमी/घंटा`]; };
export const mps = (v) => { const n = r2(v); return [`${n} m/s`, `${n} मी/से`]; };
export const km = (v) => { const n = r2(v); return [`${n} km`, `${n} किमी`]; };
export const hrs = (v) => { const n = r2(v); return [`${n} h`, `${n} घंटे`]; };
export const secs = (v) => { const n = r2(v); return [`${n} s`, `${n} सेकंड`]; };
export const days = (v) => { const n = r2(v); return [`${n} days`, `${n} दिन`]; };
export const rs = (v) => { const n = r2(v); return [`₹${n}`, `₹${n}`]; };
export const lit = (v) => { const n = r2(v); return [`${n} L`, `${n} लीटर`]; };
export const pct = (n) => `${n}%`;

export const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a, b) => (a / gcd(a, b)) * b;

// Quality check used by the validation script: 4 distinct options, answer present.
export function validateQuestions(list) {
  const problems = [];
  list.forEach((q, i) => {
    const keys = q.options.map(keyOf);
    if (new Set(keys).size !== keys.length) problems.push(`#${i} ${q.chapter}: duplicate options`);
    if (!keys.includes(q.answer)) problems.push(`#${i} ${q.chapter}: answer not in options`);
    if (!q.prompt.en || !q.prompt.hi || !q.exp.en || !q.exp.hi) problems.push(`#${i} ${q.chapter}: missing text`);
  });
  return problems;
}
