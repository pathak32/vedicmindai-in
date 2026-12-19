// Middle (Class 6-8) Aptitude questions for chapters added after the first build.
// Kept in their own file on purpose: aptitudeExtra.js draws every chapter from one
// seeded random stream, so adding questions there would reshuffle the questions
// students already see in later chapters.
//
// Every answer below is computed by the helper that builds the question, never typed
// by hand, and each question is checked (answer present, options unique, wrong options
// really wrong) before it is exported. Prompts, options and explanations are bilingual
// ({ en, hi }); the answer stays the English option text, as in the rest of the bank.

import { rngFrom, shuffle } from './raAptitudeExtra.js';

const CH_RATIO = 'ratio-proportion';
const rng = rngFrom(6203);

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const ratio = (a, b) => `${a} : ${b}`;
const simplest = (a, b) => { const g = gcd(a, b); return ratio(a / g, b / g); };
const same = (s) => ({ en: s, hi: s });
const money = (n) => same(`₹${n}`);

// value(a : b) as a number, for checking that "equal" and "not equal" options really are.
const val = (s) => { const [a, b] = s.split(':').map((x) => Number(x.trim())); return a / b; };

// Builds one question. `answer` and every entry of `wrong` are { en, hi } options.
function q(level, prompt, answer, wrong, exp) {
  const opts = [answer, ...wrong];
  const keys = opts.map((o) => o.en);
  if (new Set(keys).size !== keys.length) throw new Error(`${CH_RATIO}: duplicate options in "${prompt.en}"`);
  return { chapter: CH_RATIO, prompt, options: shuffle(rng, opts), answer: answer.en, exp, level };
}

// ── Ratio & Proportion ─────────────────────────────────────────────────────

// A. Simplify a ratio (divide both terms by their HCF).
function simplify(level, a, b, wrong) {
  const g = gcd(a, b);
  const ans = simplest(a, b);
  wrong.forEach((w) => { if (Math.abs(val(w) - a / b) < 1e-9) throw new Error(`${w} equals ${a}:${b}`); });
  return q(level,
    { en: `Write ${ratio(a, b)} in its simplest form.`, hi: `${ratio(a, b)} को सबसे सरल रूप में लिखिए।` },
    same(ans), wrong.map(same),
    { en: `The HCF of ${a} and ${b} is ${g}. ${a} ÷ ${g} = ${a / g} and ${b} ÷ ${g} = ${b / g}, so ${ratio(a, b)} = ${ans}.`,
      hi: `${a} और ${b} का HCF ${g} है। ${a} ÷ ${g} = ${a / g} और ${b} ÷ ${g} = ${b / g}, इसलिए ${ratio(a, b)} = ${ans}।` });
}

// B. Ratio of two quantities in different units (convert first).
function units(level, en, hi, small, big, explainEn, explainHi, wrong) {
  const ans = simplest(small, big);
  return q(level, { en, hi }, same(ans), wrong.map(same),
    { en: `${explainEn} So the ratio is ${ratio(small, big)} = ${ans}.`,
      hi: `${explainHi} इसलिए अनुपात ${ratio(small, big)} = ${ans} है।` });
}

// C. Share an amount in a given ratio.
function share(level, en, hi, total, parts, whoIdx, unitEn, unitHi, wrongNums) {
  const sum = parts.reduce((s, p) => s + p, 0);
  if (total % sum !== 0) throw new Error(`share: ${total} not divisible by ${sum}`);
  const one = total / sum;
  const ans = parts[whoIdx] * one;
  const fmt = unitEn === '₹' ? money : (n) => ({ en: `${n} ${unitEn}`, hi: `${n} ${unitHi}` });
  if (wrongNums.includes(ans)) throw new Error('share: answer in wrong list');
  return q(level, { en, hi }, fmt(ans), wrongNums.map(fmt),
    { en: `Total parts = ${parts.join(' + ')} = ${sum}. One part = ${total} ÷ ${sum} = ${one}. This share is ${parts[whoIdx]} parts = ${parts[whoIdx]} × ${one} = ${ans}.`,
      hi: `कुल भाग = ${parts.join(' + ')} = ${sum}। एक भाग = ${total} ÷ ${sum} = ${one}। यह हिस्सा ${parts[whoIdx]} भाग है = ${parts[whoIdx]} × ${one} = ${ans}।` });
}

