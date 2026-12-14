// Level 4 questions, chapters 1, 2, 6 and 7: Circular Seating, Multi-Variable Puzzles,
// Advanced Syllogisms, Critical Reasoning. 20 per chapter, bilingual.
// Seating and syllogism answers are computed from the setup in code. The syllogism
// answers come from a small diagram checker, so they cannot be mis-typed.
import { mkQ } from './ra3Helpers.js';

const SC = 'seating-circular-l4';
const PZ = 'puzzles-multivariable-l4';
const SY = 'syllogisms-advanced-l4';
const CR = 'critical-reasoning-l4';

const Q = (ch, d, pEn, pHi, a, w, eEn, eHi) => mkQ(ch, d, [pEn, pHi], a, w, [eEn, eHi]);
const s = (n) => String(n);
const f = (n) => (n <= 1 ? 1 : n * f(n - 1));

// ── Chapter 1: Seating Arrangement (Circular) ──
// Everyone faces the centre, and the order lists people clockwise. Facing the centre,
// a person's LEFT is the next person clockwise and their RIGHT is the next anticlockwise.
const at = (order, i) => order[((i % order.length) + order.length) % order.length];
const idx = (order, p) => order.indexOf(p);
const leftOf = (order, p, k = 1) => at(order, idx(order, p) + k);
const rightOf = (order, p, k = 1) => at(order, idx(order, p) - k);
const oppOf = (order, p) => at(order, idx(order, p) + order.length / 2);
const gapBetween = (order, a, b) => {
  const n = order.length;
  const d = Math.abs(idx(order, a) - idx(order, b));
  return Math.min(d, n - d) - 1;
};
const others = (order, exclude, n = 3) => order.filter((p) => p !== exclude).slice(0, n);
const wrongs = (order, ans, avoid = []) => order.filter((p) => p !== ans && !avoid.includes(p)).slice(0, 3);

const O8 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const T8_EN = 'Eight people A, B, C, D, E, F, G and H sit around a circle facing the centre in this clockwise order: A, B, C, D, E, F, G, H.';
const T8_HI = 'आठ लोग A, B, C, D, E, F, G और H केंद्र की ओर मुँह करके एक वृत्त में इस दक्षिणावर्त (घड़ी की दिशा के) क्रम में बैठे हैं: A, B, C, D, E, F, G, H।';

const O6 = ['P', 'Q', 'T', 'S', 'U', 'R'];
const T6_EN = 'Six people P, Q, R, S, T and U sit around a circle facing the centre. P sits opposite S. Q is immediately to the left of P. R is immediately to the right of P. T sits between Q and S.';
const T6_HI = 'छह लोग P, Q, R, S, T और U केंद्र की ओर मुँह करके एक वृत्त में बैठे हैं। P, S के ठीक सामने बैठा है। Q, P के ठीक बाईं ओर है। R, P के ठीक दाईं ओर है। T, Q और S के बीच बैठा है।';

const O8B = ['A', 'C', 'F', 'B', 'H', 'D', 'G', 'E'];
const T8B_EN = 'Eight people A, B, C, D, E, F, G and H sit around a circle facing the centre. A and H sit opposite each other. C is immediately to the left of A. E is immediately to the right of A. B sits opposite E. F sits between C and B. D is immediately to the left of H.';
const T8B_HI = 'आठ लोग A, B, C, D, E, F, G और H केंद्र की ओर मुँह करके एक वृत्त में बैठे हैं। A और H आमने-सामने बैठे हैं। C, A के ठीक बाईं ओर है। E, A के ठीक दाईं ओर है। B, E के ठीक सामने बैठा है। F, C और B के बीच बैठा है। D, H के ठीक बाईं ओर है।';

const LEFT_NOTE_EN = 'Facing the centre, your left is the next person clockwise.';
const LEFT_NOTE_HI = 'केंद्र की ओर मुँह करने पर आपकी बाईं ओर अगला दक्षिणावर्त व्यक्ति होता है।';

