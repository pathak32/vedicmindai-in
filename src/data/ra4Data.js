// Level 4 questions, chapters 5 and 10: Advanced Data Interpretation and the Mixed
// Competitive Aptitude capstone. 20 per chapter, bilingual. Numbers are computed in code.
import { mkQ, gcd } from './ra3Helpers.js';
import { syl, all, no, some, someNot } from './ra4Logic.js';

const DI = 'data-interpretation-adv-l4';
const CP = 'capstone-l4';

const Q = (ch, d, pEn, pHi, a, w, eEn, eHi) => mkQ(ch, d, [pEn, pHi], a, w, [eEn, eHi]);
const s = (n) => String(n);
const f = (n) => (n <= 1 ? 1 : n * f(n - 1));
const C = (n, r) => f(n) / (f(r) * f(n - r));
const fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
const r2 = (n) => Math.round(n * 100) / 100;
const cr = (n) => [`₹${r2(n)} crore`, `₹${r2(n)} करोड़`];
const rup = (n) => [`₹${r2(n)}`, `₹${r2(n)}`];
const pc = (n) => `${r2(n)}%`;
const yr = (a, b) => [`${a} to ${b}`, `${a} से ${b}`];

// ── Chapter 5: Advanced Data Interpretation ──
const REV = { A: [120, 135, 162, 180], B: [150, 160, 176, 200] };
const YEARS = [2019, 2020, 2021, 2022];
const REV_EN = 'Revenue (₹ crore) of two companies: 2019: A 120, B 150; 2020: A 135, B 160; 2021: A 162, B 176; 2022: A 180, B 200.';
const REV_HI = 'दो कंपनियों का राजस्व (₹ करोड़): 2019: A 120, B 150; 2020: A 135, B 160; 2021: A 162, B 176; 2022: A 180, B 200।';
const sum = (a) => a.reduce((x, y) => x + y, 0);

const CAND = [200, 250, 300, 250, 400];
const PASSP = [70, 80, 60, 80, 75];
const PASSED = CAND.map((c, i) => (c * PASSP[i]) / 100);
const RES_EN = 'Exam results by year (candidates, pass %): 2018: 200, 70%; 2019: 250, 80%; 2020: 300, 60%; 2021: 250, 80%; 2022: 400, 75%.';
const RES_HI = 'वर्ष के अनुसार परीक्षा परिणाम (परीक्षार्थी, उत्तीर्ण %): 2018: 200, 70%; 2019: 250, 80%; 2020: 300, 60%; 2021: 250, 80%; 2022: 400, 75%।';