// D. Find the missing term of a proportion a : b = c : d (one of them is unknown).
function missing(level, a, b, c, d, wrongNums) {
  const terms = [a, b, c, d];
  const k = terms.indexOf(null);
  // a × d = b × c (product of extremes = product of means)
  let ans;
  if (k === 0) ans = (b * c) / d;
  if (k === 1) ans = (a * d) / c;
  if (k === 2) ans = (a * d) / b;
  if (k === 3) ans = (b * c) / a;
  if (!Number.isInteger(ans)) throw new Error('missing: answer not a whole number');
  if (wrongNums.includes(ans)) throw new Error('missing: answer in wrong list');
  const show = terms.map((t) => (t === null ? '?' : t));
  const full = terms.map((t) => (t === null ? ans : t));
  const text = `${show[0]} : ${show[1]} = ${show[2]} : ${show[3]}`;
  return q(level,
    { en: `Find the missing number: ${text}`, hi: `लुप्त संख्या ज्ञात कीजिए: ${text}` },
    same(String(ans)), wrongNums.map((n) => same(String(n))),
    { en: `In a proportion, the product of the outer terms equals the product of the inner terms: ${full[0]} × ${full[3]} = ${full[1]} × ${full[2]} = ${full[0] * full[3]}. So the missing number is ${ans}.`,
      hi: `समानुपात में बाहरी पदों का गुणनफल भीतरी पदों के गुणनफल के बराबर होता है: ${full[0]} × ${full[3]} = ${full[1]} × ${full[2]} = ${full[0] * full[3]}। इसलिए लुप्त संख्या ${ans} है।` });
}

// E. Spot the equal ratio (or the one that is NOT equal).
function equalTo(level, base, ans, wrong) {
  if (Math.abs(val(ans) - val(base)) > 1e-9) throw new Error(`${ans} is not equal to ${base}`);
  wrong.forEach((w) => { if (Math.abs(val(w) - val(base)) < 1e-9) throw new Error(`${w} is equal to ${base}`); });
  const [p, r] = ans.split(':').map((t) => Number(t.trim()));
  const [x, y] = base.split(':').map((t) => Number(t.trim()));
  const g = gcd(p, r);
  const s = simplest(p, r);
  const baseNote = simplest(x, y) === base
    ? { en: '', hi: '' }
    : { en: ` ${base} also simplifies to ${s}.`, hi: ` ${base} भी सरल करने पर ${s} बनता है।` };
  return q(level,
    { en: `Which ratio is equal to ${base}?`, hi: `कौन सा अनुपात ${base} के बराबर है?` },
    same(ans), wrong.map(same),
    { en: `Divide both terms of ${ans} by their HCF, ${g}: ${p} ÷ ${g} = ${p / g} and ${r} ÷ ${g} = ${r / g}, giving ${s}.${baseNote.en} So ${ans} is equal to ${base}. The other ratios simplify to something different.`,
      hi: `${ans} के दोनों पदों को उनके HCF ${g} से भाग दें: ${p} ÷ ${g} = ${p / g} और ${r} ÷ ${g} = ${r / g}, यानी ${s}।${baseNote.hi} इसलिए ${ans}, ${base} के बराबर है। बाकी अनुपात सरल करने पर कुछ और बनते हैं।` });
}
function notEqualTo(level, base, ans, equals) {
  if (Math.abs(val(ans) - val(base)) < 1e-9) throw new Error(`${ans} is equal to ${base}`);
  equals.forEach((w) => { if (Math.abs(val(w) - val(base)) > 1e-9) throw new Error(`${w} is not equal to ${base}`); });
  return q(level,
    { en: `Which ratio is NOT equal to ${base}?`, hi: `कौन सा अनुपात ${base} के बराबर नहीं है?` },
    same(ans), equals.map(same),
    { en: `${equals.join(' and ')} both simplify to ${base}. ${ans} simplifies to ${simplest(...ans.split(':').map((t) => Number(t.trim())))}, which is different.`,
      hi: `${equals.join(' और ')} दोनों सरल करने पर ${base} बनते हैं। ${ans} सरल करने पर ${simplest(...ans.split(':').map((t) => Number(t.trim())))} बनता है, जो अलग है।` });
}