export const RA4_SC = [
  (() => { const a = oppOf(O8, 'A'); return Q(SC, 'easy', `${T8_EN} Who sits opposite A?`, `${T8_HI} A के ठीक सामने कौन बैठा है?`, a, wrongs(O8, a, ['A']),
    `In a circle of 8, the opposite person is 4 seats away. Counting 4 clockwise from A gives ${a}.`, `8 लोगों के वृत्त में सामने वाला व्यक्ति 4 स्थान दूर होता है। A से 4 दक्षिणावर्त गिनने पर ${a} आता है।`); })(),
  (() => { const a = leftOf(O8, 'C'); return Q(SC, 'easy', `${T8_EN} Who is immediately to the left of C?`, `${T8_HI} C के ठीक बाईं ओर कौन है?`, a, wrongs(O8, a, ['C']),
    `${LEFT_NOTE_EN} The next clockwise from C is ${a}.`, `${LEFT_NOTE_HI} C के बाद अगला दक्षिणावर्त ${a} है।`); })(),
  (() => { const a = rightOf(O8, 'C'); return Q(SC, 'easy', `${T8_EN} Who is immediately to the right of C?`, `${T8_HI} C के ठीक दाईं ओर कौन है?`, a, wrongs(O8, a, ['C']),
    `Facing the centre, your right is the next person anticlockwise. Before C in the order is ${a}.`, `केंद्र की ओर मुँह करने पर आपकी दाईं ओर अगला वामावर्त व्यक्ति होता है। क्रम में C से पहले ${a} है।`); })(),
  (() => { const a = rightOf(O8, 'E', 2); return Q(SC, 'easy', `${T8_EN} Who is second to the right of E?`, `${T8_HI} E के दाईं ओर दूसरे स्थान पर कौन है?`, a, wrongs(O8, a, ['E']),
    `Go anticlockwise from E: first D, then ${a}.`, `E से वामावर्त चलें: पहले D, फिर ${a}।`); })(),
  (() => { const a = gapBetween(O8, 'A', 'D'); return Q(SC, 'easy', `${T8_EN} How many people sit between A and D on the shorter side?`, `${T8_HI} छोटी ओर A और D के बीच कितने लोग बैठे हैं?`, s(a), ['1', '3', '4'],
    'Between A and D (going A, B, C, D) sit B and C: 2 people.', 'A और D के बीच (A, B, C, D की ओर) B और C बैठे हैं: 2 लोग।'); })(),
  Q(SC, 'easy', 'In how many ways can 6 people sit around a round table?', '6 लोग एक गोल मेज़ के चारों ओर कितने तरीकों से बैठ सकते हैं?', s(f(5)), ['720', '60', '24'],
    'Fix one person to remove rotations: (6 − 1)! = 5! = 120.', 'घुमाव हटाने के लिए एक व्यक्ति को स्थिर करें: (6 − 1)! = 5! = 120।'),
  (() => { const a = oppOf(O8, 'C'); return Q(SC, 'easy', `${T8_EN} Who sits opposite C?`, `${T8_HI} C के ठीक सामने कौन बैठा है?`, a, wrongs(O8, a, ['C']),
    `The opposite seat is 4 away. From C, 4 places clockwise is ${a}.`, `सामने की सीट 4 स्थान दूर है। C से 4 स्थान दक्षिणावर्त ${a} है।`); })(),

  (() => { const a = oppOf(O6, 'Q'); return Q(SC, 'medium', `${T6_EN} Who sits opposite Q?`, `${T6_HI} Q के ठीक सामने कौन बैठा है?`, a, wrongs(['R', 'T', 'P', 'U', 'S'], a),
    `Clockwise the order is P, Q, T, S, U, R. In a circle of 6 the opposite is 3 seats away, so Q faces ${a}.`, `दक्षिणावर्त क्रम P, Q, T, S, U, R है। 6 के वृत्त में सामने वाला 3 स्थान दूर होता है, इसलिए Q के सामने ${a} है।`); })(),
  (() => { const a = oppOf(O6, 'R'); return Q(SC, 'medium', `${T6_EN} Who sits opposite R?`, `${T6_HI} R के ठीक सामने कौन बैठा है?`, a, wrongs(['Q', 'U', 'S', 'P', 'T'], a),
    `With the order P, Q, T, S, U, R, R is opposite ${a}.`, `क्रम P, Q, T, S, U, R में R के सामने ${a} है।`); })(),
  (() => { const a = at(O6, idx(O6, 'S') + 1); return Q(SC, 'medium', `${T6_EN} Who sits between S and R?`, `${T6_HI} S और R के बीच कौन बैठा है?`, a, wrongs(['T', 'Q', 'P', 'U'], a),
    `The order is P, Q, T, S, U, R. Between S and R sits ${a}.`, `क्रम P, Q, T, S, U, R है। S और R के बीच ${a} बैठा है।`); })(),
  (() => { const a = leftOf(O6, 'T'); return Q(SC, 'medium', `${T6_EN} Who is immediately to the left of T?`, `${T6_HI} T के ठीक बाईं ओर कौन है?`, a, wrongs(['Q', 'U', 'P', 'R'], a),
    `${LEFT_NOTE_EN} After T clockwise comes ${a}.`, `${LEFT_NOTE_HI} T के बाद दक्षिणावर्त ${a} है।`); })(),
  (() => { const a = rightOf(O6, 'S', 3); return Q(SC, 'medium', `${T6_EN} Who is third to the right of S?`, `${T6_HI} S के दाईं ओर तीसरे स्थान पर कौन है?`, a, wrongs(['R', 'U', 'Q', 'T'], a),
    `Go anticlockwise from S: T, Q, then ${a}.`, `S से वामावर्त चलें: T, Q, फिर ${a}।`); })(),
  Q(SC, 'medium', 'In how many ways can 7 people sit around a round table?', '7 लोग एक गोल मेज़ के चारों ओर कितने तरीकों से बैठ सकते हैं?', s(f(6)), ['5040', '120', '360'],
    '(7 − 1)! = 6! = 720.', '(7 − 1)! = 6! = 720।'),
  Q(SC, 'medium', '6 people sit around a round table. In how many ways can they sit if two particular people must sit together?', '6 लोग एक गोल मेज़ पर बैठते हैं। यदि दो विशेष व्यक्ति साथ-साथ बैठें तो कितने तरीके हैं?', s(f(4) * 2), ['120', '24', '96'],
    'Treat the pair as one person: 5 units around a table = (5 − 1)! = 24. The pair can swap places: 24 × 2 = 48.', 'जोड़ी को एक व्यक्ति मानें: 5 इकाइयाँ गोल मेज़ पर = (5 − 1)! = 24। जोड़ी आपस में अदला-बदली कर सकती है: 24 × 2 = 48।'),

  (() => { const a = oppOf(O8B, 'D'); return Q(SC, 'hard', `${T8B_EN} Who sits opposite D?`, `${T8B_HI} D के ठीक सामने कौन बैठा है?`, a, wrongs(['F', 'G', 'E', 'B'], a),
    `Place A, then C on its left and E on its right, H opposite A, B opposite E, F between C and B and D on H's left. Clockwise: A, C, F, B, H, D, G, E. D faces ${a}.`, `A को रखें, उसके बाएँ C और दाएँ E, A के सामने H, E के सामने B, C और B के बीच F और H के बाएँ D। दक्षिणावर्त: A, C, F, B, H, D, G, E। D के सामने ${a} है।`); })(),
  (() => { const a = oppOf(O8B, 'F'); return Q(SC, 'hard', `${T8B_EN} Who sits opposite F?`, `${T8B_HI} F के ठीक सामने कौन बैठा है?`, a, wrongs(['D', 'H', 'E', 'C'], a),
    `The clockwise order is A, C, F, B, H, D, G, E. F is opposite ${a}.`, `दक्षिणावर्त क्रम A, C, F, B, H, D, G, E है। F के सामने ${a} है।`); })(),
  (() => { const a = rightOf(O8B, 'G', 3); return Q(SC, 'hard', `${T8B_EN} Who is third to the right of G?`, `${T8B_HI} G के दाईं ओर तीसरे स्थान पर कौन है?`, a, wrongs(['H', 'D', 'F', 'C'], a),
    `Order: A, C, F, B, H, D, G, E. Going anticlockwise from G: D, H, then ${a}.`, `क्रम: A, C, F, B, H, D, G, E। G से वामावर्त: D, H, फिर ${a}।`); })(),
  (() => { const a = gapBetween(O8B, 'G', 'B'); return Q(SC, 'hard', `${T8B_EN} How many people sit between G and B on the shorter side?`, `${T8B_HI} छोटी ओर G और B के बीच कितने लोग बैठे हैं?`, s(a), ['1', '3', '4'],
    'Order: A, C, F, B, H, D, G, E. On the short side between B and G sit H and D: 2 people. The other side has 4.', 'क्रम: A, C, F, B, H, D, G, E। छोटी ओर B और G के बीच H और D बैठे हैं: 2 लोग। दूसरी ओर 4 हैं।'); })(),
  Q(SC, 'hard', '5 men and 5 women sit around a round table so that no two men sit together and no two women sit together. In how many ways can they sit?', '5 पुरुष और 5 महिलाएँ एक गोल मेज़ पर इस तरह बैठते हैं कि कोई दो पुरुष और कोई दो महिलाएँ साथ न हों। कितने तरीके हैं?', s(f(4) * f(5)), ['14400', '120', '576'],
    'Seat the 5 men around the table first: (5 − 1)! = 24. They leave 5 gaps, and the 5 women fill those gaps in 5! = 120 ways. Total 24 × 120 = 2880.', 'पहले 5 पुरुषों को बैठाएँ: (5 − 1)! = 24। इनके बीच 5 खाली जगहें बनती हैं, जिनमें 5 महिलाएँ 5! = 120 तरीकों से बैठती हैं। कुल 24 × 120 = 2880।'),
  Q(SC, 'hard', '8 people sit around a round table. In how many ways can they sit if two particular people A and B must NOT sit together?', '8 लोग एक गोल मेज़ पर बैठते हैं। यदि दो विशेष व्यक्ति A और B साथ-साथ न बैठें तो कितने तरीके हैं?', s(f(7) - 2 * f(6)), ['5040', '1440', '4320'],
    'All ways: 7! = 5040. A and B together: treat as one, (7 − 1)! × 2 = 720 × 2 = 1440. Not together = 5040 − 1440 = 3600.', 'कुल तरीके: 7! = 5040। A और B साथ: एक मानें, (7 − 1)! × 2 = 720 × 2 = 1440। साथ नहीं = 5040 − 1440 = 3600।'),
];

