// Level 4 questions, chapters 3, 4, 8 and 9: Permutation & Combination, Probability,
// Mensuration, Algebra-Based Reasoning. 20 per chapter, bilingual. Answers are computed
// in code so they can never drift from the working shown in the explanation.
import { mkQ, gcd } from './ra3Helpers.js';

const PC = 'permutation-combination-l4';
const PR = 'probability-l4';
const ME = 'mensuration-l4';
const AL = 'algebra-reasoning-l4';

const Q = (ch, d, pEn, pHi, a, w, eEn, eHi) => mkQ(ch, d, [pEn, pHi], a, w, [eEn, eHi]);
const s = (n) => String(n);
const f = (n) => (n <= 1 ? 1 : n * f(n - 1));
const P = (n, r) => f(n) / f(n - r);
const C = (n, r) => f(n) / (f(r) * f(n - r));
const fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
const r2 = (n) => Math.round(n * 100) / 100;
const PI = 22 / 7;

// ── Chapter 3: Permutation & Combination (Basics) ──
export const RA4_PC = [
  Q(PC, 'easy', 'What is the value of 5! ?', '5! का मान क्या है?', s(f(5)), ['25', '60', '720'],
    '5! = 5 × 4 × 3 × 2 × 1 = 120.', '5! = 5 × 4 × 3 × 2 × 1 = 120।'),
  Q(PC, 'easy', 'How many 3-digit numbers can be made from the digits 1, 2, 3, 4 if no digit repeats?', 'अंक 1, 2, 3, 4 से, बिना दोहराए, 3 अंकों की कितनी संख्याएँ बन सकती हैं?', s(P(4, 3)), ['12', '64', '36'],
    'Order matters: 4 choices × 3 choices × 2 choices = 24.', 'क्रम मायने रखता है: 4 × 3 × 2 = 24।'),
  Q(PC, 'easy', 'What is the value of ⁵C₂ (choosing 2 from 5)?', '⁵C₂ (5 में से 2 चुनना) का मान क्या है?', s(C(5, 2)), ['20', '5', '15'],
    '⁵C₂ = (5 × 4) ÷ (2 × 1) = 10.', '⁵C₂ = (5 × 4) ÷ (2 × 1) = 10।'),
  Q(PC, 'easy', 'In how many ways can 4 different books be arranged on a shelf?', '4 अलग-अलग किताबों को एक अलमारी में कितने तरीकों से रखा जा सकता है?', s(f(4)), ['12', '16', '8'],
    'Arranging 4 different things = 4! = 24.', '4 अलग वस्तुओं को सजाना = 4! = 24।'),
  Q(PC, 'easy', 'In how many ways can a team of 3 be chosen from 6 students?', '6 छात्रों में से 3 का दल कितने तरीकों से चुना जा सकता है?', s(C(6, 3)), ['120', '18', '15'],
    'Order does not matter, so ⁶C₃ = (6 × 5 × 4) ÷ (3 × 2 × 1) = 20.', 'क्रम मायने नहीं रखता, इसलिए ⁶C₃ = (6 × 5 × 4) ÷ (3 × 2 × 1) = 20।'),
  Q(PC, 'easy', 'A menu has 3 starters and 4 main dishes. How many different meals of one starter and one main are possible?', 'एक मेनू में 3 स्टार्टर और 4 मुख्य व्यंजन हैं। एक स्टार्टर और एक मुख्य व्यंजन के कितने अलग भोजन बन सकते हैं?', s(3 * 4), ['7', '24', '16'],
    'Multiply the choices: 3 × 4 = 12.', 'विकल्पों को गुणा करें: 3 × 4 = 12।'),
  Q(PC, 'easy', 'What is the value of ⁸P₂ ?', '⁸P₂ का मान क्या है?', s(P(8, 2)), ['28', '16', '64'],
    '⁸P₂ = 8 × 7 = 56.', '⁸P₂ = 8 × 7 = 56।'),

  Q(PC, 'medium', 'In how many ways can the letters of the word LEVEL be arranged?', 'शब्द LEVEL के अक्षरों को कितने तरीकों से सजाया जा सकता है?', s(f(5) / (f(2) * f(2))), ['120', '60', '15'],
    'There are 5 letters with L twice and E twice: 5! ÷ (2! × 2!) = 120 ÷ 4 = 30.', '5 अक्षर हैं, L दो बार और E दो बार: 5! ÷ (2! × 2!) = 120 ÷ 4 = 30।'),
  Q(PC, 'medium', 'A committee of 2 men and 1 woman is chosen from 5 men and 4 women. How many committees are possible?', '5 पुरुषों और 4 महिलाओं में से 2 पुरुष और 1 महिला की समिति कितने तरीकों से बन सकती है?', s(C(5, 2) * C(4, 1)), ['90', '20', '60'],
    'Men: ⁵C₂ = 10. Women: ⁴C₁ = 4. Both choices happen together, so 10 × 4 = 40.', 'पुरुष: ⁵C₂ = 10। महिला: ⁴C₁ = 4। दोनों चुनाव साथ होते हैं, इसलिए 10 × 4 = 40।'),
  Q(PC, 'medium', 'How many different arrangements can be made from the letters of APPLE?', 'APPLE के अक्षरों से कितनी अलग व्यवस्थाएँ बन सकती हैं?', s(f(5) / f(2)), ['120', '30', '24'],
    '5 letters, P repeats twice: 5! ÷ 2! = 120 ÷ 2 = 60.', '5 अक्षर, P दो बार: 5! ÷ 2! = 120 ÷ 2 = 60।'),
  Q(PC, 'medium', 'In how many ways can 5 people sit around a round table?', '5 लोग एक गोल मेज़ के चारों ओर कितने तरीकों से बैठ सकते हैं?', s(f(4)), ['120', '60', '12'],
    'Fix one person to remove rotations, then arrange the other 4: (5 − 1)! = 24.', 'घुमाव हटाने के लिए एक व्यक्ति को स्थिर करें, बाकी 4 को सजाएँ: (5 − 1)! = 24।'),
  Q(PC, 'medium', 'How many diagonals does a hexagon have?', 'षट्भुज के कितने विकर्ण होते हैं?', s(C(6, 2) - 6), ['15', '12', '6'],
    'Join any 2 of 6 corners: ⁶C₂ = 15 lines. Remove the 6 sides: 15 − 6 = 9 diagonals.', '6 कोनों में से कोई 2 जोड़ें: ⁶C₂ = 15 रेखाएँ। 6 भुजाएँ घटाएँ: 15 − 6 = 9 विकर्ण।'),
  Q(PC, 'medium', 'How many 4-letter arrangements (no letter repeated) can be made from the letters of FIRST?', 'FIRST के अक्षरों से, बिना दोहराए, 4 अक्षरों की कितनी व्यवस्थाएँ बन सकती हैं?', s(P(5, 4)), ['625', '24', '60'],
    'Order matters: ⁵P₄ = 5 × 4 × 3 × 2 = 120.', 'क्रम मायने रखता है: ⁵P₄ = 5 × 4 × 3 × 2 = 120।'),
  Q(PC, 'medium', 'At a party every one of 8 people shakes hands once with every other person. How many handshakes happen?', 'एक पार्टी में 8 लोग हर दूसरे व्यक्ति से एक बार हाथ मिलाते हैं। कुल कितनी बार हाथ मिलाए जाएँगे?', s(C(8, 2)), ['56', '64', '16'],
    'Each handshake is a pair: ⁸C₂ = (8 × 7) ÷ 2 = 28.', 'हर बार हाथ मिलाने में एक जोड़ी होती है: ⁸C₂ = (8 × 7) ÷ 2 = 28।'),

  Q(PC, 'hard', 'In how many ways can the letters of DELHI be arranged so that the vowels E and I are always together?', 'DELHI के अक्षरों को इस तरह कितने तरीकों से सजाया जा सकता है कि स्वर E और I हमेशा साथ रहें?', s(f(4) * f(2)), ['24', '120', '96'],
    'Treat EI as one block: 4 units can be arranged in 4! = 24 ways. Inside the block E and I can swap: × 2 = 48.', 'EI को एक खंड मानें: 4 इकाइयाँ 4! = 24 तरीकों से सजती हैं। खंड के अंदर E और I की अदला-बदली: × 2 = 48।'),
  Q(PC, 'hard', '3 boys and 3 girls sit in a row so that boys and girls alternate. How many ways are there?', '3 लड़के और 3 लड़कियाँ एक पंक्ति में इस तरह बैठते हैं कि लड़के-लड़कियाँ बारी-बारी से हों। कितने तरीके हैं?', s(2 * f(3) * f(3)), ['36', '144', '720'],
    'The row can start with a boy or a girl: 2 patterns. Boys can be arranged in 3! = 6 ways and girls in 3! = 6 ways: 2 × 6 × 6 = 72.', 'पंक्ति लड़के या लड़की से शुरू हो सकती है: 2 प्रारूप। लड़के 3! = 6 तरीकों से और लड़कियाँ 3! = 6 तरीकों से: 2 × 6 × 6 = 72।'),
  Q(PC, 'hard', 'A committee of 3 is chosen from 7 people. In how many ways can it be formed if one particular person must be on it?', '7 लोगों में से 3 की समिति बनानी है। यदि एक विशेष व्यक्ति का होना अनिवार्य है तो कितने तरीके हैं?', s(C(6, 2)), ['35', '20', '21'],
    'That person is fixed. Choose the other 2 from the remaining 6: ⁶C₂ = 15.', 'वह व्यक्ति तय है। बाकी 6 में से 2 चुनें: ⁶C₂ = 15।'),
  Q(PC, 'hard', 'In how many ways can the letters of BANANA be arranged?', 'BANANA के अक्षरों को कितने तरीकों से सजाया जा सकता है?', s(f(6) / (f(3) * f(2))), ['120', '720', '30'],
    '6 letters: A three times, N twice. 6! ÷ (3! × 2!) = 720 ÷ 12 = 60.', '6 अक्षर: A तीन बार, N दो बार। 6! ÷ (3! × 2!) = 720 ÷ 12 = 60।'),
  Q(PC, 'hard', 'How many 4-digit even numbers can be formed from the digits 1, 2, 3, 4, 5 if no digit repeats?', 'अंक 1, 2, 3, 4, 5 से, बिना दोहराए, 4 अंकों की कितनी सम संख्याएँ बन सकती हैं?', s(2 * P(4, 3)), ['24', '60', '96'],
    'The last digit must be 2 or 4: 2 choices. The first three places use the remaining 4 digits: 4 × 3 × 2 = 24. Total 2 × 24 = 48.', 'अंतिम अंक 2 या 4 होना चाहिए: 2 विकल्प। पहले तीन स्थानों में बचे 4 अंक: 4 × 3 × 2 = 24। कुल 2 × 24 = 48।'),
  Q(PC, 'hard', 'In a tournament 5 teams play each other twice (home and away). How many matches are played?', 'एक प्रतियोगिता में 5 टीमें एक-दूसरे से दो बार (घर और बाहर) खेलती हैं। कुल कितने मैच होंगे?', s(2 * C(5, 2)), ['10', '40', '25'],
    'One round: ⁵C₂ = 10 pairs. Each pair plays twice: 2 × 10 = 20.', 'एक दौर में ⁵C₂ = 10 जोड़ियाँ। हर जोड़ी दो बार खेलती है: 2 × 10 = 20।'),
];