// F. Unitary method (direct proportion): find one, then scale.
function unitary(level, en, hi, have, haveCost, want, fmt, wrongNums, expEn, expHi) {
  const one = haveCost / have;
  const ans = one * want;
  if (!Number.isInteger(ans)) throw new Error('unitary: answer not a whole number');
  if (wrongNums.includes(ans)) throw new Error('unitary: answer in wrong list');
  return q(level, { en, hi }, fmt(ans), wrongNums.map(fmt), { en: expEn(one, ans), hi: expHi(one, ans) });
}

// G. Find one group from a ratio and the total.
function fromTotal(level, en, hi, total, a, b, whoIdx, fmt, wrongNums, nameEn, nameHi) {
  const sum = a + b;
  if (total % sum !== 0) throw new Error('fromTotal: not divisible');
  const one = total / sum;
  const ans = [a, b][whoIdx] * one;
  if (wrongNums.includes(ans)) throw new Error('fromTotal: answer in wrong list');
  return q(level, { en, hi }, fmt(ans), wrongNums.map(fmt),
    { en: `Total parts = ${a} + ${b} = ${sum}. One part = ${total} ÷ ${sum} = ${one}. ${nameEn} = ${[a, b][whoIdx]} × ${one} = ${ans}.`,
      hi: `कुल भाग = ${a} + ${b} = ${sum}। एक भाग = ${total} ÷ ${sum} = ${one}। ${nameHi} = ${[a, b][whoIdx]} × ${one} = ${ans}।` });
}

// H. Compare two ratios by turning each into a fraction with a common denominator.
const BOTH_EQUAL = { en: 'Both are equal', hi: 'दोनों बराबर हैं' };
function compare(level, r1, r2, askBigger) {
  const [a, b] = r1.split(':').map((t) => Number(t.trim()));
  const [c, d] = r2.split(':').map((t) => Number(t.trim()));
  const lcm = (b * d) / gcd(b, d);
  const n1 = (a * lcm) / b;
  const n2 = (c * lcm) / d;
  let ans;
  if (n1 === n2) ans = BOTH_EQUAL;
  else if (askBigger) ans = same(n1 > n2 ? r1 : r2);
  else ans = same(n1 < n2 ? r1 : r2);
  const wrong = [same(r1), same(r2), BOTH_EQUAL].filter((o) => o.en !== ans.en);
  const wordEn = askBigger ? 'greater' : 'smaller';
  const wordHi = askBigger ? 'बड़ा' : 'छोटा';
  const verdictEn = n1 === n2 ? 'so the two ratios are equal' : `so ${ans.en} is ${wordEn}`;
  const verdictHi = n1 === n2 ? 'इसलिए दोनों अनुपात बराबर हैं' : `इसलिए ${ans.en} ${wordHi} है`;
  return q(level,
    { en: `Which ratio is ${wordEn}: ${r1} or ${r2}?`, hi: `कौन सा अनुपात ${wordHi} है: ${r1} या ${r2}?` },
    ans, wrong,
    { en: `Write both as fractions with denominator ${lcm}: ${a}/${b} = ${n1}/${lcm} and ${c}/${d} = ${n2}/${lcm}, ${verdictEn}.`,
      hi: `दोनों को हर ${lcm} वाली भिन्न में लिखें: ${a}/${b} = ${n1}/${lcm} और ${c}/${d} = ${n2}/${lcm}, ${verdictHi}।` });
}

