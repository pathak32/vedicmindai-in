// Level 3 questions, chapters 8-9: Data Interpretation (Bar/Pie Basics), Number System.
// 20 questions per chapter, bilingual. Numeric answers are computed in code.
import { mkQ, rs } from './ra3Helpers.js';

const DI = 'data-interpretation-l3';
const NS = 'number-system-l3';

// Bar data: books sold in a week. Pie data: monthly family spending. Table: school strength.
const SOLD = { Mon: 40, Tue: 55, Wed: 65, Thu: 50, Fri: 70 };
const BAR_EN = 'Books sold in a week: Mon 40, Tue 55, Wed 65, Thu 50, Fri 70.';
const BAR_HI = 'एक सप्ताह में बिकी किताबें: सोम 40, मंगल 55, बुध 65, गुरु 50, शुक्र 70।';
const PIE_EN = 'A family spends ₹40000 a month: Rent 30%, Food 25%, School 20%, Savings 15%, Other 10%.';
const PIE_HI = 'एक परिवार महीने में ₹40000 खर्च करता है: किराया 30%, भोजन 25%, स्कूल 20%, बचत 15%, अन्य 10%।';
const TBL_EN = 'Students in three schools, 2021 → 2022: A 400 → 460, B 500 → 550, C 300 → 390.';
const TBL_HI = 'तीन स्कूलों में छात्र, 2021 → 2022: A 400 → 460, B 500 → 550, C 300 → 390।';
const tot = Object.values(SOLD).reduce((a, b) => a + b, 0);