// ── Chapter 2: Puzzles (Multi-Variable) ──
const nm = (en, hi) => [en, hi];
const CD = ['Cannot be determined', 'निश्चित नहीं कहा जा सकता'];
const E1_EN = 'Ravi, Sita and Tara each drink a different one of tea, coffee and milk. Ravi drinks neither tea nor coffee. Sita does not drink tea.';
const E1_HI = 'रवि, सीता और तारा हर एक चाय, कॉफी और दूध में से अलग-अलग एक पीते हैं। रवि न चाय पीता है न कॉफी। सीता चाय नहीं पीती।';
const E2_EN = 'Four friends A, B, C and D ran a race and nobody tied. A finished after C but before B. D finished last.';
const E2_HI = 'चार मित्र A, B, C और D ने दौड़ लगाई और कोई बराबरी पर नहीं रहा। A, C के बाद लेकिन B से पहले पहुँचा। D सबसे अंत में आया।';
const M1_EN = 'Dev, Esha, Farhan and Gita each live on a different floor of a four-storey building (floors 1 to 4, where 4 is the top). Each likes a different colour: red, blue, green or yellow. Esha lives above Dev. Gita lives below Dev. Farhan lives on the top floor. The person on floor 2 likes blue. Esha likes red. Gita does not like green.';
const M1_HI = 'देव, ईशा, फरहान और गीता चार मंज़िला इमारत की अलग-अलग मंज़िलों (1 से 4, जहाँ 4 सबसे ऊपर है) पर रहते हैं। हर एक का अलग पसंदीदा रंग है: लाल, नीला, हरा या पीला। ईशा देव से ऊपर रहती है। गीता देव से नीचे रहती है। फरहान सबसे ऊपरी मंज़िल पर रहता है। मंज़िल 2 पर रहने वाले को नीला पसंद है। ईशा को लाल पसंद है। गीता को हरा पसंद नहीं।';
const H1_EN = 'Four people A, B, C and D are a doctor, an engineer, a teacher and a pilot (not in that order). They live in four different cities: Delhi, Pune, Goa and Agra. The engineer lives in Delhi. The teacher lives in Agra. C lives in Agra. A is not a pilot and does not live in Delhi. D does not live in Goa. The pilot lives in Pune. B does not live in Pune.';
const H1_HI = 'चार लोग A, B, C और D (इसी क्रम में नहीं) डॉक्टर, इंजीनियर, शिक्षक और पायलट हैं। वे चार अलग शहरों में रहते हैं: दिल्ली, पुणे, गोवा और आगरा। इंजीनियर दिल्ली में रहता है। शिक्षक आगरा में रहता है। C आगरा में रहता है। A पायलट नहीं है और दिल्ली में नहीं रहता। D गोवा में नहीं रहता। पायलट पुणे में रहता है। B पुणे में नहीं रहता।';

