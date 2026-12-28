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

// ── Symmetry & Reflections ─────────────────────────────────────────────────
// Own random stream, so the Ratio & Proportion questions above stay exactly as they were.

const CH_SYM = 'symmetry-reflections';
const symRng = rngFrom(6202);

function sq(level, prompt, answer, wrong, exp) {
  const opts = [answer, ...wrong];
  const keys = opts.map((o) => o.en);
  if (new Set(keys).size !== keys.length) throw new Error(`${CH_SYM}: duplicate options in "${prompt.en}"`);
  return { chapter: CH_SYM, prompt, options: shuffle(symRng, opts), answer: answer.en, exp, level };
}

// Lines of symmetry of common shapes. 'many' = infinitely many (a circle).
const SHAPES = {
  square: { en: 'square', hi: 'वर्ग', lines: 4 },
  rectangle: { en: 'rectangle (not a square)', hi: 'आयत (जो वर्ग न हो)', lines: 2 },
  equilateral: { en: 'equilateral triangle', hi: 'समबाहु त्रिभुज', lines: 3 },
  isosceles: { en: 'isosceles triangle (not equilateral)', hi: 'समद्विबाहु त्रिभुज (जो समबाहु न हो)', lines: 1 },
  scalene: { en: 'scalene triangle', hi: 'विषमबाहु त्रिभुज', lines: 0 },
  rhombus: { en: 'rhombus (not a square)', hi: 'समचतुर्भुज (जो वर्ग न हो)', lines: 2 },
  parallelogram: { en: 'parallelogram (not a rectangle or rhombus)', hi: 'समांतर चतुर्भुज (जो आयत या समचतुर्भुज न हो)', lines: 0 },
  kite: { en: 'kite', hi: 'पतंग आकृति (kite)', lines: 1 },
  semicircle: { en: 'semicircle', hi: 'अर्धवृत्त', lines: 1 },
  pentagon: { en: 'regular pentagon', hi: 'सम पंचभुज', lines: 5 },
  hexagon: { en: 'regular hexagon', hi: 'सम षट्भुज', lines: 6 },
  octagon: { en: 'regular octagon', hi: 'सम अष्टभुज', lines: 8 },
  circle: { en: 'circle', hi: 'वृत्त', lines: 'many' },
};
const linesOpt = (n) => (n === 'many'
  ? { en: 'Infinitely many', hi: 'अनगिनत' }
  : same(String(n)));