export const RA4_DI = [
  Q(DI, 'easy', `${REV_EN} What was the combined revenue of A and B in 2019?`, `${REV_HI} 2019 में A और B का कुल राजस्व कितना था?`, cr(REV.A[0] + REV.B[0]), [cr(250), cr(290), cr(30)],
    '120 + 150 = ₹270 crore.', '120 + 150 = ₹270 करोड़।'),
  Q(DI, 'easy', `${REV_EN} Which company earned more in 2020?`, `${REV_HI} 2020 में किस कंपनी की कमाई अधिक थी?`, ['Company B', 'कंपनी B'], [['Company A', 'कंपनी A'], ['Both were equal', 'दोनों बराबर थीं'], ['Cannot be said', 'कहा नहीं जा सकता']],
    'In 2020 B earned 160 and A earned 135, so B earned more.', '2020 में B की कमाई 160 और A की 135 थी, इसलिए B की अधिक थी।'),
  Q(DI, 'easy', `${REV_EN} By how much did A's revenue rise from 2019 to 2022?`, `${REV_HI} 2019 से 2022 तक A का राजस्व कितना बढ़ा?`, cr(REV.A[3] - REV.A[0]), [cr(45), cr(80), cr(50)],
    '180 − 120 = ₹60 crore.', '180 − 120 = ₹60 करोड़।'),
  Q(DI, 'easy', `${REV_EN} In 2022, how much more did B earn than A?`, `${REV_HI} 2022 में B ने A से कितना अधिक कमाया?`, cr(REV.B[3] - REV.A[3]), [cr(10), cr(30), cr(40)],
    '200 − 180 = ₹20 crore.', '200 − 180 = ₹20 करोड़।'),
  Q(DI, 'easy', `${REV_EN} What was the percentage growth of A from 2019 to 2020?`, `${REV_HI} 2019 से 2020 तक A की प्रतिशत वृद्धि कितनी थी?`, pc(((135 - 120) / 120) * 100), ['10%', '15%', '20%'],
    'Increase = 135 − 120 = 15. Growth = 15 ÷ 120 × 100 = 12.5%.', 'वृद्धि = 135 − 120 = 15। प्रतिशत = 15 ÷ 120 × 100 = 12.5%।'),
  Q(DI, 'easy', `${REV_EN} In which year was A's revenue the highest?`, `${REV_HI} किस वर्ष A का राजस्व सबसे अधिक था?`, s(YEARS[REV.A.indexOf(Math.max(...REV.A))]), ['2019', '2020', '2021'],
    'A earned 120, 135, 162 and 180. The highest, 180, is in 2022.', 'A की कमाई 120, 135, 162 और 180 रही। सबसे अधिक 180, 2022 में।'),
  Q(DI, 'easy', `${REV_EN} What is the ratio of A's revenue to B's revenue in 2019?`, `${REV_HI} 2019 में A के राजस्व और B के राजस्व का अनुपात क्या है?`, '4 : 5', ['5 : 4', '3 : 4', '6 : 7'],
    '120 : 150 = 4 : 5 (divide both by 30).', '120 : 150 = 4 : 5 (दोनों को 30 से भाग दें)।'),

  Q(DI, 'medium', `${RES_EN} How many candidates passed in 2018?`, `${RES_HI} 2018 में कितने परीक्षार्थी उत्तीर्ण हुए?`, s(PASSED[0]), ['70', '130', '120'],
    '70% of 200 = 140.', '200 का 70% = 140।'),
  Q(DI, 'medium', `${RES_EN} In which year did the greatest number of candidates pass?`, `${RES_HI} किस वर्ष सबसे अधिक परीक्षार्थी उत्तीर्ण हुए?`, s(2018 + PASSED.indexOf(Math.max(...PASSED))), ['2019', '2020', '2021'],
    'Passed: 140, 200, 180, 200, 300. The most is 300 in 2022.', 'उत्तीर्ण: 140, 200, 180, 200, 300। सबसे अधिक 300, 2022 में।'),
  Q(DI, 'medium', `${RES_EN} By what percentage did the number of candidates rise from 2018 to 2020?`, `${RES_HI} 2018 से 2020 तक परीक्षार्थियों की संख्या कितने प्रतिशत बढ़ी?`, pc(((300 - 200) / 200) * 100), ['30%', '40%', '100%'],
    'Rise = 300 − 200 = 100. 100 ÷ 200 × 100 = 50%.', 'वृद्धि = 300 − 200 = 100। 100 ÷ 200 × 100 = 50%।'),
  Q(DI, 'medium', `${RES_EN} How many candidates failed in 2020?`, `${RES_HI} 2020 में कितने परीक्षार्थी अनुत्तीर्ण हुए?`, s(CAND[2] - PASSED[2]), ['60', '180', '100'],
    '40% of 300 failed (since 60% passed): 120.', '300 के 40% अनुत्तीर्ण हुए (क्योंकि 60% उत्तीर्ण हुए): 120।'),
  Q(DI, 'medium', `${RES_EN} What is the average number of candidates per year?`, `${RES_HI} प्रति वर्ष परीक्षार्थियों की औसत संख्या क्या है?`, s(sum(CAND) / 5), ['250', '300', '260'],
    'Total = 200 + 250 + 300 + 250 + 400 = 1400. Average = 1400 ÷ 5 = 280.', 'कुल = 200 + 250 + 300 + 250 + 400 = 1400। औसत = 1400 ÷ 5 = 280।'),
  Q(DI, 'medium', `${RES_EN} In 2019, what is the ratio of passed to failed candidates?`, `${RES_HI} 2019 में उत्तीर्ण और अनुत्तीर्ण परीक्षार्थियों का अनुपात क्या है?`, '4 : 1', ['3 : 1', '2 : 1', '5 : 1'],
    'Passed = 80% of 250 = 200. Failed = 50. Ratio 200 : 50 = 4 : 1.', 'उत्तीर्ण = 250 का 80% = 200। अनुत्तीर्ण = 50। अनुपात 200 : 50 = 4 : 1।'),
  Q(DI, 'medium', `${RES_EN} How many candidates passed in 2018 and 2019 together?`, `${RES_HI} 2018 और 2019 में मिलाकर कितने परीक्षार्थी उत्तीर्ण हुए?`, s(PASSED[0] + PASSED[1]), ['320', '360', '380'],
    '2018: 140. 2019: 80% of 250 = 200. Together 340.', '2018: 140। 2019: 250 का 80% = 200। कुल 340।'),

  (() => {
    const g = [1, 2, 3].map((i) => ((REV.A[i] - REV.A[i - 1]) / REV.A[i - 1]) * 100);
    const best = g.indexOf(Math.max(...g));
    const ans = yr(YEARS[best], YEARS[best + 1]);
    const all3 = [yr(2019, 2020), yr(2020, 2021), yr(2021, 2022)];
    return Q(DI, 'hard', `${REV_EN} Between which two consecutive years was A's percentage growth the highest?`, `${REV_HI} किन दो क्रमागत वर्षों के बीच A की प्रतिशत वृद्धि सबसे अधिक थी?`, ans, all3.filter((x) => x[0] !== ans[0]).concat([['All growths were equal', 'सभी वृद्धियाँ बराबर थीं']]),
      'Growth: 2019–20: 15 ÷ 120 = 12.5%. 2020–21: 27 ÷ 135 = 20%. 2021–22: 18 ÷ 162 = 11.1%. The highest is 20%, for 2020 to 2021.', 'वृद्धि: 2019–20: 15 ÷ 120 = 12.5%। 2020–21: 27 ÷ 135 = 20%। 2021–22: 18 ÷ 162 = 11.1%। सबसे अधिक 20%, 2020 से 2021।');
  })(),
  Q(DI, 'hard', `${REV_EN} What was A's average increase in revenue per year from 2019 to 2022?`, `${REV_HI} 2019 से 2022 तक A के राजस्व में प्रति वर्ष औसत वृद्धि कितनी थी?`, cr((REV.A[3] - REV.A[0]) / 3), [cr(15), cr(25), cr(30)],
    'Total rise = 60 over 3 yearly steps. 60 ÷ 3 = ₹20 crore per year.', '3 वार्षिक चरणों में कुल वृद्धि 60। 60 ÷ 3 = ₹20 करोड़ प्रति वर्ष।'),
  Q(DI, 'hard', `${RES_EN} By what percentage was the number who passed in 2022 more than the number who passed in 2019?`, `${RES_HI} 2022 में उत्तीर्ण परीक्षार्थी 2019 के उत्तीर्ण परीक्षार्थियों से कितने प्रतिशत अधिक थे?`, pc(((PASSED[4] - PASSED[1]) / PASSED[1]) * 100), ['40%', '33.33%', '100%'],
    '2022: 75% of 400 = 300. 2019: 80% of 250 = 200. More by 100, so 100 ÷ 200 × 100 = 50%.', '2022: 400 का 75% = 300। 2019: 250 का 80% = 200। अंतर 100, इसलिए 100 ÷ 200 × 100 = 50%।'),
  Q(DI, 'hard', `${REV_EN} In 2022, A's revenue was what percentage of B's revenue?`, `${REV_HI} 2022 में A का राजस्व B के राजस्व का कितना प्रतिशत था?`, pc((REV.A[3] / REV.B[3]) * 100), ['80%', '85%', '95%'],
    '180 ÷ 200 × 100 = 90%.', '180 ÷ 200 × 100 = 90%।'),
  Q(DI, 'hard', `${REV_EN} If B's revenue in 2023 is 12% more than in 2022, what will it be?`, `${REV_HI} यदि 2023 में B का राजस्व 2022 से 12% अधिक हो तो वह कितना होगा?`, cr(REV.B[3] * 1.12), [cr(212), cr(220), cr(240)],
    '12% of 200 = 24. So 200 + 24 = ₹224 crore.', '200 का 12% = 24। इसलिए 200 + 24 = ₹224 करोड़।'),
  Q(DI, 'hard', `${REV_EN} What was the combined revenue of A and B over all four years?`, `${REV_HI} चारों वर्षों में A और B का कुल राजस्व कितना था?`, cr(sum(REV.A) + sum(REV.B)), [cr(1273), cr(1293), cr(1183)],
    'A: 120 + 135 + 162 + 180 = 597. B: 150 + 160 + 176 + 200 = 686. Total 597 + 686 = ₹1283 crore.', 'A: 120 + 135 + 162 + 180 = 597। B: 150 + 160 + 176 + 200 = 686। कुल 597 + 686 = ₹1283 करोड़।'),
];