export const RA4_PZ = [
  Q(PZ, 'easy', `${E1_EN} Who drinks milk?`, `${E1_HI} दूध कौन पीता है?`, nm('Ravi', 'रवि'), [nm('Sita', 'सीता'), nm('Tara', 'तारा'), CD],
    'Ravi cannot have tea or coffee, so Ravi drinks milk.', 'रवि चाय या कॉफी नहीं पी सकता, इसलिए वह दूध पीता है।'),
  Q(PZ, 'easy', `${E1_EN} What does Sita drink?`, `${E1_HI} सीता क्या पीती है?`, nm('Coffee', 'कॉफी'), [nm('Tea', 'चाय'), nm('Milk', 'दूध'), CD],
    'Ravi has milk. Sita does not drink tea, so she drinks coffee.', 'रवि दूध पीता है। सीता चाय नहीं पीती, इसलिए वह कॉफी पीती है।'),
  Q(PZ, 'easy', `${E1_EN} What does Tara drink?`, `${E1_HI} तारा क्या पीती है?`, nm('Tea', 'चाय'), [nm('Coffee', 'कॉफी'), nm('Milk', 'दूध'), CD],
    'Ravi has milk and Sita has coffee. Tara is left with tea.', 'रवि के पास दूध और सीता के पास कॉफी है। तारा के हिस्से में चाय बचती है।'),
  Q(PZ, 'easy', `${E2_EN} Who finished first?`, `${E2_HI} पहले कौन पहुँचा?`, 'C', ['A', 'B', 'D'],
    'C is before A, and A is before B, so the order is C, A, B. D is last, so C is first.', 'C, A से पहले है और A, B से पहले है, इसलिए क्रम C, A, B है। D अंतिम है, इसलिए C प्रथम है।'),
  Q(PZ, 'easy', `${E2_EN} Who finished third?`, `${E2_HI} तीसरे स्थान पर कौन पहुँचा?`, 'B', ['A', 'C', 'D'],
    'The full order is C, A, B, D. The third is B.', 'पूरा क्रम C, A, B, D है। तीसरा B है।'),
  Q(PZ, 'easy', `${E2_EN} In which position did A finish?`, `${E2_HI} A किस स्थान पर पहुँचा?`, nm('2nd', 'दूसरे'), [nm('1st', 'पहले'), nm('3rd', 'तीसरे'), nm('4th', 'चौथे')],
    'The order is C, A, B, D, so A is second.', 'क्रम C, A, B, D है, इसलिए A दूसरे स्थान पर है।'),
  Q(PZ, 'easy', `${E2_EN} Who finished between C and B?`, `${E2_HI} C और B के बीच कौन पहुँचा?`, 'A', ['D', CD, nm('Nobody', 'कोई नहीं')],
    'The order is C, A, B, D. Only A is between C and B.', 'क्रम C, A, B, D है। C और B के बीच केवल A है।'),

  Q(PZ, 'medium', `${M1_EN} Who lives on floor 3?`, `${M1_HI} मंज़िल 3 पर कौन रहता है?`, nm('Esha', 'ईशा'), [nm('Dev', 'देव'), nm('Farhan', 'फरहान'), nm('Gita', 'गीता')],
    'Farhan is on floor 4. Gita < Dev < Esha fills floors 1, 2, 3. So Esha is on floor 3.', 'फरहान मंज़िल 4 पर है। गीता < देव < ईशा से मंज़िल 1, 2, 3 भरती हैं। इसलिए ईशा मंज़िल 3 पर है।'),
  Q(PZ, 'medium', `${M1_EN} Which colour does Dev like?`, `${M1_HI} देव को कौन सा रंग पसंद है?`, nm('Blue', 'नीला'), [nm('Red', 'लाल'), nm('Green', 'हरा'), nm('Yellow', 'पीला')],
    'Dev is on floor 2 (Gita 1, Dev 2, Esha 3, Farhan 4). The person on floor 2 likes blue.', 'देव मंज़िल 2 पर है (गीता 1, देव 2, ईशा 3, फरहान 4)। मंज़िल 2 वाले को नीला पसंद है।'),
  Q(PZ, 'medium', `${M1_EN} Who likes green?`, `${M1_HI} हरा रंग किसे पसंद है?`, nm('Farhan', 'फरहान'), [nm('Gita', 'गीता'), nm('Dev', 'देव'), nm('Esha', 'ईशा')],
    'Dev likes blue and Esha likes red. Gita does not like green, so Gita likes yellow and Farhan likes green.', 'देव को नीला और ईशा को लाल पसंद है। गीता को हरा नहीं, इसलिए गीता को पीला और फरहान को हरा पसंद है।'),
  Q(PZ, 'medium', `${M1_EN} On which floor does Gita live?`, `${M1_HI} गीता किस मंज़िल पर रहती है?`, '1', ['2', '3', '4'],
    'Gita lives below Dev, who is on floor 2, so Gita is on floor 1.', 'गीता देव से नीचे रहती है, जो मंज़िल 2 पर है, इसलिए गीता मंज़िल 1 पर है।'),
  Q(PZ, 'medium', `${M1_EN} Who lives between Gita and Esha?`, `${M1_HI} गीता और ईशा के बीच की मंज़िल पर कौन रहता है?`, nm('Dev', 'देव'), [nm('Farhan', 'फरहान'), CD, nm('Nobody', 'कोई नहीं')],
    'Gita is on floor 1 and Esha on floor 3, so Dev on floor 2 is between them.', 'गीता मंज़िल 1 और ईशा मंज़िल 3 पर है, इसलिए बीच में मंज़िल 2 पर देव है।'),
  Q(PZ, 'medium', `${M1_EN} Which colour does the person on floor 1 like?`, `${M1_HI} मंज़िल 1 पर रहने वाले को कौन सा रंग पसंद है?`, nm('Yellow', 'पीला'), [nm('Red', 'लाल'), nm('Blue', 'नीला'), nm('Green', 'हरा')],
    'Floor 1 is Gita. Blue and red are taken and she does not like green, so she likes yellow.', 'मंज़िल 1 पर गीता है। नीला और लाल बँट चुके हैं और उसे हरा पसंद नहीं, इसलिए उसे पीला पसंद है।'),
  Q(PZ, 'medium', `${M1_EN} How many floors are there between Gita and Farhan?`, `${M1_HI} गीता और फरहान के बीच कितनी मंज़िलें हैं?`, '2', ['1', '3', '0'],
    'Gita is on floor 1 and Farhan on floor 4. Floors 2 and 3 are between them.', 'गीता मंज़िल 1 और फरहान मंज़िल 4 पर है। उनके बीच मंज़िल 2 और 3 हैं।'),

  Q(PZ, 'hard', `${H1_EN} Who is the pilot?`, `${H1_HI} पायलट कौन है?`, 'D', ['A', 'B', 'C'],
    'C lives in Agra, so C is the teacher. A is not a pilot, not a teacher and cannot be the engineer (not in Delhi), so A is the doctor. B does not live in Pune, so B is the engineer in Delhi, leaving D as the pilot in Pune.', 'C आगरा में रहता है, इसलिए C शिक्षक है। A पायलट नहीं, शिक्षक नहीं और इंजीनियर भी नहीं हो सकता (दिल्ली में नहीं), इसलिए A डॉक्टर है। B पुणे में नहीं रहता, इसलिए B दिल्ली का इंजीनियर है और D पुणे का पायलट बचता है।'),
  Q(PZ, 'hard', `${H1_EN} In which city does A live?`, `${H1_HI} A किस शहर में रहता है?`, nm('Goa', 'गोवा'), [nm('Delhi', 'दिल्ली'), nm('Pune', 'पुणे'), nm('Agra', 'आगरा')],
    'Delhi is the engineer (B), Pune the pilot (D) and Agra the teacher (C). A is left with Goa.', 'दिल्ली में इंजीनियर (B), पुणे में पायलट (D) और आगरा में शिक्षक (C) हैं। A के हिस्से गोवा आता है।'),
  Q(PZ, 'hard', `${H1_EN} What is B's profession?`, `${H1_HI} B का पेशा क्या है?`, nm('Engineer', 'इंजीनियर'), [nm('Doctor', 'डॉक्टर'), nm('Teacher', 'शिक्षक'), nm('Pilot', 'पायलट')],
    'B cannot live in Pune (pilot) or Agra (C is there) or Goa (doctor, A). B lives in Delhi, so B is the engineer.', 'B पुणे (पायलट), आगरा (वहाँ C है) या गोवा (डॉक्टर A) में नहीं रह सकता। B दिल्ली में रहता है, इसलिए B इंजीनियर है।'),
  Q(PZ, 'hard', `${H1_EN} Who lives in Delhi?`, `${H1_HI} दिल्ली में कौन रहता है?`, 'B', ['A', 'C', 'D'],
    'The engineer lives in Delhi, and B is the engineer.', 'इंजीनियर दिल्ली में रहता है और B ही इंजीनियर है।'),
  Q(PZ, 'hard', `${H1_EN} What is C's profession?`, `${H1_HI} C का पेशा क्या है?`, nm('Teacher', 'शिक्षक'), [nm('Doctor', 'डॉक्टर'), nm('Engineer', 'इंजीनियर'), nm('Pilot', 'पायलट')],
    'The teacher lives in Agra and C lives in Agra, so C is the teacher.', 'शिक्षक आगरा में रहता है और C आगरा में रहता है, इसलिए C शिक्षक है।'),
  Q(PZ, 'hard', `${H1_EN} Who is the doctor?`, `${H1_HI} डॉक्टर कौन है?`, 'A', ['B', 'C', 'D'],
    'B is the engineer, C the teacher and D the pilot. A is the doctor.', 'B इंजीनियर, C शिक्षक और D पायलट है। A डॉक्टर है।'),
];