const WHY_LINES = {
  square: { en: 'A square can be folded along both diagonals and along the two lines joining the midpoints of opposite sides: 4 lines.', hi: 'वर्ग को दोनों विकर्णों पर और आमने-सामने की भुजाओं के मध्य-बिंदुओं को जोड़ने वाली दोनों रेखाओं पर मोड़ा जा सकता है: 4 रेखाएँ।' },
  rectangle: { en: 'A rectangle folds evenly only along the two lines through the midpoints of opposite sides. Folding along a diagonal does not make the halves match: 2 lines.', hi: 'आयत सिर्फ़ आमने-सामने की भुजाओं के मध्य-बिंदुओं से जाने वाली दो रेखाओं पर बराबर मुड़ता है। विकर्ण पर मोड़ने से दोनों हिस्से नहीं मिलते: 2 रेखाएँ।' },
  equilateral: { en: 'Each line from a corner to the middle of the opposite side splits an equilateral triangle into two matching halves: 3 lines.', hi: 'हर कोने से सामने वाली भुजा के मध्य-बिंदु तक की रेखा समबाहु त्रिभुज को दो एक जैसे हिस्सों में बाँटती है: 3 रेखाएँ।' },
  isosceles: { en: 'Only the line from the top corner to the middle of the base (between the two equal sides) gives matching halves: 1 line.', hi: 'सिर्फ़ ऊपर वाले कोने (दो बराबर भुजाओं के बीच) से आधार के मध्य-बिंदु तक की रेखा दो एक जैसे हिस्से बनाती है: 1 रेखा।' },
  scalene: { en: 'All three sides are different, so no fold makes the two halves match: 0 lines.', hi: 'तीनों भुजाएँ अलग-अलग हैं, इसलिए कोई भी मोड़ दोनों हिस्सों को एक जैसा नहीं बनाता: 0 रेखाएँ।' },
  rhombus: { en: 'A rhombus folds evenly along its two diagonals, but not along the lines through the middles of its sides: 2 lines.', hi: 'समचतुर्भुज अपने दोनों विकर्णों पर बराबर मुड़ता है, लेकिन भुजाओं के मध्य से जाने वाली रेखाओं पर नहीं: 2 रेखाएँ।' },
  parallelogram: { en: 'A slanted parallelogram has no fold that makes its halves match. It looks the same after half a turn, but that is turning, not folding: 0 lines.', hi: 'तिरछे समांतर चतुर्भुज में कोई ऐसा मोड़ नहीं जिससे दोनों हिस्से मिल जाएँ। आधा घुमाने पर वह वैसा ही दिखता है, पर वह घुमाना है, मोड़ना नहीं: 0 रेखाएँ।' },
  kite: { en: 'A kite folds evenly only along the diagonal that joins the corners between its equal sides: 1 line.', hi: 'पतंग आकृति सिर्फ़ उस विकर्ण पर बराबर मुड़ती है जो बराबर भुजाओं के बीच वाले कोनों को जोड़ता है: 1 रेखा।' },
  semicircle: { en: 'Only the line from the middle of the straight edge to the top of the curve splits a semicircle evenly: 1 line.', hi: 'सिर्फ़ सीधी किनारी के मध्य से वक्र के सबसे ऊपरी बिंदु तक की रेखा अर्धवृत्त को बराबर बाँटती है: 1 रेखा।' },
  pentagon: { en: 'A regular polygon has as many lines of symmetry as it has sides. A regular pentagon has 5 sides: 5 lines.', hi: 'सम बहुभुज में जितनी भुजाएँ, उतनी ही सममिति रेखाएँ होती हैं। सम पंचभुज की 5 भुजाएँ हैं: 5 रेखाएँ।' },
  hexagon: { en: 'A regular polygon has as many lines of symmetry as it has sides. A regular hexagon has 6 sides: 6 lines.', hi: 'सम बहुभुज में जितनी भुजाएँ, उतनी ही सममिति रेखाएँ होती हैं। सम षट्भुज की 6 भुजाएँ हैं: 6 रेखाएँ।' },
  octagon: { en: 'A regular polygon has as many lines of symmetry as it has sides. A regular octagon has 8 sides: 8 lines.', hi: 'सम बहुभुज में जितनी भुजाएँ, उतनी ही सममिति रेखाएँ होती हैं। सम अष्टभुज की 8 भुजाएँ हैं: 8 रेखाएँ।' },
  circle: { en: 'Every line through the centre of a circle splits it into two matching halves, so there is no end to them.', hi: 'वृत्त के केंद्र से जाने वाली हर रेखा उसे दो एक जैसे हिस्सों में बाँटती है, इसलिए ऐसी रेखाओं की कोई गिनती नहीं।' },
};

// A. How many lines of symmetry does this shape have?
function shapeLines(level, key, wrong) {
  const s = SHAPES[key];
  wrong.forEach((w) => { if (w === s.lines) throw new Error(`shapeLines: ${w} is the answer for ${key}`); });
  return sq(level,
    { en: `How many lines of symmetry does ${/^[aeiou]/.test(s.en) ? 'an' : 'a'} ${s.en} have?`, hi: `एक ${s.hi} में कितनी सममिति रेखाएँ होती हैं?` },
    linesOpt(s.lines), wrong.map(linesOpt), WHY_LINES[key]);
}