// I. Are four numbers in proportion? (a × d = b × c)
const YES = { en: 'Yes', hi: 'हाँ' };
const NO = { en: 'No', hi: 'नहीं' };
const CANT = { en: 'Cannot be decided', hi: 'तय नहीं किया जा सकता' };
function inProportion(level, a, b, c, d) {
  const outer = a * d;
  const inner = b * c;
  const ok = outer === inner;
  return q(level,
    { en: `Are ${a}, ${b}, ${c} and ${d} in proportion (in this order)?`, hi: `क्या ${a}, ${b}, ${c} और ${d} (इसी क्रम में) समानुपात में हैं?` },
    ok ? YES : NO, ok ? [NO, CANT] : [YES, CANT],
    { en: `Check outer × outer against inner × inner: ${a} × ${d} = ${outer} and ${b} × ${c} = ${inner}. ${ok ? 'They are equal, so yes.' : 'They are different, so no.'}`,
      hi: `बाहरी × बाहरी और भीतरी × भीतरी मिलाएं: ${a} × ${d} = ${outer} और ${b} × ${c} = ${inner}। ${ok ? 'दोनों बराबर हैं, इसलिए हाँ।' : 'दोनों अलग हैं, इसलिए नहीं।'}` });
}

// J. Map / plan scale.
function scale(level, en, hi, ans, fmt, wrongNums, expEn, expHi) {
  if (wrongNums.includes(ans)) throw new Error('scale: answer in wrong list');
  return q(level, { en, hi }, fmt(ans), wrongNums.map(fmt), { en: expEn, hi: expHi });
}

// K. Inverse proportion: more workers, fewer days (the total work stays the same).
function inverse(level, en, hi, n1, t1, n2, fmt, wrongNums, whatEn, whatHi, whoEn, whoHi) {
  const total = n1 * t1;
  const ans = total / n2;
  if (!Number.isInteger(ans)) throw new Error('inverse: answer not a whole number');
  if (wrongNums.includes(ans)) throw new Error('inverse: answer in wrong list');
  return q(level, { en, hi }, fmt(ans), wrongNums.map(fmt),
    { en: `More ${whoEn} finish sooner, so this is inverse proportion. The whole job is ${n1} × ${t1} = ${total} ${whatEn}. With ${n2} ${whoEn}, it takes ${total} ÷ ${n2} = ${fmt(ans).en}.`,
      hi: `ज़्यादा ${whoHi} काम जल्दी पूरा करते हैं, इसलिए यह व्युत्क्रम समानुपात है। पूरा काम = ${n1} × ${t1} = ${total} ${whatHi}। ${n2} ${whoHi} के साथ समय = ${total} ÷ ${n2} = ${fmt(ans).hi}।` });
}

const km = (n) => ({ en: `${n} km`, hi: `${n} किमी` });
const cm = (n) => ({ en: `${n} cm`, hi: `${n} सेमी` });
const metres = (n) => ({ en: `${n} m`, hi: `${n} मीटर` });
const days = (n) => ({ en: `${n} days`, hi: `${n} दिन` });
const hours = (n) => ({ en: `${n} hours`, hi: `${n} घंटे` });
const years = (n) => ({ en: `${n} years`, hi: `${n} वर्ष` });
const litres = (n) => ({ en: `${n} litres`, hi: `${n} लीटर` });
const count = (en, hi) => (n) => ({ en: `${n} ${en}`, hi: `${n} ${hi}` });