// ── Chapter 6: Syllogisms (Advanced) ──
// Statements are written as data. A diagram checker (below) decides which conclusions
// follow. Following the standard exam convention, every set mentioned is non-empty.
export const all = (x, y) => ['A', x, y];
export const no = (x, y) => ['E', x, y];
export const some = (x, y) => ['I', x, y];
export const someNot = (x, y) => ['O', x, y];

const en = (t) => {
  const [k, x, y] = t;
  return k === 'A' ? `All ${x} are ${y}` : k === 'E' ? `No ${x} is ${y}` : k === 'I' ? `Some ${x} are ${y}` : `Some ${x} are not ${y}`;
};
const hi = (t) => {
  const [k, x, y] = t;
  return k === 'A' ? `सभी ${x}, ${y} हैं` : k === 'E' ? `कोई ${x}, ${y} नहीं है` : k === 'I' ? `कुछ ${x}, ${y} हैं` : `कुछ ${x}, ${y} नहीं हैं`;
};

function holds(t, model, vars) {
  const [k, x, y] = t;
  const bx = 1 << vars.indexOf(x);
  const by = 1 << vars.indexOf(y);
  let hasXY = false;
  let hasXnotY = false;
  for (let r = 0; r < 1 << vars.length; r++) {
    if (!((model >> r) & 1)) continue;
    if (r & bx && r & by) hasXY = true;
    if (r & bx && !(r & by)) hasXnotY = true;
  }
  if (k === 'A') return !hasXnotY;
  if (k === 'E') return !hasXY;
  if (k === 'I') return hasXY;
  return hasXnotY;
}

const popcount = (n) => { let c = 0; while (n) { c += n & 1; n >>= 1; } return c; };

// Returns { follows, counter } where counter is the smallest diagram (as a list of region
// masks) in which all statements hold but the conclusion fails.
export function checkConclusion(stmts, concl) {
  const vars = [...new Set([...stmts, concl].flatMap((t) => [t[1], t[2]]))];
  const nRegions = 1 << vars.length;
  let counter = null;
  let anyModel = false;
  for (let model = 1; model < 2 ** nRegions; model++) {
    let ok = true;
    for (let v = 0; v < vars.length && ok; v++) {
      let present = false;
      for (let r = 0; r < nRegions; r++) if (((model >> r) & 1) && (r >> v) & 1) present = true;
      if (!present) ok = false;
    }
    if (!ok) continue;
    if (!stmts.every((t) => holds(t, model, vars))) continue;
    anyModel = true;
    if (!holds(concl, model, vars)) {
      if (!counter || popcount(model) < popcount(counter.model)) counter = { model, vars };
    }
  }
  if (!anyModel) throw new Error('inconsistent statements');
  if (!counter) return { follows: true };
  const regions = [];
  for (let r = 1; r < nRegions; r++) if ((counter.model >> r) & 1) regions.push(r);
  return { follows: false, regions, vars };
}