// B. Which shape has exactly n lines of symmetry?
function shapeWith(level, n, key, wrongKeys) {
  if (SHAPES[key].lines !== n) throw new Error(`shapeWith: ${key} does not have ${n} lines`);
  wrongKeys.forEach((k) => { if (SHAPES[k].lines === n) throw new Error(`shapeWith: ${k} also has ${n} lines`); });
  const opt = (k) => ({ en: SHAPES[k].en[0].toUpperCase() + SHAPES[k].en.slice(1), hi: SHAPES[k].hi });
  const list = (lang) => [key, ...wrongKeys].map((k) => `${lang === 'en' ? SHAPES[k].en : SHAPES[k].hi} ${SHAPES[k].lines === 'many' ? (lang === 'en' ? 'infinitely many' : 'अनगिनत') : SHAPES[k].lines}`).join(', ');
  return sq(level,
    { en: `Which shape has exactly ${n} line${n === 1 ? '' : 's'} of symmetry?`, hi: `किस आकृति में ठीक ${n} सममिति रेखा${n === 1 ? '' : 'एँ'} होती ${n === 1 ? 'है' : 'हैं'}?` },
    opt(key), wrongKeys.map(opt),
    { en: `Count the lines for each shape: ${list('en')}. Only the ${SHAPES[key].en} has ${n}.`,
      hi: `हर आकृति की रेखाएँ गिनें: ${list('hi')}। सिर्फ़ ${SHAPES[key].hi} में ${n} ${n === 1 ? 'है' : 'हैं'}।` });
}

// Capital letters in a plain block font. K and X are left out because fonts draw them differently.
const VERT = new Set('AHIMOTUVWY'.split('')); // a vertical (left-right) line of symmetry
const HORIZ = new Set('BCDEHIO'.split('')); // a horizontal (top-bottom) line of symmetry
const NONE = new Set('FGJLNPQRSZ'.split('')); // no line of symmetry
const letterKind = (c) => {
  const v = VERT.has(c); const h = HORIZ.has(c);
  if (!v && !h && !NONE.has(c)) throw new Error(`letter ${c} is not classified`);
  return { v, h };
};
const LETTER_TEST = {
  vertical: { test: (c) => letterKind(c).v, en: 'a vertical line of symmetry (its left half matches its right half)', hi: 'खड़ी सममिति रेखा (बायाँ आधा दाएँ आधे जैसा)' },
  horizontal: { test: (c) => letterKind(c).h, en: 'a horizontal line of symmetry (its top half matches its bottom half)', hi: 'पड़ी सममिति रेखा (ऊपर का आधा नीचे के आधे जैसा)' },
  both: { test: (c) => letterKind(c).v && letterKind(c).h, en: 'both a vertical and a horizontal line of symmetry', hi: 'खड़ी और पड़ी, दोनों सममिति रेखाएँ' },
  none: { test: (c) => !letterKind(c).v && !letterKind(c).h, en: 'no line of symmetry at all', hi: 'एक भी सममिति रेखा नहीं' },
};
const describeLetter = (c, lang) => {
  const { v, h } = letterKind(c);
  if (lang === 'en') return `${c}: ${v && h ? 'both' : v ? 'vertical only' : h ? 'horizontal only' : 'none'}`;
  return `${c}: ${v && h ? 'दोनों' : v ? 'सिर्फ़ खड़ी' : h ? 'सिर्फ़ पड़ी' : 'कोई नहीं'}`;
};

// C. Which capital letter has this kind of symmetry?
function letterWith(level, kind, answer, wrong) {
  const t = LETTER_TEST[kind];
  if (!t.test(answer)) throw new Error(`letterWith: ${answer} fails ${kind}`);
  wrong.forEach((w) => { if (t.test(w)) throw new Error(`letterWith: ${w} also passes ${kind}`); });
  const all = [answer, ...wrong];
  return sq(level,
    { en: `Which capital letter has ${t.en}?`, hi: `किस अंग्रेज़ी बड़े अक्षर (capital letter) में ${t.hi} ${kind === 'both' ? 'हैं' : 'है'}?` },
    same(answer), wrong.map(same),
    { en: `Imagine folding each letter. ${all.map((c) => describeLetter(c, 'en')).join('; ')}. So the answer is ${answer}.`,
      hi: `हर अक्षर को मोड़कर सोचें। ${all.map((c) => describeLetter(c, 'hi')).join('; ')}। इसलिए उत्तर ${answer} है।` });
}