// ── Chapter 4: Probability (Basics) ──
export const RA4_PR = [
  Q(PR, 'easy', 'A fair die is rolled once. What is the probability of getting a 4?', 'एक निष्पक्ष पासा एक बार फेंका जाता है। 4 आने की प्रायिकता क्या है?', fr(1, 6), ['1/4', '1/3', '4/6'],
    'One favourable outcome out of 6: 1/6.', '6 में से 1 अनुकूल परिणाम: 1/6।'),
  Q(PR, 'easy', 'A fair coin is tossed once. What is the probability of getting heads?', 'एक निष्पक्ष सिक्का एक बार उछाला जाता है। चित आने की प्रायिकता क्या है?', fr(1, 2), ['1/3', '1/4', '1'],
    '1 favourable outcome out of 2 equally likely outcomes: 1/2.', '2 समान रूप से संभव परिणामों में से 1 अनुकूल: 1/2।'),
  Q(PR, 'easy', 'A die is rolled once. What is the probability of getting an even number?', 'एक पासा एक बार फेंका जाता है। सम संख्या आने की प्रायिकता क्या है?', fr(3, 6), ['1/3', '1/6', '2/3'],
    'Even numbers are 2, 4, 6: 3 out of 6 = 1/2.', 'सम संख्याएँ 2, 4, 6 हैं: 6 में से 3 = 1/2।'),
  Q(PR, 'easy', 'A bag has 3 red and 2 blue balls. One ball is drawn at random. What is the probability that it is red?', 'एक थैले में 3 लाल और 2 नीली गेंदें हैं। एक गेंद यादृच्छया (बिना देखे) निकाली जाती है। उसके लाल होने की प्रायिकता क्या है?', fr(3, 5), ['2/5', '1/3', '3/2'],
    '3 red out of 5 balls: 3/5.', '5 गेंदों में 3 लाल: 3/5।'),
  Q(PR, 'easy', 'One card is drawn from a pack of 52 cards. What is the probability that it is a heart?', '52 पत्तों की गड्डी से एक पत्ता निकाला जाता है। उसके पान (हार्ट) होने की प्रायिकता क्या है?', fr(13, 52), ['1/13', '1/2', '1/52'],
    'There are 13 hearts: 13/52 = 1/4.', '13 पान हैं: 13/52 = 1/4।'),
  Q(PR, 'easy', 'A die is rolled once. What is the probability of getting a number greater than 4?', 'एक पासा एक बार फेंका जाता है। 4 से बड़ी संख्या आने की प्रायिकता क्या है?', fr(2, 6), ['1/6', '1/2', '2/3'],
    'Numbers greater than 4 are 5 and 6: 2 out of 6 = 1/3.', '4 से बड़ी संख्याएँ 5 और 6 हैं: 6 में से 2 = 1/3।'),
  Q(PR, 'easy', 'A month is chosen at random from the 12 months. What is the probability that it has 31 days?', '12 महीनों में से एक महीना यादृच्छया चुना जाता है। उसमें 31 दिन होने की प्रायिकता क्या है?', fr(7, 12), ['1/2', '5/12', '2/3'],
    'Seven months have 31 days (Jan, Mar, May, Jul, Aug, Oct, Dec): 7/12.', 'सात महीनों में 31 दिन होते हैं (जनवरी, मार्च, मई, जुलाई, अगस्त, अक्टूबर, दिसंबर): 7/12।'),

  Q(PR, 'medium', 'Two fair coins are tossed. What is the probability of getting two heads?', 'दो निष्पक्ष सिक्के उछाले जाते हैं। दोनों पर चित आने की प्रायिकता क्या है?', fr(1, 4), ['1/2', '1/3', '3/4'],
    'Outcomes: HH, HT, TH, TT. Only HH works: 1/4.', 'परिणाम (H = चित, T = पट): HH, HT, TH, TT। केवल HH अनुकूल है: 1/4।'),
  Q(PR, 'medium', 'Two dice are rolled. What is the probability that the sum is 7?', 'दो पासे फेंके जाते हैं। योग 7 होने की प्रायिकता क्या है?', fr(6, 36), ['1/12', '1/9', '7/36'],
    'There are 36 outcomes. Sum 7 comes from (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6/36 = 1/6.', 'कुल 36 परिणाम हैं। योग 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6/36 = 1/6।'),
  Q(PR, 'medium', 'A bag has 4 red, 3 green and 3 blue balls. What is the probability that a ball drawn is not red?', 'एक थैले में 4 लाल, 3 हरी और 3 नीली गेंदें हैं। निकाली गई गेंद के लाल न होने की प्रायिकता क्या है?', fr(6, 10), ['2/5', '3/10', '4/6'],
    'Not red = 3 green + 3 blue = 6 out of 10: 6/10 = 3/5.', 'लाल नहीं = 3 हरी + 3 नीली = 10 में से 6: 6/10 = 3/5।'),
  Q(PR, 'medium', 'One card is drawn from 52 cards. What is the probability that it is a king or a queen?', '52 पत्तों में से एक पत्ता निकाला जाता है। उसके बादशाह या बेगम होने की प्रायिकता क्या है?', fr(8, 52), ['1/13', '4/13', '1/26'],
    '4 kings + 4 queens = 8 cards: 8/52 = 2/13.', '4 बादशाह + 4 बेगम = 8 पत्ते: 8/52 = 2/13।'),
  Q(PR, 'medium', 'A coin is tossed twice. What is the probability of getting at least one head?', 'एक सिक्का दो बार उछाला जाता है। कम से कम एक बार चित आने की प्रायिकता क्या है?', fr(3, 4), ['1/2', '1/4', '2/3'],
    'Only TT has no head. So 1 − 1/4 = 3/4.', 'केवल TT (दोनों बार पट) में चित नहीं है। इसलिए 1 − 1/4 = 3/4।'),
  Q(PR, 'medium', 'A number is picked at random from 1 to 20. What is the probability that it is prime?', '1 से 20 में से एक संख्या यादृच्छया चुनी जाती है। उसके अभाज्य होने की प्रायिकता क्या है?', fr(8, 20), ['1/2', '3/10', '9/20'],
    'Primes up to 20: 2, 3, 5, 7, 11, 13, 17, 19 = 8 numbers. 8/20 = 2/5.', '20 तक अभाज्य: 2, 3, 5, 7, 11, 13, 17, 19 = 8 संख्याएँ। 8/20 = 2/5।'),
  Q(PR, 'medium', 'Two dice are rolled. What is the probability that both show even numbers?', 'दो पासे फेंके जाते हैं। दोनों पर सम संख्या आने की प्रायिकता क्या है?', fr(9, 36), ['1/2', '1/3', '1/6'],
    'Each die shows even with 3 of 6 outcomes: 3 × 3 = 9 out of 36 = 1/4.', 'हर पासे पर सम के 6 में से 3 परिणाम: 3 × 3 = 36 में से 9 = 1/4।'),

  Q(PR, 'hard', 'A bag has 5 red and 3 blue balls. Two balls are drawn one after another without replacement. What is the probability that both are red?', 'एक थैले में 5 लाल और 3 नीली गेंदें हैं। बिना वापस रखे एक के बाद एक दो गेंदें निकाली जाती हैं। दोनों के लाल होने की प्रायिकता क्या है?', fr(5 * 4, 8 * 7), ['25/64', '5/8', '3/14'],
    'First red: 5/8. Then 4 red remain among 7: 4/7. Multiply: (5/8) × (4/7) = 20/56 = 5/14.', 'पहली लाल: 5/8। फिर 7 में 4 लाल बचती हैं: 4/7। गुणा: (5/8) × (4/7) = 20/56 = 5/14।'),
  Q(PR, 'hard', 'Three fair coins are tossed. What is the probability of getting exactly two heads?', 'तीन निष्पक्ष सिक्के उछाले जाते हैं। ठीक दो चित आने की प्रायिकता क्या है?', fr(3, 8), ['1/4', '1/2', '1/8'],
    'There are 8 outcomes. Exactly two heads: HHT, HTH, THH = 3. So 3/8.', 'कुल 8 परिणाम हैं। ठीक दो चित (H = चित, T = पट): HHT, HTH, THH = 3। इसलिए 3/8।'),
  Q(PR, 'hard', 'Two dice are rolled. What is the probability that the sum is less than 5?', 'दो पासे फेंके जाते हैं। योग 5 से कम होने की प्रायिकता क्या है?', fr(6, 36), ['1/9', '1/4', '5/36'],
    'Sums 2, 3, 4: (1,1), (1,2), (2,1), (1,3), (3,1), (2,2) = 6 outcomes out of 36 = 1/6.', 'योग 2, 3, 4: (1,1), (1,2), (2,1), (1,3), (3,1), (2,2) = 36 में से 6 = 1/6।'),
  Q(PR, 'hard', 'A number is picked at random from 1 to 50. What is the probability that it is a multiple of 6 or of 8?', '1 से 50 में से एक संख्या यादृच्छया चुनी जाती है। उसके 6 या 8 का गुणज होने की प्रायिकता क्या है?', fr(12, 50), ['7/25', '14/50', '1/4'],
    'Multiples of 6: 8 numbers. Multiples of 8: 6 numbers. Multiples of both (24, 48) are counted twice: 2. Total = 8 + 6 − 2 = 12. So 12/50 = 6/25.', '6 के गुणज: 8 संख्याएँ। 8 के गुणज: 6 संख्याएँ। दोनों के गुणज (24, 48) दो बार गिने गए: 2। कुल = 8 + 6 − 2 = 12। इसलिए 12/50 = 6/25।'),
  Q(PR, 'hard', 'A bag has 6 white and 4 black balls. Two balls are drawn without replacement. What is the probability that they are of different colours?', 'एक थैले में 6 सफेद और 4 काली गेंदें हैं। बिना वापस रखे दो गेंदें निकाली जाती हैं। उनके अलग-अलग रंग के होने की प्रायिकता क्या है?', fr(2 * 6 * 4, 10 * 9), ['12/25', '24/100', '2/5'],
    'White then black: (6/10) × (4/9) = 24/90. Black then white is the same, 24/90. Add: 48/90 = 8/15.', 'पहले सफेद फिर काली: (6/10) × (4/9) = 24/90। पहले काली फिर सफेद भी 24/90। जोड़ें: 48/90 = 8/15।'),
  Q(PR, 'hard', 'A family has 3 children. Assuming a boy or a girl is equally likely each time, what is the probability that there is at least one girl?', 'एक परिवार में 3 बच्चे हैं। हर बार लड़का या लड़की होना समान रूप से संभव मानें, तो कम से कम एक लड़की होने की प्रायिकता क्या है?', fr(7, 8), ['3/4', '1/2', '5/8'],
    'Only BBB has no girl, with probability 1/8. So at least one girl = 1 − 1/8 = 7/8.', 'केवल तीनों लड़के (BBB) वाली स्थिति में कोई लड़की नहीं है, प्रायिकता 1/8। इसलिए कम से कम एक लड़की = 1 − 1/8 = 7/8।'),
];