// Describes one region of the diagram in words, e.g. "something that is A and B but not C".
const joinWith = (xs, w) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${w} ${xs[xs.length - 1]}`);
const regEn = (r, vars) => {
  const inn = vars.filter((_, i) => (r >> i) & 1);
  const out = vars.filter((_, i) => !((r >> i) & 1));
  return `something that is ${joinWith(inn, 'and')}${out.length ? ` but not ${joinWith(out, 'or')}` : ''}`;
};
const regHi = (r, vars) => {
  const inn = vars.filter((_, i) => (r >> i) & 1);
  const out = vars.filter((_, i) => !((r >> i) & 1));
  return `कोई चीज़ जो ${joinWith(inn, 'और')} है${out.length ? ` पर ${joinWith(out, 'या')} नहीं` : ''}`;
};

const SET = {
  i: ['Only conclusion I follows', 'केवल निष्कर्ष I सही है'],
  ii: ['Only conclusion II follows', 'केवल निष्कर्ष II सही है'],
  both: ['Both I and II follow', 'I और II दोनों सही हैं'],
  none: ['Neither I nor II follows', 'न I सही है न II'],
};

export function syl(d, stmts, c1, c2, ch = SY) {
  const r1 = checkConclusion(stmts, c1);
  const r2 = checkConclusion(stmts, c2);
  const ans = r1.follows && r2.follows ? 'both' : r1.follows ? 'i' : r2.follows ? 'ii' : 'none';
  const line = (label, r, c) => ({
    en: r.follows
      ? `${label} follows: it is true in every possible diagram.`
      : `${label} does not follow: picture a case where the only kinds of things are these: ${r.regions.map((x) => regEn(x, r.vars)).join('; ')}. Every statement is true there, but "${en(c)}" is false.`,
    hi: r.follows
      ? `${label} सही है: यह हर संभव आरेख में सत्य है।`
      : `${label} सही नहीं है: मान लीजिए केवल इस तरह की चीज़ें हैं: ${r.regions.map((x) => regHi(x, r.vars)).join('; ')}। वहाँ हर कथन सत्य है, पर "${hi(c)}" असत्य है।`,
  });
  const l1 = line('I', r1, c1);
  const l2 = line('II', r2, c2);
  const wrong = Object.keys(SET).filter((k) => k !== ans).map((k) => SET[k]);
  const sEn = stmts.map(en).join('. ');
  const sHi = stmts.map(hi).join('। ');
  return mkQ(ch, d,
    [`Statements: ${sEn}.\nI. ${en(c1)}.\nII. ${en(c2)}.`, `कथन: ${sHi}।\nI. ${hi(c1)}।\nII. ${hi(c2)}।`],
    SET[ans], wrong, [`${l1.en} ${l2.en}`, `${l1.hi} ${l2.hi}`]);
}

export const RA4_SY = [
  syl('easy', [all('A', 'B'), all('B', 'C')], all('A', 'C'), all('C', 'A')),
  syl('easy', [some('A', 'B'), all('A', 'C')], some('B', 'C'), all('B', 'C')),
  syl('easy', [no('A', 'B'), all('C', 'A')], no('C', 'B'), no('B', 'C')),
  syl('easy', [all('A', 'B'), some('B', 'C')], some('A', 'C'), some('C', 'A')),
  syl('easy', [all('A', 'B'), no('B', 'C')], no('A', 'C'), someNot('A', 'C')),
  syl('easy', [some('A', 'B'), no('B', 'C')], someNot('A', 'C'), no('A', 'C')),
  syl('easy', [all('A', 'B'), all('C', 'B')], all('A', 'C'), some('A', 'C')),

  syl('medium', [all('A', 'B'), all('B', 'C'), all('C', 'D')], all('A', 'D'), some('D', 'A')),
  syl('medium', [some('A', 'B'), all('B', 'C'), no('C', 'D')], someNot('A', 'D'), some('A', 'C')),
  syl('medium', [all('A', 'B'), some('B', 'C'), all('C', 'D')], some('A', 'D'), some('B', 'D')),
  syl('medium', [no('A', 'B'), all('C', 'A'), all('D', 'B')], no('C', 'B'), some('C', 'D')),
  syl('medium', [all('A', 'B'), no('B', 'C'), all('D', 'C')], some('A', 'D'), someNot('D', 'A')),
  syl('medium', [some('A', 'B'), all('B', 'C'), all('C', 'D')], some('A', 'D'), all('A', 'D')),
  syl('medium', [some('A', 'B'), some('B', 'C'), some('C', 'D')], some('A', 'D'), some('A', 'C')),

  syl('hard', [all('A', 'B'), someNot('B', 'C'), all('D', 'A')], some('B', 'D'), someNot('A', 'C')),
  syl('hard', [some('A', 'B'), no('B', 'C'), all('D', 'C')], someNot('A', 'D'), no('B', 'D')),
  syl('hard', [all('A', 'B'), all('B', 'C'), no('C', 'D')], some('D', 'A'), no('D', 'A')),
  syl('hard', [some('A', 'B'), all('B', 'C'), someNot('C', 'D')], someNot('A', 'D'), some('D', 'B')),
  syl('hard', [all('A', 'B'), no('B', 'C'), some('D', 'C')], someNot('D', 'B'), some('D', 'A')),
  syl('hard', [some('A', 'B'), all('B', 'C'), no('D', 'C')], no('A', 'D'), some('A', 'C')),
];

// ── Chapter 7: Cause & Effect / Critical Reasoning ──
const CE = [
  ['I is the cause and II is its effect', 'I कारण है और II उसका प्रभाव'],
  ['II is the cause and I is its effect', 'II कारण है और I उसका प्रभाव'],
  ['Both are effects of the same cause', 'दोनों एक ही कारण के प्रभाव हैं'],
  ['Neither is the cause or the effect of the other', 'कोई भी दूसरे का कारण या प्रभाव नहीं है'],
];
const ce = (d, e1, h1, e2, h2, k, eEn, eHi) => mkQ(CR, d,
  [`Statement I: ${e1}\nStatement II: ${e2}\nWhich of these is correct?`, `कथन I: ${h1}\nकथन II: ${h2}\nइनमें से कौन सा सही है?`],
  CE[k], CE.filter((_, i) => i !== k), [eEn, eHi]);

export const RA4_CR = [
  ce('easy', 'The price of onions has gone up sharply.', 'प्याज़ के दाम तेज़ी से बढ़ गए हैं।', 'Heavy rain destroyed much of this season\'s onion crop.', 'भारी बारिश ने इस मौसम की प्याज़ की अधिकांश फसल नष्ट कर दी।', 1,
    'Less supply because of the ruined crop pushes prices up. So II is the cause and I is the effect.', 'फसल खराब होने से आपूर्ति घटी और दाम बढ़े। इसलिए II कारण है और I प्रभाव।'),
  ce('easy', 'A new metro line opened in the city.', 'शहर में नई मेट्रो लाइन शुरू हुई।', 'Road traffic in the city has reduced.', 'शहर में सड़क यातायात घट गया है।', 0,
    'People shifting to the metro leaves fewer vehicles on the road. So I is the cause and II is the effect.', 'लोग मेट्रो अपनाते हैं तो सड़क पर वाहन कम होते हैं। इसलिए I कारण है और II प्रभाव।'),
  ce('easy', 'Ravi missed his bus.', 'रवि की बस छूट गई।', 'Ravi woke up late today.', 'रवि आज देर से उठा।', 1,
    'Waking up late made him miss the bus. So II is the cause and I is the effect.', 'देर से उठने के कारण बस छूटी। इसलिए II कारण है और I प्रभाव।'),
  ce('easy', 'A new mall opened in the city.', 'शहर में नया मॉल खुला।', 'The city\'s cricket team won the national trophy.', 'शहर की क्रिकेट टीम ने राष्ट्रीय ट्रॉफी जीती।', 3,
    'A mall opening and a cricket win have no link. Neither causes the other.', 'मॉल का खुलना और क्रिकेट जीत में कोई संबंध नहीं। कोई भी दूसरे का कारण नहीं।'),
  Q(CR, 'easy', 'Statement: All the shops in the market are closed today.\nWhich conclusion is definitely true?', 'कथन: आज बाज़ार की सभी दुकानें बंद हैं।\nकौन सा निष्कर्ष निश्चित रूप से सत्य है?', ['No shop in the market is open today', 'आज बाज़ार की कोई दुकान खुली नहीं है'],
    [['Today is a public holiday', 'आज सार्वजनिक छुट्टी है'], ['The shopkeepers are on strike', 'दुकानदार हड़ताल पर हैं'], ['The market has been shut down for ever', 'बाज़ार हमेशा के लिए बंद हो गया है']],
    'Only "no shop is open" is stated in other words. The other options guess a reason that the statement does not give.', 'केवल "कोई दुकान खुली नहीं" वही बात दूसरे शब्दों में है। बाकी विकल्प कारण का अनुमान लगाते हैं जो कथन नहीं देता।'),
  Q(CR, 'easy', 'Statement: "Use the stairs, not the lift, during a fire."\nWhich is an assumption behind this advice?', 'कथन: "आग लगने पर लिफ्ट नहीं, सीढ़ियों का उपयोग करें।"\nइस सलाह के पीछे कौन सी धारणा है?', ['Lifts can fail or become unsafe during a fire', 'आग के समय लिफ्ट बंद या असुरक्षित हो सकती है'],
    [['Stairs are always faster than lifts', 'सीढ़ियाँ हमेशा लिफ्ट से तेज़ होती हैं'], ['Everyone likes climbing stairs', 'सबको सीढ़ियाँ चढ़ना पसंद है'], ['Fires happen only in tall buildings', 'आग केवल ऊँची इमारतों में लगती है']],
    'The advice only makes sense if lifts are risky in a fire. The other options are not needed for the advice to work.', 'यह सलाह तभी सही है जब आग में लिफ्ट जोखिम भरी हो। बाकी विकल्पों की इसके लिए ज़रूरत नहीं।'),
  Q(CR, 'easy', 'Statement: Rahul always takes an umbrella when it rains. Today it is raining.\nWhich conclusion follows?', 'कथन: बारिश होने पर राहुल हमेशा छाता ले जाता है। आज बारिश हो रही है।\nकौन सा निष्कर्ष सही है?', ['Rahul takes an umbrella today', 'राहुल आज छाता ले जाता है'],
    [['Rahul is wet today', 'राहुल आज भीगा हुआ है'], ['Rahul stays home today', 'राहुल आज घर पर रहता है'], ['Rahul owns three umbrellas', 'राहुल के पास तीन छाते हैं']],
    'The rule is "rain → umbrella". It is raining, so he takes an umbrella. Nothing else is given.', 'नियम है "बारिश → छाता"। बारिश हो रही है, इसलिए वह छाता लेता है। और कुछ नहीं दिया गया।'),

  Q(CR, 'medium', 'Statement: Every student who studies daily passes the test. Meena passed the test.\nWhich is certain?', 'कथन: जो छात्र रोज़ पढ़ता है वह परीक्षा में पास होता है। मीना पास हो गई।\nकौन सा निश्चित है?', ['Meena may or may not have studied daily', 'मीना ने रोज़ पढ़ाई की हो भी सकती है और नहीं भी'],
    [['Meena studied daily', 'मीना ने रोज़ पढ़ाई की'], ['Meena did not study daily', 'मीना ने रोज़ पढ़ाई नहीं की'], ['Meena was the topper', 'मीना टॉपर थी']],
    'Studying daily leads to passing, but passing does not prove daily study. Others may pass in other ways.', 'रोज़ पढ़ने से पास होते हैं, पर पास होना रोज़ पढ़ने का प्रमाण नहीं। और तरीकों से भी पास हो सकते हैं।'),
  Q(CR, 'medium', 'Argument: "Schools should start at 9 am instead of 8 am, because students will sleep more and score better."\nWhich statement strengthens it most?', 'तर्क: "स्कूल 8 बजे की जगह 9 बजे शुरू होने चाहिए, क्योंकि छात्र अधिक सोएँगे और बेहतर अंक लाएँगे।"\nकौन सा कथन इसे सबसे अधिक मजबूत करता है?', ['Studies show teenagers who sleep 8+ hours score higher', 'अध्ययन बताते हैं कि 8+ घंटे सोने वाले किशोर अधिक अंक लाते हैं'],
    [['Some students live far from school', 'कुछ छात्र स्कूल से दूर रहते हैं'], ['The school has a large playground', 'स्कूल में बड़ा मैदान है'], ['Teachers prefer morning classes', 'शिक्षक सुबह की कक्षाएँ पसंद करते हैं']],
    'The argument links more sleep to better scores. Evidence for that link is what strengthens it.', 'तर्क अधिक नींद को बेहतर अंकों से जोड़ता है। उस संबंध का प्रमाण ही इसे मजबूत करता है।'),
  Q(CR, 'medium', 'Argument: "The city banned plastic bags and plastic waste in the river fell, so the ban worked."\nWhich statement weakens it most?', 'तर्क: "शहर ने प्लास्टिक थैलियों पर रोक लगाई और नदी में प्लास्टिक कचरा घट गया, इसलिए रोक कारगर रही।"\nकौन सा कथन इसे सबसे अधिक कमज़ोर करता है?', ['Most river plastic came from a factory that closed that same month', 'नदी का अधिकांश प्लास्टिक एक कारखाने से आता था जो उसी महीने बंद हो गया'],
    [['Many people still prefer plastic bags', 'कई लोग अब भी प्लास्टिक थैलियाँ पसंद करते हैं'], ['The river is the longest in the state', 'यह नदी राज्य की सबसे लंबी नदी है'], ['The ban was announced on television', 'रोक की घोषणा टेलीविज़न पर हुई']],
    'If another cause (the factory closing) explains the fall, the ban may not have worked.', 'यदि गिरावट का दूसरा कारण (कारखाना बंद होना) है, तो रोक कारगर न रही हो।'),
  Q(CR, 'medium', 'Statement: "Let\'s take a taxi; the train will be too late."\nWhich is an assumption?', 'कथन: "टैक्सी ले लेते हैं; रेलगाड़ी बहुत देर से पहुँचेगी।"\nकौन सी धारणा है?', ['The taxi will arrive earlier than the train', 'टैक्सी रेलगाड़ी से पहले पहुँचेगी'],
    [['Taxis are always cheaper', 'टैक्सी हमेशा सस्ती होती है'], ['The train will be cancelled', 'रेलगाड़ी रद्द हो जाएगी'], ['Everyone dislikes trains', 'सबको रेलगाड़ी नापसंद है']],
    'Choosing the taxi because the train is late only makes sense if the taxi is quicker.', 'रेलगाड़ी की देरी के कारण टैक्सी चुनना तभी ठीक है जब टैक्सी जल्दी पहुँचे।'),
  Q(CR, 'medium', 'Argument: "Every time Sunita wears her lucky shirt, her team wins. So the shirt makes the team win."\nWhat is the flaw?', 'तर्क: "जब भी सुनीता अपनी लकी शर्ट पहनती है, उसकी टीम जीतती है। इसलिए शर्ट टीम को जिताती है।"\nइसमें क्या दोष है?', ['It treats a coincidence as a cause', 'यह संयोग को कारण मान लेता है'],
    [['It uses too many numbers', 'इसमें बहुत अधिक संख्याएँ हैं'], ['It does not say which sport the team plays', 'यह नहीं बताता कि टीम कौन-सा खेल खेलती है'], ['It proves the team is weak', 'यह सिद्ध करता है कि टीम कमज़ोर है']],
    'Two things happening together does not mean one causes the other. The team may be winning for other reasons, such as practice.', 'दो बातों का साथ होना यह नहीं दिखाता कि एक दूसरी का कारण है। टीम अन्य कारणों से, जैसे अभ्यास से, जीत रही हो सकती है।'),
  Q(CR, 'medium', 'A town\'s crime rate fell after new street lights were installed. Which fact best supports the idea that the lights caused the fall?', 'नई स्ट्रीट लाइटें लगने के बाद एक कस्बे में अपराध घट गया। कौन सा तथ्य इस विचार का सबसे अच्छा समर्थन करता है कि लाइटों के कारण अपराध घटा?', ['Crime fell only in areas with new lights, not in areas without', 'अपराध केवल नई लाइट वाले इलाकों में घटा, बिना लाइट वाले इलाकों में नहीं'],
    [['The lights are very bright', 'लाइटें बहुत तेज़ हैं'], ['The town is quite old', 'कस्बा काफ़ी पुराना है'], ['Crime also fell in a nearby town', 'पास के कस्बे में भी अपराध घटा']],
    'A fall only where lights were added, and none elsewhere, points to the lights as the cause.', 'गिरावट केवल वहीं जहाँ लाइटें लगीं, और अन्यत्र नहीं, तो लाइटें ही कारण लगती हैं।'),
  Q(CR, 'medium', 'Statement: Many people fall sick after drinking water from the village well.\nWhich course of action is most suitable?', 'कथन: गाँव के कुएँ का पानी पीने के बाद कई लोग बीमार पड़ जाते हैं।\nकौन सा कदम सबसे उपयुक्त है?', ['Test the well water and treat it', 'कुएँ के पानी की जाँच करें और उसे साफ करें'],
    [['Tell people to stop drinking water', 'लोगों से पानी पीना बंद करने को कहें'], ['Dig more wells without testing them', 'बिना जाँच के और कुएँ खोदें'], ['Ignore it, people will recover', 'अनदेखा करें, लोग ठीक हो जाएँगे']],
    'The problem is the water. Finding out what is wrong and fixing it solves it. The others are impossible or ignore the cause.', 'समस्या पानी की है। गड़बड़ी पता कर सुधारने से हल होगा। बाकी असंभव हैं या कारण को अनदेखा करते हैं।'),

  Q(CR, 'hard', 'Argument: "Students who eat breakfast score higher, so the school should serve free breakfast."\nWhich is an assumption?', 'तर्क: "नाश्ता करने वाले छात्र अधिक अंक लाते हैं, इसलिए स्कूल को मुफ्त नाश्ता देना चाहिए।"\nकौन सी धारणा है?', ['Eating breakfast itself helps raise scores', 'नाश्ता करना स्वयं अंक बढ़ाने में मदद करता है'],
    [['All students dislike breakfast', 'सभी छात्रों को नाश्ता नापसंद है'], ['Free food is always healthy', 'मुफ्त भोजन हमेशा सेहतमंद होता है'], ['Scores matter more than health', 'अंक सेहत से अधिक मायने रखते हैं']],
    'The plan only works if breakfast actually causes better scores, not if both come from something else, like family income.', 'योजना तभी काम करेगी जब नाश्ता वास्तव में बेहतर अंकों का कारण हो, न कि दोनों किसी और चीज़, जैसे पारिवारिक आय, से जुड़े हों।'),
  Q(CR, 'hard', 'Argument: "This app has a 4.8-star rating from 50 reviews, so it is excellent."\nWhich fact weakens it most?', 'तर्क: "इस ऐप की 50 समीक्षाओं में 4.8 स्टार रेटिंग है, इसलिए यह उत्कृष्ट है।"\nकौन सा तथ्य इसे सबसे अधिक कमज़ोर करता है?', ['Most of the 50 reviews were written by the app\'s own staff', '50 में से अधिकांश समीक्षाएँ ऐप के अपने कर्मचारियों ने लिखीं'],
    [['The app is free to download', 'ऐप मुफ्त डाउनलोड होता है'], ['The app was launched last year', 'ऐप पिछले वर्ष शुरू हुआ'], ['Some reviews are very short', 'कुछ समीक्षाएँ बहुत छोटी हैं']],
    'Reviews written by the makers are biased, so the rating no longer shows what real users think.', 'निर्माताओं की लिखी समीक्षाएँ पक्षपाती होती हैं, इसलिए रेटिंग असली उपयोगकर्ताओं की राय नहीं दिखाती।'),
  Q(CR, 'hard', 'Argument: "The company moved to a 4-day work week because it expects higher productivity."\nWhich fact strengthens this expectation most?', 'तर्क: "कंपनी ने सप्ताह में 4 दिन काम की व्यवस्था अपनाई क्योंकि उसे अधिक उत्पादकता की उम्मीद है।"\nकौन सा तथ्य इस उम्मीद को सबसे अधिक मजबूत करता है?', ['In a trial, 4-day teams finished more work than 5-day teams', 'परीक्षण में 4-दिन वाली टीमों ने 5-दिन वाली टीमों से अधिक काम पूरा किया'],
    [['Employees like long weekends', 'कर्मचारियों को लंबे सप्ताहांत पसंद हैं'], ['Other companies still use 5 days', 'अन्य कंपनियाँ अब भी 5 दिन चलाती हैं'], ['Offices will use less electricity', 'दफ़्तर में बिजली कम लगेगी']],
    'Direct evidence that 4-day teams did more work supports the expected productivity gain.', 'यह सीधा प्रमाण कि 4-दिन वाली टीमों ने अधिक काम किया, उत्पादकता बढ़ने की उम्मीद का समर्थन करता है।'),
  Q(CR, 'hard', 'Argument: "Most accidents happen within 5 km of home, so driving far from home is safer."\nWhat is the flaw?', 'तर्क: "अधिकांश दुर्घटनाएँ घर से 5 किमी के भीतर होती हैं, इसलिए घर से दूर गाड़ी चलाना अधिक सुरक्षित है।"\nइसमें क्या दोष है?', ['It ignores that most driving is done near home', 'यह इस बात को नज़रअंदाज़ करता है कि अधिकांश ड्राइविंग घर के पास होती है'],
    [['It uses the word "most"', 'इसमें "अधिकांश" शब्द है'], ['It talks about kilometres', 'यह किलोमीटर की बात करता है'], ['It forgets that cars have brakes', 'यह भूल जाता है कि गाड़ियों में ब्रेक होते हैं']],
    'More accidents near home may simply reflect more driving near home, not more danger per trip.', 'घर के पास अधिक दुर्घटनाएँ इसलिए हो सकती हैं कि वहाँ ड्राइविंग अधिक होती है, न कि प्रति यात्रा खतरा अधिक है।'),
  Q(CR, 'hard', 'Statement: Either the manager approves the plan or the project is cancelled. The project was not cancelled.\nWhich conclusion follows?', 'कथन: या तो प्रबंधक योजना को मंज़ूरी देगा या परियोजना रद्द होगी। परियोजना रद्द नहीं हुई।\nकौन सा निष्कर्ष सही है?', ['The manager approved the plan', 'प्रबंधक ने योजना को मंज़ूरी दी'],
    [['The manager rejected the plan', 'प्रबंधक ने योजना ठुकराई'], ['The project will fail later', 'परियोजना आगे असफल होगी'], ['The plan was never discussed', 'योजना पर कभी चर्चा नहीं हुई']],
    'One of the two must be true. One is false (not cancelled), so the other must be true: the manager approved it.', 'दोनों में से एक सत्य होना ही है। एक असत्य है (रद्द नहीं हुई), इसलिए दूसरा सत्य है: प्रबंधक ने मंज़ूरी दी।'),
  Q(CR, 'hard', 'Statement I: Umbrella sales rose sharply.\nStatement II: Road accidents increased.\nBoth are most likely effects of which common cause?', 'कथन I: छातों की बिक्री तेज़ी से बढ़ी।\nकथन II: सड़क दुर्घटनाएँ बढ़ीं।\nदोनों का सबसे संभावित साझा कारण क्या है?', ['Heavy rain', 'भारी बारिश'],
    [['A rise in fuel prices', 'ईंधन के दामों में वृद्धि'], ['A new umbrella advertisement', 'छातों का नया विज्ञापन'], ['An increase in school holidays', 'स्कूल की छुट्टियों में वृद्धि']],
    'Rain makes people buy umbrellas and makes roads slippery, so both rise because of rain.', 'बारिश से लोग छाते खरीदते हैं और सड़कें फिसलन भरी होती हैं, इसलिए दोनों बारिश के कारण बढ़ते हैं।'),
];