// D. How many lines of symmetry does a capital letter have?
function letterLines(level, c, wrong) {
  const { v, h } = letterKind(c);
  const n = (v ? 1 : 0) + (h ? 1 : 0);
  wrong.forEach((w) => { if (w === n) throw new Error(`letterLines: ${w} is the answer for ${c}`); });
  const partsEn = [v && 'one vertical', h && 'one horizontal'].filter(Boolean).join(' and ');
  const partsHi = [v && 'एक खड़ी', h && 'एक पड़ी'].filter(Boolean).join(' और ');
  const turns = 'NSZ'.includes(c);
  const exp = n === 0
    ? { en: `No fold makes the two halves of ${c} match, so it has 0 lines of symmetry.${turns ? ' It does look the same after half a turn, but that is turning, not folding.' : ''}`,
        hi: `किसी भी मोड़ से ${c} के दोनों हिस्से नहीं मिलते, इसलिए इसमें 0 सममिति रेखाएँ हैं।${turns ? ' आधा घुमाने पर यह वैसा ही दिखता है, पर वह घुमाना है, मोड़ना नहीं।' : ''}` }
    : { en: `${c} has ${partsEn} line, so ${n} in all.`, hi: `${c} में ${partsHi} रेखा है, यानी कुल ${n}।` };
  return sq(level,
    { en: `How many lines of symmetry does the capital letter ${c} have?`, hi: `अंग्रेज़ी बड़े अक्षर ${c} में कितनी सममिति रेखाएँ हैं?` },
    same(String(n)), wrong.map((w) => same(String(w))), exp);
}

// E. How many letters of a word have a vertical line of symmetry?
function countVertical(level, word, wrong) {
  const yes = word.split('').filter((c) => letterKind(c).v);
  const n = yes.length;
  wrong.forEach((w) => { if (w === n) throw new Error(`countVertical: ${w} is the answer for ${word}`); });
  return sq(level,
    { en: `How many letters of the word ${word} have a vertical line of symmetry?`, hi: `शब्द ${word} के कितने अक्षरों में खड़ी सममिति रेखा है?` },
    same(String(n)), wrong.map((w) => same(String(w))),
    { en: `Check each letter: ${yes.join(', ')} ${n === 1 ? 'has' : 'have'} one; the rest do not. That makes ${n}.`,
      hi: `हर अक्षर जाँचें: ${yes.join(', ')} में यह रेखा है, बाकी में नहीं। कुल ${n}।` });
}

// F. Which word looks exactly the same in a mirror (or in water)?
const mirrorSame = (w) => w === w.split('').reverse().join('') && w.split('').every((c) => letterKind(c).v);
const waterSame = (w) => w.split('').every((c) => letterKind(c).h);
function wordSame(level, where, answer, wrong) {
  const test = where === 'mirror' ? mirrorSame : waterSame;
  if (!test(answer)) throw new Error(`wordSame: ${answer} fails ${where}`);
  wrong.forEach((w) => { if (test(w)) throw new Error(`wordSame: ${w} also passes ${where}`); });
  if (where === 'mirror') {
    return sq(level,
      { en: 'Which word looks exactly the same when you see it in a mirror placed beside it?', hi: 'बगल में रखे दर्पण में देखने पर कौन सा शब्द बिल्कुल वैसा ही दिखता है?' },
      same(answer), wrong.map(same),
      { en: `A side mirror flips left and right, so the word must read the same backwards and every letter must have a vertical line of symmetry. ${answer} passes both checks; each other word fails at least one.`,
        hi: `बगल का दर्पण बाएँ-दाएँ उलट देता है, इसलिए शब्द उल्टा पढ़ने पर भी वही हो और उसके हर अक्षर में खड़ी सममिति रेखा हो। ${answer} दोनों शर्तें पूरी करता है; बाकी हर शब्द कम से कम एक में चूकता है।` });
  }
  return sq(level,
    { en: 'Which word looks exactly the same in its water image (its reflection in still water below it)?', hi: 'किस शब्द का जल प्रतिबिंब (नीचे शांत पानी में उसकी परछाईं) बिल्कुल वैसा ही दिखता है?' },
    same(answer), wrong.map(same),
    { en: `Water flips top and bottom but keeps the order of the letters, so every letter needs a horizontal line of symmetry. All the letters of ${answer} have one; each other word has a letter that does not.`,
      hi: `पानी ऊपर-नीचे उलट देता है पर अक्षरों का क्रम वही रहता है, इसलिए हर अक्षर में पड़ी सममिति रेखा चाहिए। ${answer} के सभी अक्षरों में यह है; बाकी हर शब्द में कोई अक्षर ऐसा है जिसमें नहीं।` });
}