// ── Chapter 10: Mixed Competitive Aptitude (Capstone) ──
const POP_EN = 'Population of a town (lakh): 2020: 40, 2021: 44, 2022: 55.';
const POP_HI = 'एक कस्बे की जनसंख्या (लाख): 2020: 40, 2021: 44, 2022: 55।';
const R6 = ['P', 'Q', 'R', 'S', 'T', 'U'];

export const RA4_CP = [
  Q(CP, 'easy', 'How many ways can a team of 2 be chosen from 6 players?', '6 खिलाड़ियों में से 2 का दल कितने तरीकों से चुना जा सकता है?', s(C(6, 2)), ['30', '12', '36'],
    '⁶C₂ = (6 × 5) ÷ 2 = 15.', '⁶C₂ = (6 × 5) ÷ 2 = 15।'),
  Q(CP, 'easy', 'A bag has 2 red, 3 green and 5 blue balls. What is the probability of drawing a green ball?', 'एक थैले में 2 लाल, 3 हरी और 5 नीली गेंदें हैं। हरी गेंद निकलने की प्रायिकता क्या है?', fr(3, 10), ['1/3', '3/7', '1/2'],
    '3 green out of 10 balls: 3/10.', '10 गेंदों में 3 हरी: 3/10।'),
  Q(CP, 'easy', 'Find the area of a square of side 11 cm.', '11 सेमी भुजा वाले वर्ग का क्षेत्रफल ज्ञात करें।', [`${11 * 11} cm²`, `${11 * 11} सेमी²`], [['44 cm²', '44 सेमी²'], ['22 cm²', '22 सेमी²'], ['111 cm²', '111 सेमी²']],
    'Area = side × side = 11 × 11 = 121 cm².', 'क्षेत्रफल = भुजा × भुजा = 11 × 11 = 121 सेमी²।'),
  Q(CP, 'easy', 'If 4x + 3 = 27, what is x?', 'यदि 4x + 3 = 27 है तो x क्या है?', s((27 - 3) / 4), ['7', '5', '8'],
    '4x = 27 − 3 = 24, so x = 6.', '4x = 27 − 3 = 24, इसलिए x = 6।'),
  Q(CP, 'easy', 'Daily sales (₹) of a shop: Mon 200, Tue 300, Wed 250, Thu 350. What is the average daily sale?', 'एक दुकान की दैनिक बिक्री (₹): सोम 200, मंगल 300, बुध 250, गुरु 350। औसत दैनिक बिक्री क्या है?', rup((200 + 300 + 250 + 350) / 4), [rup(250), rup(300), rup(1100)],
    'Total = 1100. Average = 1100 ÷ 4 = ₹275.', 'कुल = 1100। औसत = 1100 ÷ 4 = ₹275।'),
  Q(CP, 'easy', 'Six people P, Q, R, S, T and U sit around a circle facing the centre in clockwise order P, Q, R, S, T, U. Who sits opposite R?', 'छह लोग P, Q, R, S, T और U केंद्र की ओर मुँह करके दक्षिणावर्त क्रम P, Q, R, S, T, U में वृत्त में बैठे हैं। R के ठीक सामने कौन बैठा है?', R6[(R6.indexOf('R') + 3) % 6], ['Q', 'S', 'T'],
    'In a circle of 6 the opposite person is 3 seats away. Three places clockwise from R is U.', '6 के वृत्त में सामने वाला 3 स्थान दूर होता है। R से 3 स्थान दक्षिणावर्त U है।'),
  syl('easy', [all('A', 'B'), no('B', 'C')], no('A', 'C'), some('A', 'C'), CP),

  Q(CP, 'medium', 'In how many ways can the letters of the word LETTER be arranged?', 'शब्द LETTER के अक्षरों को कितने तरीकों से सजाया जा सकता है?', s(f(6) / (f(2) * f(2))), ['720', '360', '90'],
    '6 letters with T twice and E twice: 6! ÷ (2! × 2!) = 720 ÷ 4 = 180.', '6 अक्षर, T दो बार और E दो बार: 6! ÷ (2! × 2!) = 720 ÷ 4 = 180।'),
  Q(CP, 'medium', 'Two dice are rolled. What is the probability that the sum is 9?', 'दो पासे फेंके जाते हैं। योग 9 होने की प्रायिकता क्या है?', fr(4, 36), ['1/6', '1/12', '5/36'],
    'Sum 9: (3,6), (4,5), (5,4), (6,3) = 4 of 36 outcomes = 1/9.', 'योग 9: (3,6), (4,5), (5,4), (6,3) = 36 में से 4 = 1/9।'),
  Q(CP, 'medium', 'A water tank is 5 m long, 4 m wide and 3 m deep. How many litres does it hold when full? (1 m³ = 1000 litres)', 'एक पानी की टंकी 5 मी लंबी, 4 मी चौड़ी और 3 मी गहरी है। भरी होने पर उसमें कितने लीटर पानी आएगा? (1 मी³ = 1000 लीटर)', [`${5 * 4 * 3 * 1000} litres`, `${5 * 4 * 3 * 1000} लीटर`], [['6000 litres', '6000 लीटर'], ['12000 litres', '12000 लीटर'], ['600 litres', '600 लीटर']],
    'Volume = 5 × 4 × 3 = 60 m³. In litres: 60 × 1000 = 60000.', 'आयतन = 5 × 4 × 3 = 60 मी³। लीटर में: 60 × 1000 = 60000।'),
  Q(CP, 'medium', 'Anil is twice as old as Bimal. Ten years ago Anil was three times as old as Bimal. How old is Anil now?', 'अनिल की आयु बिमल से दोगुनी है। दस वर्ष पहले अनिल की आयु बिमल की तीन गुनी थी। अनिल की वर्तमान आयु क्या है?', s(40), ['30', '45', '50'],
    'Let Bimal be x, Anil 2x. Ten years ago: 2x − 10 = 3(x − 10), so 2x − 10 = 3x − 30 and x = 20. Anil = 40.', 'बिमल x, अनिल 2x। दस वर्ष पहले: 2x − 10 = 3(x − 10), यानी 2x − 10 = 3x − 30 और x = 20। अनिल = 40।'),
  Q(CP, 'medium', `${POP_EN} What was the percentage growth from 2021 to 2022?`, `${POP_HI} 2021 से 2022 तक प्रतिशत वृद्धि कितनी थी?`, pc(((55 - 44) / 44) * 100), ['20%', '27.5%', '11%'],
    'Increase = 55 − 44 = 11. 11 ÷ 44 × 100 = 25%.', 'वृद्धि = 55 − 44 = 11। 11 ÷ 44 × 100 = 25%।'),
  Q(CP, 'medium', 'P is taller than Q. R is shorter than Q. S is taller than P. Who is the second tallest?', 'P, Q से लंबा है। R, Q से छोटा है। S, P से लंबा है। लंबाई में दूसरे स्थान पर कौन है?', 'P', ['Q', 'R', 'S'],
    'Order from tallest: S, P, Q, R. The second tallest is P.', 'सबसे लंबे से क्रम: S, P, Q, R। लंबाई में दूसरे स्थान पर P है।'),
  Q(CP, 'medium', 'Statement: "Switch off the fan when you leave the room."\nWhich is an assumption behind this advice?', 'कथन: "कमरे से निकलते समय पंखा बंद कर दें।"\nइस सलाह के पीछे कौन सी धारणा है?', ['A fan running in an empty room wastes electricity', 'खाली कमरे में चलता पंखा बिजली बर्बाद करता है'],
    [['Fans break if used too long', 'पंखे अधिक चलाने से खराब हो जाते हैं'], ['Nobody enjoys a breeze', 'किसी को हवा अच्छी नहीं लगती'], ['The room will get hotter', 'कमरा और गर्म हो जाएगा']],
    'The advice only makes sense if the running fan is wasting power when nobody is there.', 'यह सलाह तभी सही है जब किसी के न होने पर चलता पंखा बिजली बर्बाद करे।'),

  syl('hard', [some('A', 'B'), all('B', 'C'), no('C', 'D')], someNot('A', 'D'), no('A', 'B'), CP),
  Q(CP, 'hard', 'A committee of 4 is chosen from 5 boys and 4 girls with exactly 2 girls. How many committees are possible?', '5 लड़कों और 4 लड़कियों में से ठीक 2 लड़कियों वाली 4 सदस्यों की समिति कितने तरीकों से बन सकती है?', s(C(4, 2) * C(5, 2)), ['90', '120', '30'],
    'Girls: ⁴C₂ = 6. Boys: ⁵C₂ = 10. Multiply: 6 × 10 = 60.', 'लड़कियाँ: ⁴C₂ = 6। लड़के: ⁵C₂ = 10। गुणा: 6 × 10 = 60।'),
  Q(CP, 'hard', 'Two cards are drawn one after another without replacement from a pack of 52. What is the probability that both are aces?', '52 पत्तों की गड्डी से बिना वापस रखे एक के बाद एक दो पत्ते निकाले जाते हैं। दोनों के इक्का होने की प्रायिकता क्या है?', fr(4 * 3, 52 * 51), ['1/169', '1/13', '1/26'],
    '(4/52) × (3/51) = 12/2652 = 1/221.', '(4/52) × (3/51) = 12/2652 = 1/221।'),
  Q(CP, 'hard', 'A circular park of radius 21 m has a 7 m wide path all around it, outside the park. Find the area of the path. (Take π = 22/7)', '21 मी त्रिज्या वाले एक गोल पार्क के बाहर चारों ओर 7 मी चौड़ा रास्ता है। रास्ते का क्षेत्रफल ज्ञात करें। (π = 22/7 लें)', [`${r2((22 / 7) * (28 * 28 - 21 * 21))} m²`, `${r2((22 / 7) * (28 * 28 - 21 * 21))} मी²`], [['1386 m²', '1386 मी²'], ['924 m²', '924 मी²'], ['2464 m²', '2464 मी²']],
    'Outer radius = 21 + 7 = 28 m. Path = π(28² − 21²) = 22/7 × (784 − 441) = 22/7 × 343 = 1078 m².', 'बाहरी त्रिज्या = 21 + 7 = 28 मी। रास्ता = π(28² − 21²) = 22/7 × (784 − 441) = 22/7 × 343 = 1078 मी²।'),
  Q(CP, 'hard', 'A number is increased by 20% and then the result is decreased by 20%. The final value is 480. What was the original number?', 'एक संख्या में 20% की वृद्धि की जाती है और फिर परिणाम में 20% की कमी की जाती है। अंतिम मान 480 है। मूल संख्या क्या थी?', s(500), ['480', '520', '450'],
    'Net factor = 1.2 × 0.8 = 0.96. So original × 0.96 = 480 and original = 480 ÷ 0.96 = 500.', 'कुल गुणक = 1.2 × 0.8 = 0.96। इसलिए मूल × 0.96 = 480 और मूल = 480 ÷ 0.96 = 500।'),
  Q(CP, 'hard', '4 men and 4 women sit around a round table so that men and women alternate. In how many ways can they sit?', '4 पुरुष और 4 महिलाएँ एक गोल मेज़ पर इस तरह बैठते हैं कि पुरुष और महिलाएँ बारी-बारी से हों। कितने तरीके हैं?', s(f(3) * f(4)), ['576', '24', '288'],
    'Seat the 4 men around the table: (4 − 1)! = 6. The 4 women fill the 4 gaps in 4! = 24 ways. Total 6 × 24 = 144.', 'पहले 4 पुरुषों को बैठाएँ: (4 − 1)! = 6। 4 महिलाएँ 4 खाली जगहों में 4! = 24 तरीकों से बैठती हैं। कुल 6 × 24 = 144।'),
];