// ── Chapter 8: Mensuration (Applied). Take π = 22/7 wherever a circle appears. ──
const u = (n, en, hi) => [`${r2(n)} ${en}`, `${r2(n)} ${hi}`];
const cm2 = (n) => u(n, 'cm²', 'सेमी²');
const cm3 = (n) => u(n, 'cm³', 'सेमी³');
const cmL = (n) => u(n, 'cm', 'सेमी');
const m2 = (n) => u(n, 'm²', 'मी²');
const rup = (n) => [`₹${r2(n)}`, `₹${r2(n)}`];
const PIN = ' (Take π = 22/7)';
const PIH = ' (π = 22/7 लें)';

export const RA4_ME = [
  Q(ME, 'easy', 'Find the area of a rectangle 12 cm long and 8 cm wide.', '12 सेमी लंबे और 8 सेमी चौड़े आयत का क्षेत्रफल ज्ञात करें।', cm2(12 * 8), [cm2(40), cm2(20), cm2(48)],
    'Area = length × width = 12 × 8 = 96 cm².', 'क्षेत्रफल = लंबाई × चौड़ाई = 12 × 8 = 96 सेमी²।'),
  Q(ME, 'easy', 'What is the perimeter of a square of side 9 cm?', '9 सेमी भुजा वाले वर्ग का परिमाप क्या है?', cmL(4 * 9), [cmL(81), cmL(18), cmL(27)],
    'Perimeter = 4 × side = 4 × 9 = 36 cm.', 'परिमाप = 4 × भुजा = 4 × 9 = 36 सेमी।'),
  Q(ME, 'easy', 'Find the area of a triangle with base 10 cm and height 6 cm.', 'आधार 10 सेमी और ऊँचाई 6 सेमी वाले त्रिभुज का क्षेत्रफल ज्ञात करें।', cm2(0.5 * 10 * 6), [cm2(60), cm2(16), cm2(15)],
    'Area = ½ × base × height = ½ × 10 × 6 = 30 cm².', 'क्षेत्रफल = ½ × आधार × ऊँचाई = ½ × 10 × 6 = 30 सेमी²।'),
  Q(ME, 'easy', `Find the circumference of a circle of radius 7 cm.${PIN}`, `7 सेमी त्रिज्या वाले वृत्त की परिधि ज्ञात करें।${PIH}`, cmL(2 * PI * 7), [cmL(22), cmL(154), cmL(49)],
    'Circumference = 2πr = 2 × 22/7 × 7 = 44 cm.', 'परिधि = 2πr = 2 × 22/7 × 7 = 44 सेमी।'),
  Q(ME, 'easy', `Find the area of a circle of radius 7 cm.${PIN}`, `7 सेमी त्रिज्या वाले वृत्त का क्षेत्रफल ज्ञात करें।${PIH}`, cm2(PI * 49), [cm2(44), cm2(308), cm2(49)],
    'Area = πr² = 22/7 × 7 × 7 = 154 cm².', 'क्षेत्रफल = πr² = 22/7 × 7 × 7 = 154 सेमी²।'),
  Q(ME, 'easy', 'What is the volume of a cube of side 5 cm?', '5 सेमी भुजा वाले घन का आयतन क्या है?', cm3(125), [cm3(25), cm3(150), cm3(15)],
    'Volume = side³ = 5 × 5 × 5 = 125 cm³.', 'आयतन = भुजा³ = 5 × 5 × 5 = 125 सेमी³।'),
  Q(ME, 'easy', 'Find the perimeter of a rectangle 15 cm long and 10 cm wide.', '15 सेमी लंबे और 10 सेमी चौड़े आयत का परिमाप ज्ञात करें।', cmL(2 * (15 + 10)), [cmL(150), cmL(25), cmL(75)],
    'Perimeter = 2 × (length + width) = 2 × 25 = 50 cm.', 'परिमाप = 2 × (लंबाई + चौड़ाई) = 2 × 25 = 50 सेमी।'),

  Q(ME, 'medium', 'Find the volume of a cuboid 10 cm long, 6 cm wide and 4 cm high.', '10 सेमी लंबे, 6 सेमी चौड़े और 4 सेमी ऊँचे घनाभ का आयतन ज्ञात करें।', cm3(10 * 6 * 4), [cm3(200), cm3(120), cm3(24)],
    'Volume = length × width × height = 10 × 6 × 4 = 240 cm³.', 'आयतन = लंबाई × चौड़ाई × ऊँचाई = 10 × 6 × 4 = 240 सेमी³।'),
  Q(ME, 'medium', `Find the area of a circle of diameter 28 cm.${PIN}`, `28 सेमी व्यास वाले वृत्त का क्षेत्रफल ज्ञात करें।${PIH}`, cm2(PI * 14 * 14), [cm2(88), cm2(308), cm2(2464)],
    'Radius = 28 ÷ 2 = 14 cm. Area = 22/7 × 14 × 14 = 616 cm².', 'त्रिज्या = 28 ÷ 2 = 14 सेमी। क्षेत्रफल = 22/7 × 14 × 14 = 616 सेमी²।'),
  Q(ME, 'medium', 'Find the total surface area of a cube of side 6 cm.', '6 सेमी भुजा वाले घन का कुल पृष्ठीय क्षेत्रफल ज्ञात करें।', cm2(6 * 36), [cm2(36), cm2(144), cm2(72)],
    'A cube has 6 equal faces. Total = 6 × side² = 6 × 36 = 216 cm².', 'घन के 6 बराबर फलक होते हैं। कुल = 6 × भुजा² = 6 × 36 = 216 सेमी²।'),
  Q(ME, 'medium', `Find the volume of a cylinder of radius 7 cm and height 10 cm.${PIN}`, `7 सेमी त्रिज्या और 10 सेमी ऊँचाई वाले बेलन का आयतन ज्ञात करें।${PIH}`, cm3(PI * 49 * 10), [cm3(154), cm3(440), cm3(3080)],
    'Volume = πr²h = 22/7 × 7 × 7 × 10 = 1540 cm³.', 'आयतन = πr²h = 22/7 × 7 × 7 × 10 = 1540 सेमी³।'),
  Q(ME, 'medium', 'Find the area of a trapezium whose parallel sides are 12 cm and 8 cm and whose height is 5 cm.', 'उस समलंब का क्षेत्रफल ज्ञात करें जिसकी समानांतर भुजाएँ 12 सेमी और 8 सेमी हैं और ऊँचाई 5 सेमी है।', cm2(0.5 * (12 + 8) * 5), [cm2(100), cm2(480), cm2(40)],
    'Area = ½ × (sum of parallel sides) × height = ½ × 20 × 5 = 50 cm².', 'क्षेत्रफल = ½ × (समानांतर भुजाओं का योग) × ऊँचाई = ½ × 20 × 5 = 50 सेमी²।'),
  Q(ME, 'medium', 'Find the length of the diagonal of a rectangle 12 cm long and 16 cm wide.', '12 सेमी लंबे और 16 सेमी चौड़े आयत का विकर्ण ज्ञात करें।', cmL(Math.sqrt(12 * 12 + 16 * 16)), [cmL(28), cmL(24), cmL(18)],
    'Diagonal = √(12² + 16²) = √(144 + 256) = √400 = 20 cm.', 'विकर्ण = √(12² + 16²) = √(144 + 256) = √400 = 20 सेमी।'),
  Q(ME, 'medium', 'A wall 5 m long and 3 m high is painted at ₹20 per m². What is the total cost?', '5 मी लंबी और 3 मी ऊँची दीवार को ₹20 प्रति मी² की दर से रंगा जाता है। कुल लागत क्या है?', rup(5 * 3 * 20), [rup(160), rup(100), rup(600)],
    'Area = 5 × 3 = 15 m². Cost = 15 × 20 = ₹300.', 'क्षेत्रफल = 5 × 3 = 15 मी²। लागत = 15 × 20 = ₹300।'),

  Q(ME, 'hard', `Find the curved surface area of a cylinder of radius 7 cm and height 15 cm.${PIN}`, `7 सेमी त्रिज्या और 15 सेमी ऊँचाई वाले बेलन का वक्र पृष्ठीय क्षेत्रफल ज्ञात करें।${PIH}`, cm2(2 * PI * 7 * 15), [cm2(330), cm2(1540), cm2(2310)],
    'Curved surface area = 2πrh = 2 × 22/7 × 7 × 15 = 660 cm².', 'वक्र पृष्ठीय क्षेत्रफल = 2πrh = 2 × 22/7 × 7 × 15 = 660 सेमी²।'),
  Q(ME, 'hard', `Find the volume of a cone of radius 7 cm and height 6 cm.${PIN}`, `7 सेमी त्रिज्या और 6 सेमी ऊँचाई वाले शंकु का आयतन ज्ञात करें।${PIH}`, cm3((1 / 3) * PI * 49 * 6), [cm3(924), cm3(154), cm3(616)],
    'Volume = ⅓πr²h = ⅓ × 22/7 × 49 × 6 = 308 cm³.', 'आयतन = ⅓πr²h = ⅓ × 22/7 × 49 × 6 = 308 सेमी³।'),
  Q(ME, 'hard', `Find the surface area of a sphere of radius 7 cm.${PIN}`, `7 सेमी त्रिज्या वाले गोले का पृष्ठीय क्षेत्रफल ज्ञात करें।${PIH}`, cm2(4 * PI * 49), [cm2(154), cm2(308), cm2(1437.33)],
    'Surface area = 4πr² = 4 × 22/7 × 49 = 616 cm².', 'पृष्ठीय क्षेत्रफल = 4πr² = 4 × 22/7 × 49 = 616 सेमी²।'),
  Q(ME, 'hard', 'The length of a rectangle is increased by 20% and its width is decreased by 20%. What happens to its area?', 'एक आयत की लंबाई 20% बढ़ाई जाती है और चौड़ाई 20% घटाई जाती है। उसके क्षेत्रफल का क्या होगा?', ['Decreases by 4%', '4% की कमी'], [['No change', 'कोई बदलाव नहीं'], ['Increases by 4%', '4% की वृद्धि'], ['Decreases by 2%', '2% की कमी']],
    'New area = 1.2 × 0.8 = 0.96 of the old area, so it falls by 4%.', 'नया क्षेत्रफल = 1.2 × 0.8 = पुराने का 0.96, इसलिए 4% घटता है।'),
  Q(ME, 'hard', 'If the edge of a cube is doubled, how many times does its volume grow?', 'यदि घन की भुजा दोगुनी कर दी जाए तो उसका आयतन कितने गुना हो जाता है?', ['8 times', '8 गुना'], [['2 times', '2 गुना'], ['4 times', '4 गुना'], ['6 times', '6 गुना']],
    'Volume = side³. Doubling the side gives 2³ = 8 times the volume.', 'आयतन = भुजा³। भुजा दोगुनी करने पर 2³ = 8 गुना आयतन।'),
  Q(ME, 'hard', 'A garden is 20 m long and 10 m wide. A path 2 m wide runs inside along all four edges. Find the area of the path.', 'एक बगीचा 20 मी लंबा और 10 मी चौड़ा है। उसके अंदर चारों किनारों पर 2 मी चौड़ा रास्ता है। रास्ते का क्षेत्रफल ज्ञात करें।', m2(20 * 10 - 16 * 6), [m2(96), m2(80), m2(120)],
    'Whole garden = 20 × 10 = 200 m². The inner part is (20 − 4) × (10 − 4) = 16 × 6 = 96 m². Path = 200 − 96 = 104 m².', 'पूरा बगीचा = 20 × 10 = 200 मी²। भीतरी भाग = (20 − 4) × (10 − 4) = 16 × 6 = 96 मी²। रास्ता = 200 − 96 = 104 मी²।'),
];