// G. In what order do the letters of a word appear in a mirror or in water?
function letterOrder(level, where, word, wrong) {
  const ans = where === 'mirror' ? word.split('').reverse().join('') : word;
  wrong.forEach((w) => { if (w === ans) throw new Error(`letterOrder: ${w} is the answer`); });
  if (where === 'mirror') {
    return sq(level,
      { en: `The word ${word} is held up to a mirror placed on its right. Reading the image from left to right, in what order do the letters appear? (Each letter is also flipped.)`,
        hi: `शब्द ${word} को दाईं ओर रखे दर्पण के सामने रखा है। प्रतिबिंब को बाएँ से दाएँ पढ़ें, तो अक्षर किस क्रम में दिखेंगे? (हर अक्षर भी उलटा दिखेगा।)` },
      same(ans), wrong.map(same),
      { en: `A side mirror swaps left and right, so the last letter ${word.at(-1)} comes first and the order reverses: ${ans.split('').join(' ')}.`,
        hi: `बगल का दर्पण बाएँ-दाएँ बदल देता है, इसलिए आख़िरी अक्षर ${word.at(-1)} सबसे पहले आता है और क्रम उलट जाता है: ${ans.split('').join(' ')}।` });
  }
  return sq(level,
    { en: `The word ${word} is written on a board above a still pond. Reading its water image from left to right, in what order do the letters appear? (Each letter is upside down.)`,
      hi: `शब्द ${word} एक शांत तालाब के ऊपर लगे बोर्ड पर लिखा है। उसके जल प्रतिबिंब को बाएँ से दाएँ पढ़ें, तो अक्षर किस क्रम में दिखेंगे? (हर अक्षर उल्टा, ऊपर-नीचे दिखेगा।)` },
    same(ans), wrong.map(same),
    { en: `Water flips only top and bottom. Left and right stay as they are, so the order stays ${ans.split('').join(' ')}.`,
      hi: `पानी सिर्फ़ ऊपर-नीचे उलटता है। बायाँ-दायाँ वैसा ही रहता है, इसलिए क्रम ${ans.split('').join(' ')} ही रहता है।` });
}