export const RA3_CH8_TO_9 = [
  // ── Chapter 8: Data Interpretation (Bar / Pie basics) ──
  mkQ(DI, 'easy', [`${BAR_EN} How many books were sold on Tuesday and Wednesday together?`, `${BAR_HI} मंगल और बुध को मिलाकर कितनी किताबें बिकीं?`], String(SOLD.Tue + SOLD.Wed), ['110', '125', '105'],
    ['Tuesday 55 + Wednesday 65 = 120.', 'मंगल 55 + बुध 65 = 120।']),
  mkQ(DI, 'easy', [`${BAR_EN} On which day were the most books sold?`, `${BAR_HI} किस दिन सबसे अधिक किताबें बिकीं?`], ['Friday', 'शुक्रवार'], [['Wednesday', 'बुधवार'], ['Monday', 'सोमवार'], ['Thursday', 'गुरुवार']],
    ['Friday has the tallest bar with 70 books.', 'शुक्रवार का बार सबसे ऊँचा है, 70 किताबें।']),
  mkQ(DI, 'easy', [`${BAR_EN} How many more books were sold on Friday than on Monday?`, `${BAR_HI} शुक्रवार को सोमवार से कितनी अधिक किताबें बिकीं?`], String(SOLD.Fri - SOLD.Mon), ['20', '25', '40'],
    ['70 − 40 = 30 more books.', '70 − 40 = 30 अधिक किताबें।']),
  mkQ(DI, 'easy', [`${BAR_EN} What is the average number of books sold per day?`, `${BAR_HI} प्रतिदिन बिकी किताबों का औसत क्या है?`], String(tot / 5), ['54', '58', '60'],
    ['Total = 40 + 55 + 65 + 50 + 70 = 280. Average = 280 ÷ 5 = 56.', 'कुल = 40 + 55 + 65 + 50 + 70 = 280। औसत = 280 ÷ 5 = 56।']),
  mkQ(DI, 'easy', [`${BAR_EN} On which day were the fewest books sold?`, `${BAR_HI} किस दिन सबसे कम किताबें बिकीं?`], ['Monday', 'सोमवार'], [['Tuesday', 'मंगलवार'], ['Thursday', 'गुरुवार'], ['Friday', 'शुक्रवार']],
    ['Monday has the shortest bar with 40 books.', 'सोमवार का बार सबसे छोटा है, 40 किताबें।']),
  mkQ(DI, 'easy', [`${BAR_EN} How many more books were sold on Wednesday than on Thursday?`, `${BAR_HI} बुधवार को गुरुवार से कितनी अधिक किताबें बिकीं?`], String(SOLD.Wed - SOLD.Thu), ['10', '20', '5'],
    ['65 − 50 = 15.', '65 − 50 = 15।']),
  mkQ(DI, 'easy', [`${BAR_EN} How many books were sold on Monday, Thursday and Friday together?`, `${BAR_HI} सोम, गुरु और शुक्र को मिलाकर कितनी किताबें बिकीं?`], String(SOLD.Mon + SOLD.Thu + SOLD.Fri), ['150', '170', '120'],
    ['40 + 50 + 70 = 160.', '40 + 50 + 70 = 160।']),

  mkQ(DI, 'medium', [`${PIE_EN} How much is spent on food?`, `${PIE_HI} भोजन पर कितना खर्च होता है?`], rs(40000 * 0.25), [rs(8000), rs(12000), rs(25000)],
    ['25% of 40000 = ₹10000.', '40000 का 25% = ₹10000।']),
  mkQ(DI, 'medium', [`${PIE_EN} What is the angle of the Rent sector in the pie chart?`, `${PIE_HI} पाई चार्ट में किराए के भाग का कोण क्या है?`], `${0.3 * 360}°`, ['90°', '120°', '72°'],
    ['A full circle is 360°. 30% of 360° = 108°.', 'पूरा वृत्त 360° होता है। 360° का 30% = 108°।']),
  mkQ(DI, 'medium', [`${PIE_EN} How much more is spent on School than on Other?`, `${PIE_HI} स्कूल पर अन्य से कितना अधिक खर्च होता है?`], rs(40000 * 0.2 - 40000 * 0.1), [rs(2000), rs(8000), rs(10000)],
    ['School = 20% = ₹8000, Other = 10% = ₹4000. Difference = ₹4000.', 'स्कूल = 20% = ₹8000, अन्य = 10% = ₹4000। अंतर = ₹4000।']),
  mkQ(DI, 'medium', [`${PIE_EN} What is the angle of the Savings sector?`, `${PIE_HI} बचत के भाग का कोण क्या है?`], `${0.15 * 360}°`, ['45°', '60°', '36°'],
    ['15% of 360° = 54°.', '360° का 15% = 54°।']),
  mkQ(DI, 'medium', [`${PIE_EN} What percent of the spending goes to Food and Rent together?`, `${PIE_HI} भोजन और किराए पर मिलाकर खर्च का कितना प्रतिशत जाता है?`], '55%', ['45%', '50%', '60%'],
    ['25% + 30% = 55%.', '25% + 30% = 55%।']),
  mkQ(DI, 'medium', [`${PIE_EN} How much is spent on Rent and Savings together?`, `${PIE_HI} किराए और बचत पर मिलाकर कितना खर्च होता है?`], rs(40000 * 0.45), [rs(12000), rs(16000), rs(20000)],
    ['30% + 15% = 45%. 45% of 40000 = ₹18000.', '30% + 15% = 45%। 40000 का 45% = ₹18000।']),
  mkQ(DI, 'medium', [`${PIE_EN} What is the ratio of Rent to Savings?`, `${PIE_HI} किराए और बचत का अनुपात क्या है?`], '2 : 1', ['3 : 2', '1 : 2', '3 : 1'],
    ['30% : 15% = 2 : 1.', '30% : 15% = 2 : 1।']),

  mkQ(DI, 'hard', [`${TBL_EN} What is the percentage increase in School A?`, `${TBL_HI} स्कूल A में प्रतिशत वृद्धि कितनी है?`], `${((460 - 400) / 400) * 100}%`, ['10%', '12%', '20%'],
    ['Increase = 60. Percent = 60 ÷ 400 × 100 = 15%.', 'वृद्धि = 60। प्रतिशत = 60 ÷ 400 × 100 = 15%।']),
  mkQ(DI, 'hard', [`${TBL_EN} What is the percentage increase in School B?`, `${TBL_HI} स्कूल B में प्रतिशत वृद्धि कितनी है?`], `${((550 - 500) / 500) * 100}%`, ['5%', '15%', '50%'],
    ['Increase = 50. Percent = 50 ÷ 500 × 100 = 10%.', 'वृद्धि = 50। प्रतिशत = 50 ÷ 500 × 100 = 10%।']),
  mkQ(DI, 'hard', [`${TBL_EN} What is the percentage increase in School C?`, `${TBL_HI} स्कूल C में प्रतिशत वृद्धि कितनी है?`], `${((390 - 300) / 300) * 100}%`, ['9%', '25%', '90%'],
    ['Increase = 90. Percent = 90 ÷ 300 × 100 = 30%.', 'वृद्धि = 90। प्रतिशत = 90 ÷ 300 × 100 = 30%।']),
  mkQ(DI, 'hard', [`${TBL_EN} Which school had the highest percentage increase?`, `${TBL_HI} किस स्कूल में प्रतिशत वृद्धि सबसे अधिक रही?`], ['School C', 'स्कूल C'], [['School A', 'स्कूल A'], ['School B', 'स्कूल B'], ['All equal', 'सब बराबर']],
    ['A rose 15%, B rose 10% and C rose 30%. School C has the highest, even though B added more students than A.', 'A में 15%, B में 10% और C में 30% वृद्धि हुई। सबसे अधिक C में है।']),
  mkQ(DI, 'hard', [`${TBL_EN} By how many students did the total strength of the three schools increase?`, `${TBL_HI} तीनों स्कूलों की कुल छात्र संख्या में कितनी वृद्धि हुई?`], String(60 + 50 + 90), ['150', '180', '1400'],
    ['Increases: 60 + 50 + 90 = 200 students.', 'वृद्धि: 60 + 50 + 90 = 200 छात्र।']),
  mkQ(DI, 'hard', [`${TBL_EN} What is the percentage increase in the total strength of the three schools?`, `${TBL_HI} तीनों स्कूलों की कुल संख्या में प्रतिशत वृद्धि कितनी है?`], `${Math.round((200 / 1200) * 10000) / 100}%`, ['15%', '20%', '14.29%'],
    ['2021 total = 1200 and the increase is 200. Percent = 200 ÷ 1200 × 100 = 16.67%. It is not the average of 15, 10 and 30.', '2021 का कुल = 1200 और वृद्धि 200। प्रतिशत = 200 ÷ 1200 × 100 = 16.67%। यह 15, 10 और 30 का औसत नहीं है।']),

  // ── Chapter 9: Number System (Divisibility, Remainders) ──
  mkQ(NS, 'easy', ['Which of these numbers is divisible by 3?', 'इनमें से कौन सी संख्या 3 से विभाज्य है?'], '231', ['124', '457', '811'],
    ['A number is divisible by 3 if its digit sum is. 2 + 3 + 1 = 6, so 231 works.', 'यदि अंकों का योग 3 से विभाज्य हो तो संख्या भी होती है। 2 + 3 + 1 = 6, अतः 231।']),
  mkQ(NS, 'easy', ['What is the remainder when 47 is divided by 5?', '47 को 5 से भाग देने पर शेषफल क्या होगा?'], String(47 % 5), ['3', '9', '0'],
    ['47 = 5 × 9 + 2, so the remainder is 2.', '47 = 5 × 9 + 2, इसलिए शेषफल 2 है।']),
  mkQ(NS, 'easy', ['Which of these numbers is divisible by 4?', 'इनमें से कौन सी संख्या 4 से विभाज्य है?'], '1324', ['1322', '1326', '1330'],
    ['A number is divisible by 4 if its last two digits are. 24 ÷ 4 = 6, so 1324 works.', 'यदि अंतिम दो अंक 4 से विभाज्य हों तो संख्या भी होती है। 24 ÷ 4 = 6, अतः 1324।']),
  mkQ(NS, 'easy', ['What is the largest prime number below 20?', '20 से छोटी सबसे बड़ी अभाज्य संख्या कौन सी है?'], '19', ['17', '18', '15'],
    ['19 has no divisor other than 1 and itself, and 18 is even.', '19 के 1 और स्वयं के अलावा कोई भाजक नहीं हैं, और 18 सम है।']),
  mkQ(NS, 'easy', ['What is the unit digit of 7 × 8?', '7 × 8 का इकाई अंक क्या है?'], '6', ['5', '4', '8'],
    ['7 × 8 = 56, and the unit digit is 6.', '7 × 8 = 56, इकाई अंक 6 है।']),
  mkQ(NS, 'easy', ['Which of these numbers is divisible by 5?', 'इनमें से कौन सी संख्या 5 से विभाज्य है?'], '5675', ['1234', '3452', '9998'],
    ['A number is divisible by 5 if it ends in 0 or 5. Only 5675 ends in 5.', 'यदि संख्या 0 या 5 पर समाप्त हो तो 5 से विभाज्य होती है। केवल 5675 5 पर समाप्त होती है।']),
  mkQ(NS, 'easy', ['The only even prime number is:', 'एकमात्र सम अभाज्य संख्या कौन सी है?'], '2', ['4', '1', '0'],
    ['Every other even number is divisible by 2, so only 2 itself is prime.', 'अन्य हर सम संख्या 2 से विभाज्य है, इसलिए केवल 2 अभाज्य है।']),

  mkQ(NS, 'medium', ['What is the remainder when 2¹⁰ is divided by 7?', '2¹⁰ को 7 से भाग देने पर शेषफल क्या होगा?'], String(2 ** 10 % 7), ['1', '3', '4'],
    ['2¹⁰ = 1024. 1024 = 7 × 146 + 2, so the remainder is 2.', '2¹⁰ = 1024। 1024 = 7 × 146 + 2, इसलिए शेषफल 2 है।']),
  mkQ(NS, 'medium', ['What is the unit digit of 7⁴?', '7⁴ का इकाई अंक क्या है?'], '1', ['7', '9', '3'],
    ['7¹ = 7, 7² = 49, 7³ = 343, 7⁴ = 2401. The unit digit is 1.', '7¹ = 7, 7² = 49, 7³ = 343, 7⁴ = 2401। इकाई अंक 1 है।']),
  mkQ(NS, 'medium', ['What is the unit digit of 3¹⁰¹?', '3¹⁰¹ का इकाई अंक क्या है?'], '3', ['1', '7', '9'],
    ['Unit digits of powers of 3 repeat every 4: 3, 9, 7, 1. 101 ÷ 4 leaves remainder 1, so the digit is 3.', '3 की घातों के इकाई अंक हर 4 बाद दोहराते हैं: 3, 9, 7, 1। 101 ÷ 4 में शेषफल 1, इसलिए अंक 3।']),
  mkQ(NS, 'medium', ['Which digit should replace * so that 4*8 is divisible by 9?', '* के स्थान पर कौन सा अंक रखें कि 4*8, 9 से विभाज्य हो?'], '6', ['3', '4', '9'],
    ['The digit sum must be a multiple of 9. 4 + 8 = 12, and 12 + 6 = 18. So * = 6 (468 ÷ 9 = 52).', 'अंकों का योग 9 का गुणज होना चाहिए। 4 + 8 = 12, और 12 + 6 = 18। अतः * = 6 (468 ÷ 9 = 52)।']),
  mkQ(NS, 'medium', ['How many prime numbers are there between 1 and 20?', '1 से 20 के बीच कितनी अभाज्य संख्याएँ हैं?'], '8', ['7', '9', '10'],
    ['They are 2, 3, 5, 7, 11, 13, 17, 19: eight primes.', 'ये हैं 2, 3, 5, 7, 11, 13, 17, 19: आठ अभाज्य।']),
  mkQ(NS, 'medium', ['What is the remainder when 250 is divided by 9?', '250 को 9 से भाग देने पर शेषफल क्या होगा?'], String(250 % 9), ['6', '8', '4'],
    ['Digit sum of 250 is 7, and the remainder on dividing by 9 equals the digit-sum remainder: 7. Check: 9 × 27 = 243, 250 − 243 = 7.', '250 के अंकों का योग 7 है और 9 से भाग का शेषफल अंक-योग के शेषफल के बराबर होता है: 7। जाँच: 9 × 27 = 243, 250 − 243 = 7।']),
  mkQ(NS, 'medium', ['What is the sum of the first 20 odd numbers?', 'पहली 20 विषम संख्याओं का योग क्या है?'], String(20 * 20), ['210', '420', '380'],
    ['The sum of the first n odd numbers is n². So 20² = 400.', 'पहली n विषम संख्याओं का योग n² होता है। अतः 20² = 400।']),

  mkQ(NS, 'hard', ['What is the smallest number to add to 1000 so that it becomes divisible by 7?', '1000 में सबसे छोटी कौन सी संख्या जोड़ें कि वह 7 से विभाज्य हो जाए?'], String(7 - (1000 % 7)), ['6', '3', '2'],
    ['1000 = 7 × 142 + 6, so the remainder is 6. Add 7 − 6 = 1 to reach 1001.', '1000 = 7 × 142 + 6, शेषफल 6 है। 7 − 6 = 1 जोड़ने पर 1001 मिलता है।']),
  mkQ(NS, 'hard', ['What is the unit digit of 2²⁰²⁴?', '2²⁰²⁴ का इकाई अंक क्या है?'], '6', ['2', '4', '8'],
    ['Unit digits of powers of 2 repeat every 4: 2, 4, 8, 6. 2024 is a multiple of 4, so the digit is 6.', '2 की घातों के इकाई अंक हर 4 बाद दोहराते हैं: 2, 4, 8, 6। 2024, 4 का गुणज है, इसलिए अंक 6।']),
  mkQ(NS, 'hard', ['What is the remainder when 3⁵⁰ is divided by 5?', '3⁵⁰ को 5 से भाग देने पर शेषफल क्या होगा?'], '4', ['1', '2', '3'],
    ['Remainders of powers of 3 mod 5 repeat every 4: 3, 4, 2, 1. 50 leaves remainder 2 on dividing by 4, so the remainder is 4.', '3 की घातों के 5 से शेषफल हर 4 बाद दोहराते हैं: 3, 4, 2, 1। 50 को 4 से भाग देने पर शेषफल 2, इसलिए शेषफल 4।']),
  mkQ(NS, 'hard', ['A number leaves remainder 5 when divided by 7. What remainder does twice the number leave when divided by 7?', 'एक संख्या को 7 से भाग देने पर शेषफल 5 बचता है। उसके दोगुने को 7 से भाग देने पर शेषफल क्या होगा?'], String((2 * 5) % 7), ['10', '5', '1'],
    ['Twice the remainder is 10, and 10 ÷ 7 leaves 3. So the remainder is 3.', 'शेषफल का दोगुना 10 है और 10 ÷ 7 में शेषफल 3 बचता है। अतः शेषफल 3।']),
  mkQ(NS, 'hard', ['Which of these numbers is divisible by 11?', 'इनमें से कौन सी संख्या 11 से विभाज्य है?'], '2431', ['2432', '2433', '2434'],
    ['Alternate digit rule: (2 + 3) − (4 + 1) = 0, so 2431 is divisible by 11 (2431 = 11 × 221).', 'एकांतर अंक नियम: (2 + 3) − (4 + 1) = 0, इसलिए 2431, 11 से विभाज्य है (2431 = 11 × 221)।']),
  mkQ(NS, 'hard', ['The sum of two numbers is 40 and their difference is 14. What is their product?', 'दो संख्याओं का योग 40 और अंतर 14 है। उनका गुणनफल क्या है?'], String(27 * 13), ['360', '351.5', '400'],
    ['Numbers: (40 + 14) ÷ 2 = 27 and (40 − 14) ÷ 2 = 13. Product = 27 × 13 = 351.', 'संख्याएँ: (40 + 14) ÷ 2 = 27 और (40 − 14) ÷ 2 = 13। गुणनफल = 27 × 13 = 351।']),
];