const RATIO_QUESTIONS = [
  // A. Simplify
  simplify('e', 12, 18, ['3 : 2', '1 : 2', '2 : 5']),
  simplify('e', 15, 25, ['5 : 3', '1 : 5', '3 : 4']),
  simplify('m', 36, 48, ['4 : 3', '6 : 7', '2 : 3']),
  simplify('m', 35, 56, ['8 : 5', '7 : 8', '5 : 7']),

  // B. Different units
  units('m', 'What is the ratio of 50 paise to ₹2?', '50 पैसे और ₹2 का अनुपात क्या है?', 50, 200,
    '₹2 = 200 paise, so compare 50 paise with 200 paise.', '₹2 = 200 पैसे, इसलिए 50 पैसे की तुलना 200 पैसे से करें।',
    ['25 : 1', '1 : 2', '4 : 1']),
  units('m', 'What is the ratio of 45 minutes to 1 hour?', '45 मिनट और 1 घंटे का अनुपात क्या है?', 45, 60,
    '1 hour = 60 minutes, so compare 45 minutes with 60 minutes.', '1 घंटा = 60 मिनट, इसलिए 45 मिनट की तुलना 60 मिनट से करें।',
    ['45 : 1', '4 : 3', '9 : 10']),
  units('m', 'What is the ratio of 400 m to 2 km?', '400 मीटर और 2 किमी का अनुपात क्या है?', 400, 2000,
    '2 km = 2000 m, so compare 400 m with 2000 m.', '2 किमी = 2000 मीटर, इसलिए 400 मीटर की तुलना 2000 मीटर से करें।',
    ['200 : 1', '2 : 1', '1 : 4']),
  units('h', 'What is the ratio of 750 g to 1.5 kg?', '750 ग्राम और 1.5 किग्रा का अनुपात क्या है?', 750, 1500,
    '1.5 kg = 1500 g, so compare 750 g with 1500 g.', '1.5 किग्रा = 1500 ग्राम, इसलिए 750 ग्राम की तुलना 1500 ग्राम से करें।',
    ['500 : 1', '2 : 1', '3 : 4']),

  // C. Share an amount
  share('e', 'Divide ₹120 between Aman and Riya in the ratio 2 : 3. How much does Aman get?',
    '₹120 को अमन और रिया में 2 : 3 के अनुपात में बाँटिए। अमन को कितना मिलेगा?', 120, [2, 3], 0, '₹', '₹', [72, 40, 60]),
  share('m', 'Divide ₹450 between Sita and Gita in the ratio 4 : 5. How much does Gita get?',
    '₹450 को सीता और गीता में 4 : 5 के अनुपात में बाँटिए। गीता को कितना मिलेगा?', 450, [4, 5], 1, '₹', '₹', [200, 225, 90]),
  share('e', '84 sweets are shared between two classes in the ratio 3 : 4. How many sweets does the first class get?',
    '84 मिठाइयाँ दो कक्षाओं में 3 : 4 के अनुपात में बाँटी जाती हैं। पहली कक्षा को कितनी मिठाइयाँ मिलेंगी?', 84, [3, 4], 0, 'sweets', 'मिठाइयाँ', [48, 42, 28]),
  share('h', '₹1200 is shared among A, B and C in the ratio 1 : 2 : 3. How much does C get?',
    '₹1200 को A, B और C में 1 : 2 : 3 के अनुपात में बाँटा जाता है। C को कितना मिलेगा?', 1200, [1, 2, 3], 2, '₹', '₹', [400, 200, 300]),

  // D. Missing term of a proportion
  missing('e', 3, 5, 12, null, [15, 25, 18]),
  missing('m', 4, 7, null, 28, [21, 12, 14]),
  missing('m', 6, null, 18, 27, [3, 12, 8]),
  missing('h', null, 12, 15, 36, [3, 6, 4]),

  // E. Equal / not equal ratios
  equalTo('e', '4 : 6', '6 : 9', ['6 : 8', '8 : 10']),
  equalTo('e', '5 : 8', '15 : 24', ['10 : 13', '8 : 5']),
  notEqualTo('m', '2 : 3', '6 : 8', ['4 : 6', '10 : 15']),
  equalTo('m', '3 : 7', '21 : 49', ['9 : 14', '7 : 3']),

  // F. Unitary method
  unitary('e', 'If 6 pens cost ₹90, how much do 10 pens cost?', 'अगर 6 पेन की कीमत ₹90 है, तो 10 पेन की कीमत कितनी होगी?',
    6, 90, 10, money, [100, 140, 160],
    (one, ans) => `One pen costs 90 ÷ 6 = ₹${one}. So 10 pens cost 10 × ${one} = ₹${ans}.`,
    (one, ans) => `एक पेन की कीमत 90 ÷ 6 = ₹${one} है। इसलिए 10 पेन की कीमत 10 × ${one} = ₹${ans} है।`),
  unitary('m', 'If 4 kg of rice costs ₹220, how much do 7 kg cost?', 'अगर 4 किग्रा चावल की कीमत ₹220 है, तो 7 किग्रा की कीमत कितनी होगी?',
    4, 220, 7, money, [330, 375, 440],
    (one, ans) => `1 kg costs 220 ÷ 4 = ₹${one}. So 7 kg cost 7 × ${one} = ₹${ans}.`,
    (one, ans) => `1 किग्रा की कीमत 220 ÷ 4 = ₹${one} है। इसलिए 7 किग्रा की कीमत 7 × ${one} = ₹${ans} है।`),
  unitary('m', 'A car goes 150 km on 10 litres of petrol. How far does it go on 16 litres?', 'एक कार 10 लीटर पेट्रोल में 150 किमी चलती है। 16 लीटर में वह कितनी दूर जाएगी?',
    10, 150, 16, km, [160, 225, 256],
    (one, ans) => `On 1 litre it goes 150 ÷ 10 = ${one} km. On 16 litres it goes 16 × ${one} = ${ans} km.`,
    (one, ans) => `1 लीटर में कार 150 ÷ 10 = ${one} किमी चलती है। 16 लीटर में 16 × ${one} = ${ans} किमी चलेगी।`),
  unitary('m', '12 notebooks cost ₹480. How many notebooks can you buy for ₹200?', '12 कॉपियों की कीमत ₹480 है। ₹200 में कितनी कॉपियाँ खरीदी जा सकती हैं?',
    480, 12, 200, count('notebooks', 'कॉपियाँ'), [4, 6, 8],
    (one, ans) => `One notebook costs 480 ÷ 12 = ₹40. So ₹200 buys 200 ÷ 40 = ${ans} notebooks.`,
    (one, ans) => `एक कॉपी की कीमत 480 ÷ 12 = ₹40 है। इसलिए ₹200 में 200 ÷ 40 = ${ans} कॉपियाँ आएँगी।`),

  // G. One group from the ratio and the total
  fromTotal('e', 'In a class of 35 students, the ratio of boys to girls is 3 : 4. How many girls are there?',
    '35 विद्यार्थियों की एक कक्षा में लड़कों और लड़कियों का अनुपात 3 : 4 है। कक्षा में कितनी लड़कियाँ हैं?',
    35, 3, 4, 1, count('girls', 'लड़कियाँ'), [15, 21, 28], 'Girls', 'लड़कियाँ'),
  fromTotal('m', 'A bag has 48 marbles. Red and blue marbles are in the ratio 5 : 3. How many blue marbles are there?',
    'एक थैले में 48 कंचे हैं। लाल और नीले कंचों का अनुपात 5 : 3 है। नीले कंचे कितने हैं?',
    48, 5, 3, 1, count('blue marbles', 'नीले कंचे'), [30, 16, 24], 'Blue marbles', 'नीले कंचे'),
  fromTotal('m', 'The ages of Ravi and his brother are in the ratio 3 : 5, and their ages add up to 40 years. How old is the brother?',
    'रवि और उसके भाई की उम्र का अनुपात 3 : 5 है, और दोनों की उम्र का जोड़ 40 वर्ष है। भाई की उम्र कितनी है?',
    40, 3, 5, 1, years, [15, 20, 24], "Brother's age", 'भाई की उम्र'),
  fromTotal('m', 'A 45-litre mixture has milk and water in the ratio 7 : 2. How much water is in it?',
    '45 लीटर के एक मिश्रण में दूध और पानी का अनुपात 7 : 2 है। इसमें कितना पानी है?',
    45, 7, 2, 1, litres, [9, 35, 15], 'Water', 'पानी'),

  // H. Compare ratios
  compare('m', '2 : 3', '3 : 5', true),
  compare('h', '5 : 6', '7 : 9', true),
  compare('m', '3 : 4', '9 : 12', true),
  compare('h', '4 : 5', '5 : 7', false),

  // I. Are the numbers in proportion?
  inProportion('m', 2, 3, 8, 12),
  inProportion('m', 3, 4, 9, 15),
  inProportion('e', 5, 7, 15, 21),

  // J. Map and plan scale
  scale('e', 'On a map, 1 cm stands for 5 km. Two towns are 7 cm apart on the map. How far apart are they really?',
    'एक नक्शे पर 1 सेमी = 5 किमी है। नक्शे पर दो शहरों के बीच 7 सेमी की दूरी है। असल में वे कितनी दूर हैं?',
    35, km, [12, 30, 40], '1 cm stands for 5 km, so 7 cm stands for 7 × 5 = 35 km.', '1 सेमी = 5 किमी, इसलिए 7 सेमी = 7 × 5 = 35 किमी।'),
  scale('e', 'On a school plan, 1 cm stands for 50 m. The playground is 6 cm long on the plan. How long is it really?',
    'स्कूल के एक नक्शे पर 1 सेमी = 50 मीटर है। नक्शे पर खेल का मैदान 6 सेमी लंबा है। असल में वह कितना लंबा है?',
    300, metres, [56, 250, 350], '1 cm stands for 50 m, so 6 cm stands for 6 × 50 = 300 m.', '1 सेमी = 50 मीटर, इसलिए 6 सेमी = 6 × 50 = 300 मीटर।'),
  scale('h', 'On a map, 1 cm stands for 20 km. Two cities are 150 km apart. How far apart are they on the map?',
    'एक नक्शे पर 1 सेमी = 20 किमी है। दो शहर 150 किमी दूर हैं। नक्शे पर वे कितनी दूरी पर होंगे?',
    7.5, cm, [3000, 7, 8.5], 'Each 20 km is 1 cm, so 150 km is 150 ÷ 20 = 7.5 cm.', 'हर 20 किमी के लिए 1 सेमी, इसलिए 150 किमी = 150 ÷ 20 = 7.5 सेमी।'),

  // K. Inverse proportion
  inverse('h', '6 workers can build a wall in 10 days. How many days will 12 workers take, working at the same speed?',
    '6 मज़दूर एक दीवार 10 दिन में बनाते हैं। उसी रफ़्तार से 12 मज़दूर कितने दिन लेंगे?',
    6, 10, 12, days, [20, 8, 6], 'worker-days', 'मज़दूर-दिन', 'workers', 'मज़दूर'),
  inverse('h', '4 taps fill a tank in 9 hours. How long will 6 taps of the same size take?',
    '4 नल एक टंकी को 9 घंटे में भरते हैं। उतने ही बड़े 6 नल कितने घंटे लेंगे?',
    4, 9, 6, hours, [13.5, 4, 7], 'tap-hours', 'नल-घंटे', 'taps', 'नल'),
];

const NAMES = { e: 'easy', m: 'medium', h: 'hard' };

// Hand-judged difficulty marks for aptDifficulty.js, in the same order as the questions.
export const RATIO_DIFFICULTY_MARKS = RATIO_QUESTIONS.map((x) => x.level).join('');

export const APTITUDE_MIDDLE_EXTRA_QUESTIONS = RATIO_QUESTIONS.map(({ level, ...rest }) => ({ ...rest, difficulty: NAMES[level] }));