// H. Mirror image of a clock. The mirror time is 12:00 minus the time (11:60 minus it when there are minutes).
const pad = (m) => String(m).padStart(2, '0');
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return (h % 12) * 60 + m; };
const fromMin = (x) => { const h = Math.floor(x / 60); return `${h === 0 ? 12 : h}:${pad(x % 60)}`; };
const mirrorTime = (t) => fromMin((720 - toMin(t)) % 720);
function clock(level, time, wrong, reverse = false) {
  const ans = mirrorTime(time);
  if (mirrorTime(ans) !== time) throw new Error(`clock: ${time} does not mirror back`);
  wrong.forEach((w) => { if (w === ans) throw new Error(`clock: ${w} is the answer for ${time}`); });
  const [h, m] = time.split(':').map(Number);
  const hh = h % 12;
  let how;
  if (m === 0) {
    how = { en: `For an exact hour, take it away from 12:00: 12:00 − ${time} = ${ans}.`, hi: `पूरे घंटे के लिए 12:00 में से घटाएँ: 12:00 − ${time} = ${ans}।` };
  } else if (hh === 0) {
    how = { en: `Take it away from 11:60 (the same as 12:00). The hour 12 counts as 0, so 11:60 − 0:${pad(m)} = ${ans}.`, hi: `11:60 (यानी 12:00) में से घटाएँ। 12 बजे को 0 गिनें, इसलिए 11:60 − 0:${pad(m)} = ${ans}।` };
  } else {
    how = { en: `Take it away from 11:60 (the same as 12:00): hours 11 − ${hh} = ${11 - hh}, minutes 60 − ${m} = ${60 - m}, so ${ans}.`, hi: `11:60 (यानी 12:00) में से घटाएँ: घंटे 11 − ${hh} = ${11 - hh}, मिनट 60 − ${m} = ${60 - m}, इसलिए ${ans}।` };
  }
  const prompt = reverse
    ? { en: `In a mirror, a wall clock appears to show ${time}. What is the real time?`, hi: `दर्पण में एक दीवार घड़ी ${time} दिखा रही है। असली समय क्या है?` }
    : { en: `A wall clock shows ${time}. What time does its mirror image appear to show?`, hi: `एक दीवार घड़ी ${time} दिखा रही है। उसके दर्पण प्रतिबिंब में कौन सा समय दिखेगा?` };
  const extra = reverse
    ? { en: ' The rule works both ways, because reflecting the image again gives back the real clock.', hi: ' यह नियम दोनों तरफ़ चलता है, क्योंकि प्रतिबिंब को फिर से उलटने पर असली घड़ी मिल जाती है।' }
    : { en: '', hi: '' };
  return sq(level, prompt, same(ans), wrong.map(same), { en: how.en + extra.en, hi: how.hi + extra.hi });
}

// I. Distances in a plane mirror: the image is as far behind the mirror as the object is in front.
function mirrorDistance(level, d, askBetween, wrong) {
  const ans = askBetween ? 2 * d : d;
  wrong.forEach((w) => { if (w === ans) throw new Error(`mirrorDistance: ${w} is the answer`); });
  const cm = (n) => ({ en: `${n} cm`, hi: `${n} सेमी` });
  const prompt = askBetween
    ? { en: `A pencil stands ${d} cm in front of a flat mirror. How far is the pencil from its image?`, hi: `एक पेंसिल समतल दर्पण से ${d} सेमी आगे खड़ी है। पेंसिल और उसके प्रतिबिंब के बीच कितनी दूरी है?` }
    : { en: `A dot is drawn ${d} cm to the left of a mirror line. How far to the right of the line is its image?`, hi: `एक बिंदु दर्पण रेखा से ${d} सेमी बाईं ओर बना है। उसका प्रतिबिंब रेखा से कितनी दूर दाईं ओर होगा?` };
  const exp = askBetween
    ? { en: `The image is as far behind the mirror as the pencil is in front: ${d} cm. So the gap between them is ${d} + ${d} = ${ans} cm.`, hi: `प्रतिबिंब दर्पण के पीछे उतनी ही दूर बनता है जितनी पेंसिल आगे है: ${d} सेमी। इसलिए दोनों के बीच ${d} + ${d} = ${ans} सेमी।` }
    : { en: `A reflection keeps the same distance from the mirror line, only on the other side: ${ans} cm to the right.`, hi: `प्रतिबिंब दर्पण रेखा से उतनी ही दूरी पर बनता है, बस दूसरी तरफ़: ${ans} सेमी दाईं ओर।` };
  return sq(level, prompt, cm(ans), wrong.map(cm), exp);
}

