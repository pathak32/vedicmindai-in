// Reasoning & Aptitude — Level 4 (Competitive Mastery) Deep Content
// Matches level-4 chapter ids in reasoningAptitudeLevel4.js. Same bilingual {en, hi}
// structure as Levels 1 to 3.

export const RA_LEVEL4_CHAPTERS = [
  {
    id: 'seating-circular-l4',
    order: 1,
    title: { en: 'Seating Arrangement (Circular & Complex)', hi: 'बैठक व्यवस्था (वृत्ताकार और जटिल)' },
    subtitle: { en: 'Draw the circle, then fill it clue by clue', hi: 'वृत्त बनाएँ, फिर एक-एक सुराग से भरें' },
    origin: {
      en: 'A round table has no start and no end, so the first thing exams test is whether you can fix a starting point. Circular seating shows up in almost every bank and SSC reasoning paper because one drawing answers five questions.',
      hi: 'गोल मेज़ का न कोई आरंभ है न अंत, इसलिए परीक्षा सबसे पहले यह जाँचती है कि आप शुरुआती बिंदु तय कर पाते हैं या नहीं। वृत्ताकार बैठक लगभग हर बैंक और SSC रीजनिंग पेपर में आती है क्योंकि एक चित्र से पाँच प्रश्न हल हो जाते हैं।',
    },
    steps: [
      { text: { en: 'Draw a circle and mark equal seats. Facing the centre, your LEFT is the next person clockwise and your RIGHT is the next anticlockwise', hi: 'वृत्त बनाकर बराबर दूरी पर सीटें चिह्नित करें। केंद्र की ओर मुँह करने पर आपकी बाईं ओर अगला दक्षिणावर्त और दाईं ओर अगला वामावर्त व्यक्ति होता है' }, example: { en: 'Clockwise A, B, C: the person to the left of A is B.', hi: 'दक्षिणावर्त A, B, C: A की बाईं ओर B है।' } },
      { text: { en: 'Place the most definite clue first, such as "X sits opposite Y", then add the neighbour clues', hi: 'सबसे निश्चित सुराग पहले रखें, जैसे "X, Y के सामने है", फिर पड़ोसी वाले सुराग जोड़ें' }, example: { en: 'In a circle of n, the opposite seat is n ÷ 2 places away. For 8 people that is 4 seats.', hi: 'n के वृत्त में सामने की सीट n ÷ 2 स्थान दूर होती है। 8 लोगों में यह 4 सीट है।' } },
      { text: { en: 'For "how many ways" questions, fix one person to remove rotations: (n − 1)!', hi: '"कितने तरीके" वाले प्रश्नों में घुमाव हटाने के लिए एक व्यक्ति स्थिर करें: (n − 1)!' }, example: { en: '5 people around a table: (5 − 1)! = 24 ways.', hi: '5 लोग गोल मेज़ पर: (5 − 1)! = 24 तरीके।' } },
    ],
    whyItWorks: {
      en: 'A circle has symmetry, so every rotation looks the same. Fixing one person breaks that symmetry and leaves only the real choices to count.',
      hi: 'वृत्त में समरूपता होती है, इसलिए हर घुमाव एक जैसा दिखता है। एक व्यक्ति को स्थिर करने से वह समरूपता टूट जाती है और केवल असली विकल्प गिनने बचते हैं।',
    },
    example: {
      title: { en: 'Six people sit around a circle facing the centre. P sits opposite S. Q is immediately to the left of P. Who sits opposite Q?', hi: 'छह लोग केंद्र की ओर मुँह करके वृत्त में बैठे हैं। P, S के सामने है। Q, P के ठीक बाईं ओर है। Q के सामने कौन है?' },
      lines: [
        { en: 'Put P at seat 0. Then S is opposite, at seat 3', hi: 'P को सीट 0 पर रखें। तब S सामने, सीट 3 पर है' },
        { en: 'Q is to the left of P, which is next clockwise: seat 1', hi: 'Q, P की बाईं ओर है, यानी अगला दक्षिणावर्त: सीट 1' },
        { en: 'The opposite of seat 1 is seat 4, whoever sits there', hi: 'सीट 1 के सामने सीट 4 है, वहाँ जो भी बैठा हो' },
      ],
      result: { en: 'Answer: the person at seat 4 ✓', hi: 'उत्तर: सीट 4 पर बैठा व्यक्ति ✓' },
    },
    commonMistake: {
      en: 'Mixing up left and right. When people face the centre, left means clockwise. If they face outward the rule flips, so always read the facing direction first.',
      hi: 'बाएँ और दाएँ में गड़बड़ी। जब लोग केंद्र की ओर मुँह करते हैं तो बाईं ओर का अर्थ दक्षिणावर्त है। बाहर की ओर मुँह हो तो नियम उलट जाता है, इसलिए पहले मुँह की दिशा पढ़ें।',
    },
    realWorld: {
      en: 'Planning a round table at a wedding, a conference or a team dinner is the same puzzle.',
      hi: 'विवाह, सम्मेलन या टीम डिनर में गोल मेज़ की व्यवस्था बनाना यही पहेली है।',
    },
  },

  {
    id: 'puzzles-multivariable-l4',
    order: 2,
    title: { en: 'Puzzles (Multi-Variable)', hi: 'पहेलियाँ (बहु-चर)' },
    subtitle: { en: 'Many facts, one grid', hi: 'कई तथ्य, एक तालिका' },
    origin: {
      en: 'Puzzle sets give several people, several traits and a handful of clues. They are the longest questions in a reasoning paper, but one table solves every question attached to the set.',
      hi: 'पहेली वाले प्रश्नों में कई लोग, कई गुण और कुछ सुराग होते हैं। ये रीजनिंग पेपर के सबसे लंबे प्रश्न होते हैं, पर एक तालिका से उस सेट के सारे प्रश्न हल हो जाते हैं।',
    },
    steps: [
      { text: { en: 'Draw a grid with people as rows and traits as columns before reading the clues', hi: 'सुराग पढ़ने से पहले लोगों को पंक्ति और गुणों को स्तंभ बनाकर तालिका बनाएँ' }, example: { en: 'Rows: Dev, Esha, Gita. Columns: floor, colour.', hi: 'पंक्तियाँ: देव, ईशा, गीता। स्तंभ: मंज़िल, रंग।' } },
      { text: { en: 'Fill the direct clues first, then use "not" clues to cross out options', hi: 'पहले सीधे सुराग भरें, फिर "नहीं" वाले सुराग से विकल्प काटें' }, example: { en: '"Gita does not like green" lets you cross green out in Gita\'s row.', hi: '"गीता को हरा पसंद नहीं" से गीता की पंक्ति में हरा कट जाता है।' } },
      { text: { en: 'When only one option is left in a row or column, lock it in and repeat', hi: 'जब किसी पंक्ति या स्तंभ में एक ही विकल्प बचे तो उसे पक्का करें और दोहराएँ' }, example: { en: 'Three colours taken means the last person gets the fourth.', hi: 'तीन रंग बँट जाएँ तो आख़िरी व्यक्ति को चौथा मिलता है।' } },
    ],
    whyItWorks: {
      en: 'Each clue removes some possibilities. A grid keeps all of them visible, so you eliminate rather than guess, and every answer follows from the table.',
      hi: 'हर सुराग कुछ संभावनाएँ हटाता है। तालिका सब संभावनाएँ सामने रखती है, इसलिए आप अनुमान की जगह छँटाई करते हैं और हर उत्तर तालिका से निकलता है।',
    },
    example: {
      title: { en: 'Ravi, Sita and Tara drink tea, coffee and milk (one each). Ravi drinks neither tea nor coffee. Sita does not drink tea. Who drinks what?', hi: 'रवि, सीता और तारा चाय, कॉफी और दूध (एक-एक) पीते हैं। रवि न चाय पीता है न कॉफी। सीता चाय नहीं पीती। कौन क्या पीता है?' },
      lines: [
        { en: 'Ravi: not tea, not coffee, so milk', hi: 'रवि: न चाय, न कॉफी, इसलिए दूध' },
        { en: 'Sita: not tea, and milk is taken, so coffee', hi: 'सीता: चाय नहीं, दूध बँट चुका, इसलिए कॉफी' },
        { en: 'Tara gets what is left: tea', hi: 'तारा को बचा हुआ मिलता है: चाय' },
      ],
      result: { en: 'Answer: Ravi milk, Sita coffee, Tara tea ✓', hi: 'उत्तर: रवि दूध, सीता कॉफी, तारा चाय ✓' },
    },
    commonMistake: {
      en: 'Reading a "not" clue as a "yes" clue. "Gita does not like green" does not tell you what Gita likes, only what she cannot like.',
      hi: '"नहीं" वाले सुराग को "हाँ" मान लेना। "गीता को हरा पसंद नहीं" यह नहीं बताता कि उसे क्या पसंद है, केवल यह बताता है कि क्या पसंद नहीं हो सकता।',
    },
    realWorld: {
      en: 'Scheduling meetings, assigning rooms or matching tasks to team members is the same grid-and-eliminate method.',
      hi: 'बैठकें तय करना, कमरे बाँटना या कार्य टीम के सदस्यों में बाँटना इसी तालिका और छँटाई की विधि से होता है।',
    },
  },

  {
    id: 'permutation-combination-l4',
    order: 3,
    title: { en: 'Permutation & Combination (Basics)', hi: 'क्रमचय और संचय (मूल)' },
    subtitle: { en: 'Does the order matter?', hi: 'क्या क्रम मायने रखता है?' },
    origin: {
      en: 'Counting without listing is a core exam skill. Permutations count arrangements, combinations count selections, and one question decides which you need: does the order matter?',
      hi: 'बिना सूची बनाए गिनना परीक्षा का मूल कौशल है। क्रमचय व्यवस्थाएँ गिनता है, संचय चुनाव गिनता है, और एक प्रश्न तय करता है कि कौन सा चाहिए: क्या क्रम मायने रखता है?',
    },
    steps: [
      { text: { en: 'Ask: does the order matter? If yes use permutation ⁿPᵣ = n! ÷ (n − r)!, if no use combination ⁿCᵣ = n! ÷ (r! × (n − r)!)', hi: 'पूछें: क्या क्रम मायने रखता है? हाँ तो क्रमचय ⁿPᵣ = n! ÷ (n − r)!, नहीं तो संचय ⁿCᵣ = n! ÷ (r! × (n − r)!)' }, example: { en: 'Pick 3 of 6 for a team: ⁶C₃ = 20. Pick a captain, vice-captain and keeper: ⁶P₃ = 120.', hi: '6 में से 3 का दल: ⁶C₃ = 20। 6 में से कप्तान, उप-कप्तान और विकेटकीपर चुनना: ⁶P₃ = 120।' } },
      { text: { en: 'When letters repeat, divide by the factorial of each repeat', hi: 'अक्षर दोहराए जाएँ तो हर दोहराव के क्रमगुणित से भाग दें' }, example: { en: 'APPLE: 5! ÷ 2! = 60.', hi: 'APPLE: 5! ÷ 2! = 60।' } },
      { text: { en: 'For "always together", glue them into one block, count the block, then multiply by the ways to arrange inside the block', hi: '"हमेशा साथ" के लिए उन्हें एक खंड मानें, खंड गिनें, फिर खंड के अंदर की व्यवस्थाओं से गुणा करें' }, example: { en: 'DELHI with E and I together: 4! × 2! = 48.', hi: 'DELHI में E और I साथ: 4! × 2! = 48।' } },
    ],
    whyItWorks: {
      en: 'Each place has a number of choices, and independent choices multiply. Factorials are just that multiplication written short, and dividing removes the arrangements that look identical.',
      hi: 'हर स्थान के लिए कुछ विकल्प होते हैं और स्वतंत्र विकल्प गुणा होते हैं। क्रमगुणित वही गुणा संक्षेप में लिखा है, और भाग देने से एक जैसी दिखने वाली व्यवस्थाएँ हट जाती हैं।',
    },
    example: {
      title: { en: 'A committee of 2 men and 1 woman is chosen from 5 men and 4 women. How many committees?', hi: '5 पुरुषों और 4 महिलाओं में से 2 पुरुष और 1 महिला की समिति कितने तरीकों से बन सकती है?' },
      lines: [
        { en: 'Order does not matter, so use combinations', hi: 'क्रम मायने नहीं रखता, इसलिए संचय लें' },
        { en: 'Men: ⁵C₂ = 10. Women: ⁴C₁ = 4', hi: 'पुरुष: ⁵C₂ = 10। महिला: ⁴C₁ = 4' },
        { en: 'Both choices happen together, so multiply: 10 × 4 = 40', hi: 'दोनों चुनाव साथ होते हैं, इसलिए गुणा: 10 × 4 = 40' },
      ],
      result: { en: 'Answer: 40 ✓', hi: 'उत्तर: 40 ✓' },
    },
    commonMistake: {
      en: 'Using permutations for a selection. Choosing a team of 3 is not the same as ranking 3 players. If swapping two names gives the same team, order does not matter.',
      hi: 'चुनाव के लिए क्रमचय लगा देना। 3 का दल चुनना और 3 खिलाड़ियों को क्रम देना एक बात नहीं है। दो नाम बदलने पर वही दल बने तो क्रम मायने नहीं रखता।',
    },
    realWorld: {
      en: 'Passwords, lottery odds, tournament fixtures and menu combinations all rely on counting like this.',
      hi: 'पासवर्ड, लॉटरी की संभावना, टूर्नामेंट के मैच और मेनू के संयोजन सब ऐसी ही गिनती पर चलते हैं।',
    },
  },

  {
    id: 'probability-l4',
    order: 4,
    title: { en: 'Probability (Basics)', hi: 'प्रायिकता (मूल)' },
    subtitle: { en: 'Favourable out of total', hi: 'कुल में से अनुकूल' },
    origin: {
      en: 'Probability turns "how likely?" into a number between 0 and 1. It started with gamblers asking about dice and cards, and today it sits behind weather forecasts, insurance and exam questions.',
      hi: 'प्रायिकता "कितनी संभावना?" को 0 से 1 के बीच की संख्या बना देती है। यह पासों और ताश के सवालों से शुरू हुई और आज मौसम पूर्वानुमान, बीमा और परीक्षा प्रश्नों के पीछे है।',
    },
    steps: [
      { text: { en: 'Count the total equally likely outcomes, then the favourable ones: P = favourable ÷ total', hi: 'कुल समान रूप से संभव परिणाम गिनें, फिर अनुकूल परिणाम: P = अनुकूल ÷ कुल' }, example: { en: 'A die shows an even number: 3 ÷ 6 = 1/2.', hi: 'पासे पर सम संख्या: 3 ÷ 6 = 1/2।' } },
      { text: { en: 'For "at least one", use 1 − P(none)', hi: '"कम से कम एक" के लिए 1 − P(कोई नहीं) लें' }, example: { en: 'At least one head in 2 tosses: 1 − 1/4 = 3/4.', hi: '2 उछाल में कम से कम एक चित: 1 − 1/4 = 3/4।' } },
      { text: { en: 'For "and" with independent events multiply. For draws without replacement, update the total after each draw', hi: 'स्वतंत्र घटनाओं के "और" के लिए गुणा करें। बिना वापस रखे निकालने पर हर बार कुल घटाएँ' }, example: { en: 'Two reds from 5 red and 3 blue: 5/8 × 4/7 = 5/14.', hi: '5 लाल और 3 नीली में से दो लाल: 5/8 × 4/7 = 5/14।' } },
    ],
    whyItWorks: {
      en: 'If every outcome is equally likely, a fair share of the total belongs to each favourable one. All probabilities of a situation add to 1, which is why "not" is 1 minus "yes".',
      hi: 'यदि हर परिणाम समान रूप से संभव है तो कुल का बराबर हिस्सा हर अनुकूल परिणाम का होता है। किसी स्थिति की सारी प्रायिकताओं का योग 1 होता है, इसलिए "नहीं" का मान 1 − "हाँ" है।',
    },
    example: {
      title: { en: 'Two dice are rolled. What is the probability that the sum is 7?', hi: 'दो पासे फेंके जाते हैं। योग 7 होने की प्रायिकता क्या है?' },
      lines: [
        { en: 'Total outcomes = 6 × 6 = 36', hi: 'कुल परिणाम = 6 × 6 = 36' },
        { en: 'Sum 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) = 6', hi: 'योग 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) = 6' },
        { en: 'P = 6 ÷ 36 = 1/6', hi: 'P = 6 ÷ 36 = 1/6' },
      ],
      result: { en: 'Answer: 1/6 ✓', hi: 'उत्तर: 1/6 ✓' },
    },
    commonMistake: {
      en: 'Counting (3,4) and (4,3) as one outcome. On two dice they are different, and missing that halves your answer.',
      hi: '(3,4) और (4,3) को एक परिणाम गिनना। दो पासों पर ये अलग हैं, और इसे छोड़ने से उत्तर आधा हो जाता है।',
    },
    realWorld: {
      en: 'Weather chances, medical test results and the odds on a sports prediction all use these ideas.',
      hi: 'वर्षा की संभावना, मेडिकल जाँच के परिणाम और खेल की भविष्यवाणी की संभावनाएँ इन्हीं विचारों से बनती हैं।',
    },
  },

  {
    id: 'data-interpretation-adv-l4',
    order: 5,
    title: { en: 'Advanced Data Interpretation', hi: 'उन्नत डेटा व्याख्या' },
    subtitle: { en: 'Percent change, ratios and averages together', hi: 'प्रतिशत परिवर्तन, अनुपात और औसत एक साथ' },
    origin: {
      en: 'Real data questions mix tables, percentages and growth in one set. Speed comes from knowing which three formulas you will need before you touch the numbers.',
      hi: 'असली डेटा प्रश्नों में तालिका, प्रतिशत और वृद्धि एक ही सेट में मिलती हैं। गति इस बात से आती है कि संख्याओं को छूने से पहले आप जानते हैं कि कौन से तीन सूत्र लगेंगे।',
    },
    steps: [
      { text: { en: 'Percentage change = (new − old) ÷ old × 100. Always divide by the OLD value', hi: 'प्रतिशत परिवर्तन = (नया − पुराना) ÷ पुराना × 100। हमेशा पुराने मान से भाग दें' }, example: { en: '120 → 135: 15 ÷ 120 × 100 = 12.5%.', hi: '120 → 135: 15 ÷ 120 × 100 = 12.5%।' } },
      { text: { en: 'Turn percentages into real numbers first when a table gives pass % or share %', hi: 'तालिका में उत्तीर्ण % या हिस्सा % दिया हो तो पहले प्रतिशत को असली संख्या में बदलें' }, example: { en: '250 candidates with 80% pass: 200 passed, 50 failed.', hi: '250 परीक्षार्थी, 80% उत्तीर्ण: 200 उत्तीर्ण, 50 अनुत्तीर्ण।' } },
      { text: { en: 'Simplify ratios by the common factor, and average = total ÷ count', hi: 'अनुपात को सामान्य गुणनखंड से सरल करें, और औसत = कुल ÷ गिनती' }, example: { en: '120 : 150 = 4 : 5. Average of 4 values totalling 280 is 70.', hi: '120 : 150 = 4 : 5। कुल 280 वाले 4 मानों का औसत 70।' } },
    ],
    whyItWorks: {
      en: 'Percent change asks "how big is the change compared with where I started?" That is why the starting value is always the base.',
      hi: 'प्रतिशत परिवर्तन पूछता है "शुरुआत की तुलना में बदलाव कितना बड़ा है?" इसीलिए शुरुआती मान ही आधार होता है।',
    },
    example: {
      title: { en: 'Company A earned ₹120 crore in 2019, ₹135 crore in 2020 and ₹162 crore in 2021. In which year was growth higher?', hi: 'कंपनी A ने 2019 में ₹120 करोड़, 2020 में ₹135 करोड़ और 2021 में ₹162 करोड़ कमाए। किस वर्ष वृद्धि अधिक रही?' },
      lines: [
        { en: '2019 → 2020: 15 ÷ 120 × 100 = 12.5%', hi: '2019 → 2020: 15 ÷ 120 × 100 = 12.5%' },
        { en: '2020 → 2021: 27 ÷ 135 × 100 = 20%', hi: '2020 → 2021: 27 ÷ 135 × 100 = 20%' },
        { en: 'The rupee rise is bigger in the second year, and so is the percentage', hi: 'दूसरे वर्ष रुपये की वृद्धि भी अधिक है और प्रतिशत भी' },
      ],
      result: { en: 'Answer: 2020 → 2021 (20%) ✓', hi: 'उत्तर: 2020 → 2021 (20%) ✓' },
    },
    commonMistake: {
      en: 'Comparing the rupee rise instead of the percentage rise. A bigger rise on a bigger base can still be a smaller percentage.',
      hi: 'प्रतिशत वृद्धि की जगह रुपये की वृद्धि की तुलना करना। बड़े आधार पर बड़ी वृद्धि भी प्रतिशत में छोटी हो सकती है।',
    },
    realWorld: {
      en: 'Company results, exam statistics and your own monthly spending are all read with these same three steps.',
      hi: 'कंपनी के नतीजे, परीक्षा के आँकड़े और आपका अपना मासिक खर्च इन्हीं तीन चरणों से पढ़े जाते हैं।',
    },
  },

  {
    id: 'syllogisms-advanced-l4',
    order: 6,
    title: { en: 'Syllogisms (Advanced)', hi: 'न्यायवाक्य (उन्नत)' },
    subtitle: { en: 'Draw every possible diagram', hi: 'हर संभव आरेख बनाएँ' },
    origin: {
      en: 'Aristotle studied how conclusions follow from statements more than 2,000 years ago. Exams now give three or four statements, and only the conclusions that hold in EVERY possible diagram are correct.',
      hi: 'अरस्तू ने 2,000 वर्ष से भी पहले अध्ययन किया कि कथनों से निष्कर्ष कैसे निकलते हैं। अब परीक्षाएँ तीन या चार कथन देती हैं, और केवल वही निष्कर्ष सही हैं जो हर संभव आरेख में सत्य हों।',
    },
    steps: [
      { text: { en: 'Draw the statements as circles. "All A are B" puts A inside B. "No A is B" keeps them apart. "Some A are B" overlaps them', hi: 'कथनों को वृत्तों के रूप में बनाएँ। "सभी A, B हैं" में A, B के अंदर। "कोई A, B नहीं" में दोनों अलग। "कुछ A, B हैं" में दोनों वृत्त आंशिक रूप से एक-दूसरे पर चढ़ते हैं' }, example: { en: 'All A are B, All B are C: A inside B inside C.', hi: 'सभी A, B हैं; सभी B, C हैं: A, B के अंदर, B, C के अंदर।' } },
      { text: { en: 'Redraw so a "some" circle could also sit in other places. Try to break the conclusion', hi: '"कुछ" वाले वृत्त को दूसरी जगह भी रखकर दोबारा बनाएँ। निष्कर्ष को तोड़ने की कोशिश करें' }, example: { en: 'Some A are B, Some B are C: the A-B part and the B-C part can sit apart, so "Some A are C" is not certain.', hi: 'कुछ A, B हैं; कुछ B, C हैं: A-B और B-C भाग अलग-अलग हो सकते हैं, इसलिए "कुछ A, C हैं" निश्चित नहीं।' } },
      { text: { en: 'A conclusion follows only if you cannot break it in any diagram', hi: 'निष्कर्ष तभी सही है जब आप उसे किसी भी आरेख में तोड़ न सकें' }, example: { en: 'All A are B, No B is C: "No A is C" survives every diagram.', hi: 'सभी A, B हैं; कोई B, C नहीं: "कोई A, C नहीं" हर आरेख में टिकता है।' } },
    ],
    whyItWorks: {
      en: 'The statements only fix some relations. Everything left open could be drawn either way, so a conclusion is safe only if it stays true however the open parts are drawn.',
      hi: 'कथन केवल कुछ संबंध तय करते हैं। जो खुला रह गया उसे दोनों तरह बनाया जा सकता है, इसलिए निष्कर्ष तभी सुरक्षित है जब खुले भाग कैसे भी बनें, वह सत्य रहे।',
    },
    example: {
      title: { en: 'Statements: All A are B. No B is C. Conclusions: I. No A is C. II. Some A are C. Which follows?', hi: 'कथन: सभी A, B हैं। कोई B, C नहीं है। निष्कर्ष: I. कोई A, C नहीं है। II. कुछ A, C हैं। कौन सा सही है?' },
      lines: [
        { en: 'A sits inside B, and B is completely apart from C', hi: 'A, B के अंदर है और B, C से पूरी तरह अलग है' },
        { en: 'So A is also apart from C: "No A is C" holds in every diagram', hi: 'इसलिए A भी C से अलग है: "कोई A, C नहीं" हर आरेख में सत्य है' },
        { en: '"Some A are C" is false in every diagram', hi: '"कुछ A, C हैं" हर आरेख में असत्य है' },
      ],
      result: { en: 'Answer: Only I follows ✓', hi: 'उत्तर: केवल I सही है ✓' },
    },
    commonMistake: {
      en: 'Using what you know about the real world. A syllogism is about the statements only, even if "All cats are dogs" sounds silly.',
      hi: 'असली दुनिया का ज्ञान लगा देना। न्यायवाक्य केवल कथनों के बारे में होता है, भले ही "सभी बिल्लियाँ कुत्ते हैं" अजीब लगे।',
    },
    realWorld: {
      en: 'Checking whether a policy, contract clause or news claim really follows from what was said is the same skill.',
      hi: 'यह जाँचना कि कोई नीति, अनुबंध की शर्त या समाचार का दावा कही गई बात से वास्तव में निकलता है या नहीं, यही कौशल है।',
    },
  },

  {
    id: 'critical-reasoning-l4',
    order: 7,
    title: { en: 'Cause & Effect / Critical Reasoning', hi: 'कारण और प्रभाव / क्रिटिकल रीजनिंग' },
    subtitle: { en: 'Find the hidden assumption', hi: 'छिपी धारणा खोजें' },
    origin: {
      en: 'Every argument rests on something unsaid. Critical reasoning questions ask you to find that gap, and to judge what makes an argument stronger, weaker or flawed.',
      hi: 'हर तर्क किसी अनकही बात पर टिका होता है। क्रिटिकल रीजनिंग के प्रश्न उस कमी को खोजने और यह परखने को कहते हैं कि तर्क क्या मजबूत, कमज़ोर या दोषपूर्ण बनाता है।',
    },
    steps: [
      { text: { en: 'Split the argument into the conclusion and the reason given for it', hi: 'तर्क को निष्कर्ष और उसके लिए दिए गए कारण में बाँटें' }, example: { en: '"Take a taxi, the train is late": conclusion = taxi, reason = train late.', hi: '"टैक्सी ले लो, रेलगाड़ी देर से है": निष्कर्ष = टैक्सी, कारण = रेलगाड़ी की देरी।' } },
      { text: { en: 'The assumption is the missing link between them. Test it by asking: if this were false, would the argument collapse?', hi: 'धारणा उन दोनों के बीच की छूटी कड़ी है। परखें: यदि यह गलत हो तो क्या तर्क ढह जाएगा?' }, example: { en: 'If the taxi were slower than the train, the argument falls. So "the taxi is quicker" is the assumption.', hi: 'यदि टैक्सी रेलगाड़ी से धीमी हो तो तर्क गिर जाता है। इसलिए "टैक्सी तेज़ है" धारणा है।' } },
      { text: { en: 'Strengthen by supporting the link or ruling out other causes. Weaken by offering another cause or showing the link is false', hi: 'कड़ी का समर्थन करके या अन्य कारण हटाकर मजबूत करें। अन्य कारण देकर या कड़ी को गलत दिखाकर कमज़ोर करें' }, example: { en: 'Crime fell after new lights: "it fell only where lights were added" strengthens.', hi: 'नई लाइटों के बाद अपराध घटा: "यह केवल वहीं घटा जहाँ लाइटें लगीं" मजबूत करता है।' } },
    ],
    whyItWorks: {
      en: 'An argument is a bridge from reason to conclusion. Assumptions are the beams. Remove a beam and the bridge falls, which is exactly how you test one.',
      hi: 'तर्क कारण से निष्कर्ष तक एक पुल है। धारणाएँ उसकी शहतीरें हैं। एक शहतीर हटाएँ और पुल गिर जाता है, यही उसे परखने का तरीका है।',
    },
    example: {
      title: { en: '"Students who eat breakfast score higher, so the school should serve free breakfast." What is assumed?', hi: '"नाश्ता करने वाले छात्र अधिक अंक लाते हैं, इसलिए स्कूल को मुफ्त नाश्ता देना चाहिए।" क्या मान लिया गया है?' },
      lines: [
        { en: 'Reason: breakfast eaters score higher', hi: 'कारण: नाश्ता करने वाले अधिक अंक लाते हैं' },
        { en: 'Conclusion: serve free breakfast to everyone', hi: 'निष्कर्ष: सबको मुफ्त नाश्ता दें' },
        { en: 'The link needed: eating breakfast itself raises scores, not just a coincidence', hi: 'ज़रूरी कड़ी: नाश्ता करना स्वयं अंक बढ़ाता है, केवल संयोग नहीं' },
      ],
      result: { en: 'Answer: breakfast itself helps raise scores ✓', hi: 'उत्तर: नाश्ता स्वयं अंक बढ़ाने में मदद करता है ✓' },
    },
    commonMistake: {
      en: 'Treating two things that happen together as cause and effect. Ice cream sales and sunburn both rise in summer, but one does not cause the other.',
      hi: 'साथ घटने वाली दो बातों को कारण और प्रभाव मान लेना। आइसक्रीम की बिक्री और धूप से जलन दोनों गर्मी में बढ़ती हैं, पर एक दूसरी का कारण नहीं।',
    },
    realWorld: {
      en: 'Advertisements, headlines and health claims all hide assumptions. This skill lets you spot them.',
      hi: 'विज्ञापन, सुर्खियाँ और सेहत के दावे सब धारणाएँ छिपाते हैं। यह कौशल उन्हें पहचानने देता है।',
    },
  },

  {
    id: 'mensuration-l4',
    order: 8,
    title: { en: 'Mensuration (Applied)', hi: 'क्षेत्रमिति (अनुप्रयुक्त)' },
    subtitle: { en: 'Area, surface and volume at work', hi: 'क्षेत्रफल, पृष्ठ और आयतन का उपयोग' },
    origin: {
      en: 'Mensuration began with land measurement in ancient river valleys, where farmers needed to share fields fairly. Today it appears in every exam as paint, fencing, tanks and paths.',
      hi: 'क्षेत्रमिति की शुरुआत प्राचीन नदी घाटियों में भूमि की नाप से हुई, जहाँ किसानों को खेत ठीक से बाँटने थे। आज यह हर परीक्षा में रंग, बाड़, टंकी और रास्तों के रूप में आती है।',
    },
    steps: [
      { text: { en: 'Know the core formulas: rectangle l × w, triangle ½ × b × h, circle πr², cube a³, cuboid l × w × h, cylinder πr²h', hi: 'मुख्य सूत्र याद रखें: आयत l × w, त्रिभुज ½ × b × h, वृत्त πr², घन a³, घनाभ l × w × h, बेलन πr²h' }, example: { en: 'Cylinder r = 7, h = 10, π = 22/7: 22/7 × 49 × 10 = 1540.', hi: 'बेलन r = 7, h = 10, π = 22/7: 22/7 × 49 × 10 = 1540।' } },
      { text: { en: 'For paths and borders, subtract the inner shape from the outer shape', hi: 'रास्तों और किनारों के लिए बाहरी आकृति में से भीतरी आकृति घटाएँ' }, example: { en: '20 × 10 garden, 2 m path inside: 200 − 16 × 6 = 104.', hi: '20 × 10 का बगीचा, अंदर 2 मी रास्ता: 200 − 16 × 6 = 104।' } },
      { text: { en: 'Check units before you finish: cm² for area, cm³ for volume, and 1 m³ = 1000 litres', hi: 'अंत से पहले इकाइयाँ जाँचें: क्षेत्रफल के लिए सेमी², आयतन के लिए सेमी³, और 1 मी³ = 1000 लीटर' }, example: { en: 'A 5 × 4 × 3 m tank holds 60 m³ = 60,000 litres.', hi: '5 × 4 × 3 मी की टंकी में 60 मी³ = 60,000 लीटर आता है।' } },
    ],
    whyItWorks: {
      en: 'Area counts unit squares and volume counts unit cubes. Each formula is a shortcut for stacking those units, which is why doubling every length makes the area 4 times and the volume 8 times.',
      hi: 'क्षेत्रफल इकाई वर्ग गिनता है और आयतन इकाई घन। हर सूत्र उन इकाइयों को जोड़ने का संक्षिप्त तरीका है, इसीलिए हर लंबाई दोगुनी करने पर क्षेत्रफल 4 गुना और आयतन 8 गुना हो जाता है।',
    },
    example: {
      title: { en: 'A circular park of radius 21 m has a 7 m wide path outside it. Find the path area (π = 22/7).', hi: '21 मी त्रिज्या वाले गोल पार्क के बाहर 7 मी चौड़ा रास्ता है। रास्ते का क्षेत्रफल ज्ञात करें (π = 22/7)।' },
      lines: [
        { en: 'Outer radius = 21 + 7 = 28 m', hi: 'बाहरी त्रिज्या = 21 + 7 = 28 मी' },
        { en: 'Path = π(28² − 21²) = 22/7 × (784 − 441)', hi: 'रास्ता = π(28² − 21²) = 22/7 × (784 − 441)' },
        { en: '= 22/7 × 343 = 1078 m²', hi: '= 22/7 × 343 = 1078 मी²' },
      ],
      result: { en: 'Answer: 1078 m² ✓', hi: 'उत्तर: 1078 मी² ✓' },
    },
    commonMistake: {
      en: 'Using the diameter in place of the radius. If a question gives a diameter of 28, halve it to 14 before using πr².',
      hi: 'त्रिज्या की जगह व्यास लगा देना। प्रश्न में व्यास 28 दिया हो तो πr² लगाने से पहले उसे आधा करके 14 करें।',
    },
    realWorld: {
      en: 'Buying paint, tiles, fencing or water tanks all start with an area or volume calculation.',
      hi: 'रंग, टाइल, बाड़ या पानी की टंकी खरीदना सब क्षेत्रफल या आयतन की गणना से शुरू होता है।',
    },
  },

  {
    id: 'algebra-reasoning-l4',
    order: 9,
    title: { en: 'Algebra-Based Reasoning', hi: 'बीजगणित-आधारित तर्क' },
    subtitle: { en: 'Turn a story into an equation', hi: 'कहानी को समीकरण में बदलें' },
    origin: {
      en: 'The word "algebra" comes from an Arabic book on balancing equations. Exam questions dress it up as ages, prices and shared money, but each one is a story waiting to become x.',
      hi: '"बीजगणित" (algebra) शब्द समीकरणों को संतुलित करने वाली एक अरबी पुस्तक से आया है। परीक्षा में इसे आयु, दाम और बाँटे गए धन के रूप में पूछा जाता है, पर हर प्रश्न x बनने की प्रतीक्षा में एक कहानी है।',
    },
    steps: [
      { text: { en: 'Let the smallest or unknown quantity be x and write the others in terms of x', hi: 'सबसे छोटी या अज्ञात राशि को x मानें और बाकी को x के रूप में लिखें' }, example: { en: 'Father is 3 times the son: son = x, father = 3x.', hi: 'पिता पुत्र का 3 गुना: पुत्र = x, पिता = 3x।' } },
      { text: { en: 'Turn the sentence that gives a total or a relation into an equation', hi: 'कुल या संबंध बताने वाले वाक्य को समीकरण में बदलें' }, example: { en: 'Sum is 48: x + 3x = 48.', hi: 'योग 48: x + 3x = 48।' } },
      { text: { en: 'Do the same thing to both sides until x is alone, then check it in the story', hi: 'दोनों ओर वही क्रिया करें जब तक x अकेला न हो, फिर कहानी में जाँचें' }, example: { en: '4x = 48 gives x = 12. Father = 36 and 12 + 36 = 48 ✓', hi: '4x = 48 से x = 12। पिता = 36 और 12 + 36 = 48 ✓' } },
    ],
    whyItWorks: {
      en: 'An equation is a balance. Doing the same thing to both sides keeps it balanced, so each step is safe and the final x is the only value that fits the story.',
      hi: 'समीकरण एक तराज़ू है। दोनों पलड़ों पर एक जैसा करने से वह संतुलित रहता है, इसलिए हर चरण सुरक्षित है और अंतिम x ही वह मान है जो कहानी में बैठता है।',
    },
    example: {
      title: { en: 'Five years ago a father was 4 times as old as his son. Now the sum of their ages is 50. Find the father\'s age.', hi: 'पाँच वर्ष पहले पिता की आयु पुत्र की 4 गुनी थी। अब उनकी आयु का योग 50 है। पिता की आयु ज्ञात करें।' },
      lines: [
        { en: 'Son now = S, father now = 50 − S', hi: 'पुत्र अब = S, पिता अब = 50 − S' },
        { en: 'Five years ago: 50 − S − 5 = 4(S − 5), so 45 − S = 4S − 20', hi: 'पाँच वर्ष पहले: 50 − S − 5 = 4(S − 5), यानी 45 − S = 4S − 20' },
        { en: '65 = 5S, so S = 13 and the father is 37', hi: '65 = 5S, इसलिए S = 13 और पिता 37 का है' },
      ],
      result: { en: 'Answer: 37 years ✓', hi: 'उत्तर: 37 वर्ष ✓' },
    },
    commonMistake: {
      en: 'Forgetting to move the time. "Five years ago" changes both ages by 5, not only one of them.',
      hi: 'समय का बदलाव भूल जाना। "पाँच वर्ष पहले" दोनों आयु को 5 से बदलता है, केवल एक को नहीं।',
    },
    realWorld: {
      en: 'Splitting a bill, working out a taxi fare or planning a budget are all small equations.',
      hi: 'बिल बाँटना, टैक्सी का किराया निकालना या बजट बनाना सब छोटे समीकरण हैं।',
    },
  },

  {
    id: 'capstone-l4',
    order: 10,
    title: { en: 'Mixed Competitive Aptitude (Capstone)', hi: 'मिश्रित प्रतियोगी एप्टीट्यूड (कैप्स्टोन)' },
    subtitle: { en: 'Everything from Levels 3 and 4, shuffled', hi: 'स्तर 3 और 4 का सब कुछ, मिला-जुला' },
    origin: {
      en: 'A real exam never tells you the topic. The capstone mixes counting, chance, shapes, algebra, data and logic so you practise the hardest skill first: spotting which tool a question needs.',
      hi: 'असली परीक्षा कभी विषय नहीं बताती। कैप्स्टोन में गिनती, संभावना, आकृतियाँ, बीजगणित, डेटा और तर्क मिले हैं ताकि आप सबसे कठिन कौशल का अभ्यास करें: यह पहचानना कि प्रश्न को कौन सा औज़ार चाहिए।',
    },
    steps: [
      { text: { en: 'Read the last line first and name the topic in two words', hi: 'पहले अंतिम पंक्ति पढ़ें और दो शब्दों में बताएँ कि विषय क्या है' }, example: { en: '"How many ways" → counting. "What is the chance" → probability.', hi: '"कितने तरीके" → गिनती। "कितनी संभावना" → प्रायिकता।' } },
      { text: { en: 'Pick the matching method from this level and write the first line of working before the numbers', hi: 'इस स्तर से सही विधि चुनें और संख्याओं से पहले काम की पहली पंक्ति लिखें' }, example: { en: 'Counting: does order matter? Algebra: let the unknown be x.', hi: 'गिनती: क्या क्रम मायने रखता है? बीजगणित: अज्ञात को x मानें।' } },
      { text: { en: 'Skip a question that takes over two minutes and come back to it', hi: 'दो मिनट से अधिक लगने वाले प्रश्न को छोड़कर बाद में लौटें' }, example: { en: 'Solve the easy ones first. Marks are equal for easy and hard.', hi: 'पहले आसान हल करें। आसान और कठिन के अंक बराबर होते हैं।' } },
    ],
    whyItWorks: {
      en: 'Every topic in this level is a pattern you now know. Mixed practice trains recognition, which is the step most students lose time on.',
      hi: 'इस स्तर का हर विषय एक पैटर्न है जिसे आप अब जानते हैं। मिश्रित अभ्यास प्रश्न का प्रकार पहचानना सिखाता है, और इसी चरण पर अधिकांश छात्र समय गँवाते हैं।',
    },
    example: {
      title: { en: 'A number is increased by 20% and then decreased by 20%. The final value is 480. What was the number?', hi: 'एक संख्या में 20% वृद्धि और फिर 20% कमी की जाती है। अंतिम मान 480 है। संख्या क्या थी?' },
      lines: [
        { en: 'Topic: percentages with algebra. Let the number be x', hi: 'विषय: प्रतिशत और बीजगणित। संख्या x मानें' },
        { en: 'x × 1.2 × 0.8 = 0.96x = 480', hi: 'x × 1.2 × 0.8 = 0.96x = 480' },
        { en: 'x = 480 ÷ 0.96 = 500', hi: 'x = 480 ÷ 0.96 = 500' },
      ],
      result: { en: 'Answer: 500 ✓', hi: 'उत्तर: 500 ✓' },
    },
    commonMistake: {
      en: 'Spending five minutes on one hard question. A skipped question costs one mark. A lost five minutes can cost three.',
      hi: 'एक कठिन प्रश्न पर पाँच मिनट लगाना। छोड़ा गया प्रश्न एक अंक का नुकसान है। गँवाए पाँच मिनट तीन अंक तक का नुकसान कर सकते हैं।',
    },
    realWorld: {
      en: 'Interviews, entrance tests and everyday decisions all mix problem types, and the ones who stay calm pick the right tool.',
      hi: 'साक्षात्कार, प्रवेश परीक्षाएँ और रोज़ के निर्णय सब अलग तरह की समस्याएँ मिलाते हैं, और जो शांत रहते हैं वे सही औज़ार चुन लेते हैं।',
    },
  },
];

export function getLevel4ChapterContent(chapterId) {
  return RA_LEVEL4_CHAPTERS.find((c) => c.id === chapterId) || null;
}