// ── Chapter 9: Algebra-Based Reasoning ──
export const RA4_AL = [
  Q(AL, 'easy', 'I think of a number, add 7 and get 19. What is the number?', 'मैं एक संख्या सोचता हूँ, उसमें 7 जोड़ता हूँ और 19 पाता हूँ। संख्या क्या है?', s(19 - 7), ['26', '11', '13'],
    'x + 7 = 19, so x = 19 − 7 = 12.', 'x + 7 = 19, इसलिए x = 19 − 7 = 12।'),
  Q(AL, 'easy', 'Three times a number is 45. What is the number?', 'एक संख्या का तीन गुना 45 है। संख्या क्या है?', s(45 / 3), ['135', '42', '12'],
    '3x = 45, so x = 45 ÷ 3 = 15.', '3x = 45, इसलिए x = 45 ÷ 3 = 15।'),
  Q(AL, 'easy', 'If 2x − 5 = 11, what is x?', 'यदि 2x − 5 = 11 है तो x क्या है?', s((11 + 5) / 2), ['3', '6', '16'],
    'Add 5 to both sides: 2x = 16, so x = 8.', 'दोनों ओर 5 जोड़ें: 2x = 16, इसलिए x = 8।'),
  Q(AL, 'easy', 'The sum of two numbers is 30 and their difference is 8. What is the larger number?', 'दो संख्याओं का योग 30 है और अंतर 8 है। बड़ी संख्या क्या है?', s((30 + 8) / 2), ['22', '11', '15'],
    'Larger = (sum + difference) ÷ 2 = (30 + 8) ÷ 2 = 19.', 'बड़ी संख्या = (योग + अंतर) ÷ 2 = (30 + 8) ÷ 2 = 19।'),
  Q(AL, 'easy', 'The sum of two consecutive integers is 63. What is the smaller one?', 'दो क्रमागत पूर्णांकों का योग 63 है। छोटा पूर्णांक क्या है?', s((63 - 1) / 2), ['32', '30', '21'],
    'Let them be x and x + 1. Then 2x + 1 = 63, so x = 31.', 'मान लें वे x और x + 1 हैं। तब 2x + 1 = 63, इसलिए x = 31।'),
  Q(AL, 'easy', '6 pencils and one eraser costing ₹4 together cost ₹34. What is the price of one pencil?', '6 पेंसिल और ₹4 का एक रबर मिलाकर ₹34 में आते हैं। एक पेंसिल का दाम क्या है?', rup((34 - 4) / 6), [rup(6), rup(4), rup(7)],
    '6 pencils cost 34 − 4 = ₹30. One pencil = 30 ÷ 6 = ₹5.', '6 पेंसिल का दाम 34 − 4 = ₹30। एक पेंसिल = 30 ÷ 6 = ₹5।'),
  Q(AL, 'easy', 'One number is 4 times another and their sum is 45. What is the smaller number?', 'एक संख्या दूसरी की 4 गुनी है और उनका योग 45 है। छोटी संख्या क्या है?', s(45 / 5), ['36', '11', '15'],
    'Let the smaller be x. Then x + 4x = 45, so 5x = 45 and x = 9.', 'छोटी संख्या x मानें। तब x + 4x = 45, यानी 5x = 45 और x = 9।'),

  Q(AL, 'medium', 'A father is 3 times as old as his son. The sum of their ages is 48. How old is the son?', 'पिता की आयु पुत्र की आयु की 3 गुनी है। उनकी आयु का योग 48 है। पुत्र की आयु कितनी है?', s(48 / 4), ['16', '36', '10'],
    'Let the son be x. Then x + 3x = 48, so x = 12.', 'पुत्र की आयु x मानें। तब x + 3x = 48, इसलिए x = 12।'),
  Q(AL, 'medium', 'The perimeter of a rectangle is 36 cm and its length is twice its width. What is the length?', 'एक आयत का परिमाप 36 सेमी है और उसकी लंबाई चौड़ाई की दोगुनी है। लंबाई क्या है?', cmL(12), [cmL(6), cmL(18), cmL(9)],
    'Let width = w, length = 2w. Perimeter = 2(w + 2w) = 6w = 36, so w = 6 and length = 12 cm.', 'चौड़ाई w, लंबाई 2w। परिमाप = 2(w + 2w) = 6w = 36, इसलिए w = 6 और लंबाई = 12 सेमी।'),
  Q(AL, 'medium', 'Solve for x: 5x + 3 = 2x + 18.', 'x के लिए हल करें: 5x + 3 = 2x + 18।', s((18 - 3) / 3), ['7', '3', '6'],
    'Move x terms to one side: 5x − 2x = 18 − 3, so 3x = 15 and x = 5.', 'x वाले पद एक ओर लाएँ: 5x − 2x = 18 − 3, यानी 3x = 15 और x = 5।'),
  Q(AL, 'medium', 'A is 5 years older than B. After 3 years the sum of their ages will be 41. What is B\'s present age?', 'A, B से 5 वर्ष बड़ा है। 3 वर्ष बाद उनकी आयु का योग 41 होगा। B की वर्तमान आयु क्या है?', s(15), ['13', '18', '10'],
    'Let B be x, then A is x + 5. After 3 years: (x + 3) + (x + 8) = 41, so 2x = 30 and x = 15.', 'B की आयु x, तो A की x + 5। 3 वर्ष बाद: (x + 3) + (x + 8) = 41, यानी 2x = 30 और x = 15।'),
  Q(AL, 'medium', 'Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?', 'दो संख्याओं का अनुपात 3 : 5 है और उनका योग 64 है। बड़ी संख्या क्या है?', s((64 / 8) * 5), ['24', '32', '45'],
    'Total parts = 8, so one part = 64 ÷ 8 = 8. Larger = 5 × 8 = 40.', 'कुल भाग = 8, इसलिए एक भाग = 64 ÷ 8 = 8। बड़ी संख्या = 5 × 8 = 40।'),
  Q(AL, 'medium', 'The sum of three consecutive even numbers is 96. What is the smallest?', 'तीन क्रमागत सम संख्याओं का योग 96 है। सबसे छोटी कौन सी है?', s(30), ['32', '28', '34'],
    'Let them be x, x + 2, x + 4. Then 3x + 6 = 96, so x = 30.', 'मान लें वे x, x + 2, x + 4 हैं। तब 3x + 6 = 96, इसलिए x = 30।'),
  Q(AL, 'medium', 'A taxi charges ₹30 fixed plus ₹12 per km. The fare for a trip is ₹150. How many km was the trip?', 'एक टैक्सी ₹30 स्थायी और ₹12 प्रति किमी लेती है। एक यात्रा का किराया ₹150 है। यात्रा कितने किमी की थी?', [`${(150 - 30) / 12} km`, `${(150 - 30) / 12} किमी`], [['12.5 km', '12.5 किमी'], ['15 km', '15 किमी'], ['8 km', '8 किमी']],
    '30 + 12x = 150, so 12x = 120 and x = 10 km.', '30 + 12x = 150, इसलिए 12x = 120 और x = 10 किमी।'),

  Q(AL, 'hard', 'The digits of a two-digit number add up to 11. The number is 27 more than the number formed by reversing its digits. What is the number?', 'दो अंकों की एक संख्या के अंकों का योग 11 है। संख्या अपने अंक उलटने से बनी संख्या से 27 अधिक है। संख्या क्या है?', s(74), ['65', '83', '92'],
    'Let the digits be a and b. a + b = 11. The number minus its reverse is 9(a − b) = 27, so a − b = 3. Then a = 7, b = 4 and the number is 74.', 'अंक a और b मानें। a + b = 11। संख्या − उसका उलटा = 9(a − b) = 27, यानी a − b = 3। तब a = 7, b = 4 और संख्या 74 है।'),
  Q(AL, 'hard', 'Five years ago a father was 4 times as old as his son. Now the sum of their ages is 50. What is the father\'s present age?', 'पाँच वर्ष पहले पिता की आयु पुत्र की 4 गुनी थी। अब उनकी आयु का योग 50 है। पिता की वर्तमान आयु क्या है?', s(37), ['40', '35', '32'],
    'Let the son be S now, father 50 − S. Five years ago: 50 − S − 5 = 4(S − 5), so 45 − S = 4S − 20, 65 = 5S, S = 13. Father = 37.', 'पुत्र की अब आयु S, पिता 50 − S। पाँच वर्ष पहले: 50 − S − 5 = 4(S − 5), यानी 45 − S = 4S − 20, 65 = 5S, S = 13। पिता = 37।'),
  Q(AL, 'hard', '3 pens and 2 notebooks cost ₹70. 1 pen and 2 notebooks cost ₹50. What is the price of one pen?', '3 पेन और 2 कॉपियाँ ₹70 की हैं। 1 पेन और 2 कॉपियाँ ₹50 की हैं। एक पेन का दाम क्या है?', rup(10), [rup(15), rup(20), rup(5)],
    'Subtract the second from the first: 2 pens cost 70 − 50 = ₹20. So one pen is ₹10.', 'पहले में से दूसरा घटाएँ: 2 पेन का दाम 70 − 50 = ₹20। इसलिए एक पेन ₹10 का है।'),
  Q(AL, 'hard', 'Solve for x: (2x + 3) ÷ 5 = 7.', 'x के लिए हल करें: (2x + 3) ÷ 5 = 7।', s(16), ['19', '14', '17'],
    'Multiply both sides by 5: 2x + 3 = 35. Then 2x = 32 and x = 16.', 'दोनों ओर 5 से गुणा करें: 2x + 3 = 35। तब 2x = 32 और x = 16।'),
  Q(AL, 'hard', '₹700 is shared among A, B and C so that A gets twice as much as B and B gets twice as much as C. How much does A get?', '₹700 को A, B और C में इस तरह बाँटा जाता है कि A को B से दोगुना और B को C से दोगुना मिले। A को कितना मिलेगा?', rup(400), [rup(350), rup(300), rup(200)],
    'Let C get x, B 2x, A 4x. Then 7x = 700, so x = 100 and A gets 4 × 100 = ₹400.', 'C को x, B को 2x, A को 4x मानें। तब 7x = 700, इसलिए x = 100 और A को 4 × 100 = ₹400।'),
  Q(AL, 'hard', 'The sum of three numbers is 108. The second is twice the first and the third is 8 more than the second. What is the third number?', 'तीन संख्याओं का योग 108 है। दूसरी पहली की दोगुनी है और तीसरी दूसरी से 8 अधिक है। तीसरी संख्या क्या है?', s(48), ['40', '52', '56'],
    'Let the first be x. Then x + 2x + (2x + 8) = 108, so 5x = 100 and x = 20. Third = 2 × 20 + 8 = 48.', 'पहली x मानें। तब x + 2x + (2x + 8) = 108, यानी 5x = 100 और x = 20। तीसरी = 2 × 20 + 8 = 48।'),
];