const SYMMETRY_QUESTIONS = [
  // A. Lines of symmetry of shapes
  shapeLines('e', 'square', [2, 1, 8]),
  shapeLines('e', 'rectangle', [4, 1, 0]),
  shapeLines('e', 'equilateral', [1, 2, 6]),
  shapeLines('m', 'isosceles', [0, 2, 3]),
  shapeLines('m', 'scalene', [1, 2, 3]),
  shapeLines('m', 'rhombus', [4, 0, 1]),
  shapeLines('h', 'parallelogram', [2, 4, 1]),
  shapeLines('m', 'hexagon', [3, 4, 12]),
  shapeLines('m', 'circle', [1, 2, 4]),
  shapeLines('m', 'semicircle', [0, 2, 'many']),

  // B. Which shape has exactly n lines?
  shapeWith('m', 2, 'rectangle', ['square', 'equilateral', 'scalene']),
  shapeWith('m', 3, 'equilateral', ['isosceles', 'square', 'hexagon']),
  shapeWith('h', 1, 'kite', ['rhombus', 'parallelogram', 'pentagon']),
  shapeWith('h', 8, 'octagon', ['hexagon', 'square', 'circle']),

  // C. Letters
  letterWith('e', 'vertical', 'A', ['F', 'J', 'C']),
  letterWith('e', 'horizontal', 'E', ['A', 'G', 'T']),
  letterWith('m', 'both', 'H', ['A', 'D', 'P']),
  letterWith('m', 'none', 'R', ['M', 'B', 'O']),
  letterWith('m', 'vertical', 'T', ['D', 'N', 'S']),
  letterLines('e', 'M', [0, 2, 4]),
  letterLines('m', 'I', [1, 4, 0]),
  letterLines('m', 'S', [1, 2, 4]),
  countVertical('h', 'MATHS', [5, 3, 2]),

  // D. Words in mirrors and water
  wordSame('m', 'mirror', 'MOM', ['DAD', 'NUN', 'MAP']),
  wordSame('h', 'mirror', 'TOOT', ['TOOL', 'BOOT', 'NOON']),
  wordSame('m', 'water', 'CODE', ['MOON', 'TIDE', 'COAT']),
  wordSame('h', 'water', 'DECIDE', ['DESIGN', 'MEDICAL', 'DEFINE']),
  letterOrder('e', 'mirror', 'RAIN', ['RAIN', 'NIRA', 'AINR']),
  letterOrder('m', 'water', 'SHIP', ['PIHS', 'HSPI', 'SPIH']),

  // E. Mirror clocks
  clock('e', '3:00', ['3:00', '6:00', '12:00']),
  clock('e', '2:15', ['10:45', '2:45', '9:15']),
  clock('m', '4:35', ['8:25', '4:25', '7:35']),
  clock('m', '8:10', ['4:50', '8:50', '3:10']),
  clock('m', '10:25', ['2:35', '1:25', '10:35']),
  clock('h', '12:20', ['12:40', '1:40', '11:20']),
  clock('h', '1:55', ['11:05', '10:55', '1:05']),
  clock('m', '4:30', ['8:30', '4:30', '6:30'], true),

  // F. Distances in a mirror
  mirrorDistance('e', 4, false, [8, 2, 0]),
  mirrorDistance('m', 15, true, [15, 7.5, 45]),
  mirrorDistance('m', 1.5, true, [1.5, 3.5, 0.75]),
];

const NAMES = { e: 'easy', m: 'medium', h: 'hard' };

// Hand-judged difficulty marks for aptDifficulty.js, in the same order as the questions.
export const RATIO_DIFFICULTY_MARKS = RATIO_QUESTIONS.map((x) => x.level).join('');
export const SYMMETRY_DIFFICULTY_MARKS = SYMMETRY_QUESTIONS.map((x) => x.level).join('');

export const APTITUDE_MIDDLE_EXTRA_QUESTIONS = [...RATIO_QUESTIONS, ...SYMMETRY_QUESTIONS]
  .map(({ level, ...rest }) => ({ ...rest, difficulty: NAMES[level] }));
