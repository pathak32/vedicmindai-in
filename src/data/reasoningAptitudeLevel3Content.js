// Reasoning & Aptitude — Level 3 (Real Depth) Deep Content
// Matches level-3 chapter ids in reasoningAptitudeLevel3.js. Same bilingual {en, hi}
// structure as Levels 1 and 2.

export const RA_LEVEL3_CHAPTERS = [
  {
    id: 'time-speed-distance-l3',
    order: 1,
    title: { en: 'Time, Speed & Distance', hi: 'समय, गति और दूरी' },
    subtitle: { en: 'One formula, many forms', hi: 'एक सूत्र, कई रूप' },
    origin: {
      en: 'Every journey you take hides one simple relationship: Distance = Speed × Time. Exams use it for trains, boats, races and meeting points, because it tests whether you can switch units and spot which quantity is fixed.',
      hi: 'आपकी हर यात्रा में एक सरल संबंध छिपा है: दूरी = चाल × समय। परीक्षाएँ इसे रेलगाड़ी, नाव, दौड़ और मिलन-बिंदु के प्रश्नों में पूछती हैं, क्योंकि इससे पता चलता है कि आप इकाइयाँ बदल सकते हैं और स्थिर राशि पहचान सकते हैं।',
    },
    steps: [
      { text: { en: 'Write the formula triangle first: Distance = Speed × Time', hi: 'पहले सूत्र लिखें: दूरी = चाल × समय' }, example: { en: '60 km in 2 hours → Speed = 60 ÷ 2 = 30 km/h', hi: '2 घंटे में 60 किमी → चाल = 60 ÷ 2 = 30 किमी/घंटा' } },
      { text: { en: 'Make the units match before you calculate', hi: 'गणना से पहले इकाइयाँ एक जैसी करें' }, example: { en: 'km/h → m/s: multiply by 5/18. 36 km/h = 10 m/s. Minutes → hours: divide by 60.', hi: 'किमी/घंटा → मी/से: 5/18 से गुणा। 36 किमी/घंटा = 10 मी/से। मिनट → घंटे: 60 से भाग।' } },
      { text: { en: 'For two movers, add speeds when they approach, subtract when they chase', hi: 'दो चलने वालों के लिए आमने-सामने चालें जोड़ें, एक दिशा में घटाएँ' }, example: { en: '60 and 40 km/h towards each other close 100 km every hour.', hi: '60 और 40 किमी/घंटा आमने-सामने हर घंटे 100 किमी घटाते हैं।' } },
    ],
    whyItWorks: {
      en: 'Speed is just "how much distance per unit time". Once you see that, every problem is the same formula turned around, and the only skill left is keeping units consistent.',
      hi: 'चाल का अर्थ है "प्रति इकाई समय में कितनी दूरी"। यह समझ आते ही हर प्रश्न वही सूत्र उलटा-पुलटा है, और केवल इकाइयाँ सही रखने का कौशल बचता है।',
    },
    example: {
      title: { en: 'A 200 m train at 72 km/h crosses a 300 m platform. How long?', hi: '200 मी लंबी गाड़ी 72 किमी/घंटा से 300 मी लंबा प्लेटफॉर्म पार करती है। कितना समय?' },
      lines: [
        { en: '72 km/h = 72 × 5/18 = 20 m/s', hi: '72 किमी/घंटा = 72 × 5/18 = 20 मी/से' },
        { en: 'Distance to cover = train + platform = 200 + 300 = 500 m', hi: 'तय करनी दूरी = गाड़ी + प्लेटफॉर्म = 200 + 300 = 500 मी' },
        { en: 'Time = 500 ÷ 20 = 25 seconds', hi: 'समय = 500 ÷ 20 = 25 सेकंड' },
      ],
      result: { en: 'Answer: 25 seconds ✓', hi: 'उत्तर: 25 सेकंड ✓' },
    },
    commonMistake: {
      en: 'Averaging two speeds. If you go at 60 km/h and return at 40 km/h, the average is 48, not 50, because you spend more time at the slower speed.',
      hi: 'दो चालों का साधारण औसत लेना। 60 किमी/घंटा से जाने और 40 से लौटने पर औसत 48 है, 50 नहीं, क्योंकि धीमी चाल पर अधिक समय लगता है।',
    },
    realWorld: {
      en: 'Delivery apps, flight planning and your phone\'s "arrive by" time all run on this formula.',
      hi: 'डिलीवरी ऐप, उड़ान की योजना और आपके फोन का "कब पहुँचेंगे" समय सब इसी सूत्र पर चलते हैं।',
    },
  },

  {
    id: 'time-work-l3',
    order: 2,
    title: { en: 'Time & Work', hi: 'समय और कार्य' },
    subtitle: { en: 'Think in "part of the job per day"', hi: '"प्रतिदिन काम का भाग" सोचें' },
    origin: {
      en: 'If a job takes 10 days, one day finishes 1/10 of it. Time and Work problems all grow from this one idea, and they appear in every bank, SSC and school exam.',
      hi: 'यदि कोई काम 10 दिन में होता है तो एक दिन में उसका 1/10 होता है। समय और कार्य के सभी प्रश्न इसी एक विचार से बनते हैं और हर बैंक, SSC और स्कूल परीक्षा में आते हैं।',
    },
    steps: [
      { text: { en: 'Turn "days to finish" into "work per day" = 1 ÷ days', hi: '"पूरा करने के दिन" को "प्रतिदिन काम" = 1 ÷ दिन में बदलें' }, example: { en: 'A: 10 days → 1/10 per day. B: 15 days → 1/15 per day.', hi: 'A: 10 दिन → 1/10 प्रतिदिन। B: 15 दिन → 1/15 प्रतिदिन।' } },
      { text: { en: 'Add the per-day work when people work together', hi: 'साथ काम करने पर प्रतिदिन का काम जोड़ें' }, example: { en: '1/10 + 1/15 = 1/6 per day → 6 days together.', hi: '1/10 + 1/15 = 1/6 प्रतिदिन → साथ में 6 दिन।' } },
      { text: { en: 'For pipes, filling is +, emptying is −', hi: 'पाइप में भरना +, खाली करना −' }, example: { en: 'Fills in 6 h, empties in 12 h: 1/6 − 1/12 = 1/12 → 12 hours.', hi: '6 घंटे में भरता, 12 में खाली: 1/6 − 1/12 = 1/12 → 12 घंटे।' } },
    ],
    whyItWorks: {
      en: 'Work is a fixed total, like 1 whole job. Adding the daily parts is simply adding what each person contributes, so the arithmetic mirrors real teamwork.',
      hi: 'काम एक निश्चित कुल है, जैसे 1 पूरा काम। प्रतिदिन के भाग जोड़ना हर व्यक्ति का योगदान जोड़ना है, इसलिए गणित असली टीमवर्क जैसा चलता है।',
    },
    example: {
      title: { en: 'A takes 20 days, B takes 30 days. After 6 days together, A leaves. How many more days does B need?', hi: 'A को 20 दिन, B को 30 दिन लगते हैं। 6 दिन साथ काम के बाद A चला जाता है। B को और कितने दिन लगेंगे?' },
      lines: [
        { en: 'Together per day = 1/20 + 1/30 = 1/12', hi: 'साथ में प्रतिदिन = 1/20 + 1/30 = 1/12' },
        { en: 'In 6 days they do 6/12 = 1/2. Left = 1/2', hi: '6 दिन में 6/12 = 1/2 काम। बचा = 1/2' },
        { en: 'B alone: (1/2) ÷ (1/30) = 15 days', hi: 'अकेला B: (1/2) ÷ (1/30) = 15 दिन' },
      ],
      result: { en: 'Answer: 15 days ✓', hi: 'उत्तर: 15 दिन ✓' },
    },
    commonMistake: {
      en: 'Adding days instead of daily work. A taking 10 days and B taking 15 days does not mean 25 days together.',
      hi: 'दिन जोड़ देना, प्रतिदिन का काम नहीं। A के 10 और B के 15 दिन का अर्थ साथ में 25 दिन नहीं है।',
    },
    realWorld: {
      en: 'Project managers use the same idea to estimate how adding team members changes a deadline.',
      hi: 'प्रोजेक्ट मैनेजर इसी विचार से अनुमान लगाते हैं कि टीम बढ़ाने पर समय सीमा कैसे बदलेगी।',
    },
  },

  {
    id: 'compound-interest-l3',
    order: 3,
    title: { en: 'Compound Interest', hi: 'चक्रवृद्धि ब्याज' },
    subtitle: { en: 'Interest that earns interest', hi: 'ब्याज पर भी ब्याज' },
    origin: {
      en: 'Simple interest pays on the original sum only. Compound interest adds each year\'s interest to the sum, so growth speeds up. This is the idea behind savings, loans and population growth.',
      hi: 'साधारण ब्याज केवल मूलधन पर मिलता है। चक्रवृद्धि ब्याज में हर वर्ष का ब्याज मूलधन में जुड़ जाता है, इसलिए वृद्धि तेज होती है। यही बचत, कर्ज़ और जनसंख्या वृद्धि का आधार है।',
    },
    steps: [
      { text: { en: 'Multiply by (1 + rate) once for each year', hi: 'हर वर्ष (1 + दर) से एक बार गुणा करें' }, example: { en: '₹1000 at 10% for 2 years: 1000 × 1.1 × 1.1 = 1210', hi: '₹1000, 10%, 2 वर्ष: 1000 × 1.1 × 1.1 = 1210' } },
      { text: { en: 'Interest = Amount − Principal', hi: 'ब्याज = मिश्रधन − मूलधन' }, example: { en: '1210 − 1000 = ₹210 compound interest.', hi: '1210 − 1000 = ₹210 चक्रवृद्धि ब्याज।' } },
      { text: { en: 'For half-yearly, halve the rate and double the periods', hi: 'अर्धवार्षिक में दर आधी और अवधि दोगुनी करें' }, example: { en: '10% yearly, half-yearly: 5% for 2 periods.', hi: '10% वार्षिक, अर्धवार्षिक: 5% की 2 अवधियाँ।' } },
    ],
    whyItWorks: {
      en: 'Each year the base is bigger than before, so the same rate gives a larger interest. Multiplying by (1 + rate) captures this in one step.',
      hi: 'हर वर्ष आधार पिछले से बड़ा होता है, इसलिए वही दर अधिक ब्याज देती है। (1 + दर) से गुणा करना इसे एक ही चरण में पकड़ लेता है।',
    },
    example: {
      title: { en: 'Compound interest on ₹10000 at 20% for 2 years', hi: '₹10000 पर 20% से 2 वर्ष का चक्रवृद्धि ब्याज' },
      lines: [
        { en: 'Year 1: 10000 × 1.2 = 12000', hi: 'पहला वर्ष: 10000 × 1.2 = 12000' },
        { en: 'Year 2: 12000 × 1.2 = 14400', hi: 'दूसरा वर्ष: 12000 × 1.2 = 14400' },
        { en: 'Interest = 14400 − 10000 = 4400', hi: 'ब्याज = 14400 − 10000 = 4400' },
      ],
      result: { en: 'Answer: ₹4400 ✓', hi: 'उत्तर: ₹4400 ✓' },
    },
    commonMistake: {
      en: 'Using simple interest by accident, or adding the rates (10% + 10% = 20%). Two years at 10% grows by 21%, not 20%.',
      hi: 'गलती से साधारण ब्याज लगाना, या दरें जोड़ना (10% + 10% = 20%)। 10% पर दो वर्ष में 21% वृद्धि होती है, 20% नहीं।',
    },
    realWorld: {
      en: 'Fixed deposits, education loans and credit-card dues all grow this way, which is why starting to save early matters.',
      hi: 'फिक्स्ड डिपॉजिट, शिक्षा ऋण और क्रेडिट कार्ड का बकाया सब इसी तरह बढ़ते हैं, इसीलिए जल्दी बचत शुरू करना महत्वपूर्ण है।',
    },
  },

  {
    id: 'mixture-alligation-l3',
    order: 4,
    title: { en: 'Mixture & Alligation', hi: 'मिश्रण और एलिगेशन' },
    subtitle: { en: 'Blending to hit a target', hi: 'लक्ष्य पाने के लिए मिश्रण' },
    origin: {
      en: 'Shopkeepers blend two grades to sell at a middle price, and chemists dilute solutions to a target strength. Alligation is a shortcut that gives the mixing ratio in one line.',
      hi: 'दुकानदार दो किस्मों को मिलाकर बीच के भाव पर बेचते हैं और रसायनज्ञ घोल को लक्षित सांद्रता तक पतला करते हैं। एलिगेशन एक शॉर्टकट है जो मिश्रण का अनुपात एक पंक्ति में देता है।',
    },
    steps: [
      { text: { en: 'Find the mean price: total cost ÷ total quantity', hi: 'माध्य मूल्य निकालें: कुल लागत ÷ कुल मात्रा' }, example: { en: '2 kg at ₹30 + 3 kg at ₹40 = 180 ÷ 5 = ₹36 per kg', hi: '₹30 के 2 किग्रा + ₹40 के 3 किग्रा = 180 ÷ 5 = ₹36 प्रति किग्रा' } },
      { text: { en: 'Alligation: cheaper : dearer = (dearer − mean) : (mean − cheaper)', hi: 'एलिगेशन: सस्ता : महँगा = (महँगा − माध्य) : (माध्य − सस्ता)' }, example: { en: '₹30 and ₹50 to make ₹42 → (50 − 42) : (42 − 30) = 8 : 12 = 2 : 3', hi: '₹30 और ₹50 से ₹42 → (50 − 42) : (42 − 30) = 8 : 12 = 2 : 3' } },
      { text: { en: 'Track the pure part (milk, acid) when water is added; it does not change', hi: 'पानी मिलाने पर शुद्ध भाग (दूध, अम्ल) को ट्रैक करें; वह बदलता नहीं' }, example: { en: '20 L of 25% alcohol has 5 L alcohol. Add 5 L water: 5 ÷ 25 = 20%.', hi: '25% अल्कोहल वाले 20 लीटर में 5 लीटर अल्कोहल है। 5 लीटर पानी जोड़ें: 5 ÷ 25 = 20%।' } },
    ],
    whyItWorks: {
      en: 'The mean sits between the two prices, and the distances on each side balance like a see-saw. The cross-subtraction in alligation reads those distances directly.',
      hi: 'माध्य दोनों भावों के बीच होता है और दोनों ओर की दूरियाँ झूले की तरह संतुलित होती हैं। एलिगेशन की क्रॉस-घटाव इन्हीं दूरियों को सीधे पढ़ता है।',
    },
    example: {
      title: { en: 'In what ratio must rice at ₹32 and ₹44 be mixed to get ₹36 rice?', hi: '₹32 और ₹44 के चावल किस अनुपात में मिलाएँ कि ₹36 का चावल मिले?' },
      lines: [
        { en: 'Cheaper = 32, dearer = 44, mean = 36', hi: 'सस्ता = 32, महँगा = 44, माध्य = 36' },
        { en: 'Cheaper : dearer = (44 − 36) : (36 − 32) = 8 : 4', hi: 'सस्ता : महँगा = (44 − 36) : (36 − 32) = 8 : 4' },
      ],
      result: { en: 'Answer: 2 : 1 ✓', hi: 'उत्तर: 2 : 1 ✓' },
    },
    commonMistake: {
      en: 'Swapping the ratio. The mean is closer to the cheaper price here, so you need MORE of the cheaper one: 2 parts cheaper, 1 part dearer.',
      hi: 'अनुपात उलट देना। यहाँ माध्य सस्ते भाव के करीब है, इसलिए सस्ता अधिक चाहिए: 2 भाग सस्ता, 1 भाग महँगा।',
    },
    realWorld: {
      en: 'Tea blenders, paint shops, pharmacists and dairy farms all use alligation to hit a price or strength.',
      hi: 'चाय ब्लेंडर, पेंट की दुकानें, फार्मासिस्ट और डेयरी फार्म सब भाव या सांद्रता पाने के लिए एलिगेशन का उपयोग करते हैं।',
    },
  },

  {
    id: 'hcf-lcm-l3',
    order: 5,
    title: { en: 'HCF & LCM Applications', hi: 'म.स.प. और ल.स.प. के अनुप्रयोग' },
    subtitle: { en: 'Which one does the story need?', hi: 'कहानी को कौन सा चाहिए?' },
    origin: {
      en: 'HCF and LCM are easy to calculate; the real skill is knowing which one a word problem wants. Splitting into the biggest equal pieces needs HCF. Events that repeat and meet again need LCM.',
      hi: 'म.स.प. और ल.स.प. निकालना आसान है; असली कौशल यह पहचानना है कि शब्द-प्रश्न को कौन सा चाहिए। सबसे बड़े बराबर टुकड़े करने में म.स.प. और दोहराई घटनाओं के फिर मिलने में ल.स.प. लगता है।',
    },
    steps: [
      { text: { en: '"Largest / greatest / longest equal pieces" → HCF', hi: '"सबसे बड़ा / अधिकतम / सबसे लंबे बराबर टुकड़े" → म.स.प.' }, example: { en: 'Ropes of 48 cm and 72 cm cut into longest equal pieces → HCF = 24 cm.', hi: '48 और 72 सेमी की रस्सियों के सबसे लंबे बराबर टुकड़े → म.स.प. = 24 सेमी।' } },
      { text: { en: '"Smallest / together again / next meet" → LCM', hi: '"सबसे छोटी / फिर साथ / अगली बार मिलना" → ल.स.प.' }, example: { en: 'Bells every 6 and 8 minutes ring together again after LCM = 24 minutes.', hi: '6 और 8 मिनट पर बजने वाली घंटियाँ ल.स.प. = 24 मिनट बाद फिर साथ बजेंगी।' } },
      { text: { en: 'Remainder problems: subtract (for HCF) or add (for LCM) the remainder', hi: 'शेषफल वाले प्रश्न: म.स.प. में शेषफल घटाएँ, ल.स.प. में जोड़ें' }, example: { en: 'Leaves remainder 3 when divided by 8, 12, 16 → LCM 48 + 3 = 51.', hi: '8, 12, 16 से भाग देने पर शेषफल 3 → ल.स.प. 48 + 3 = 51।' } },
    ],
    whyItWorks: {
      en: 'HCF is the biggest block that fits into every number exactly. LCM is the first place where all the repeating cycles line up. Reading the story for "biggest block" or "line up again" tells you the tool.',
      hi: 'म.स.प. वह सबसे बड़ा खंड है जो हर संख्या में पूरा बैठता है। ल.स.प. वह पहला स्थान है जहाँ सभी दोहराते चक्र एक साथ मिलते हैं। कहानी में "सबसे बड़ा खंड" या "फिर साथ" पढ़कर औज़ार पता चलता है।',
    },
    example: {
      title: { en: 'Two traffic lights change every 48 s and 72 s together at 8:00:00. When next together?', hi: 'दो ट्रैफिक लाइटें हर 48 और 72 सेकंड पर 8:00:00 पर साथ बदलीं। अगली बार कब साथ?' },
      lines: [
        { en: 'They repeat, so use LCM', hi: 'वे दोहराती हैं, इसलिए ल.स.प.' },
        { en: '48 = 2⁴ × 3 and 72 = 2³ × 3². LCM = 2⁴ × 3² = 144 s', hi: '48 = 2⁴ × 3 और 72 = 2³ × 3²। ल.स.प. = 2⁴ × 3² = 144 सेकंड' },
        { en: '144 s = 2 min 24 s', hi: '144 सेकंड = 2 मिनट 24 सेकंड' },
      ],
      result: { en: 'Answer: 8:02:24 ✓', hi: 'उत्तर: 8:02:24 ✓' },
    },
    commonMistake: {
      en: 'Using LCM when the problem asks for the largest equal piece. Ask: am I splitting something (HCF) or waiting for a repeat (LCM)?',
      hi: 'सबसे बड़े बराबर टुकड़े के प्रश्न में ल.स.प. लगा देना। पूछें: मैं कुछ बाँट रहा हूँ (म.स.प.) या दोहराव का इंतज़ार कर रहा हूँ (ल.स.प.)?',
    },
    realWorld: {
      en: 'Bus timetables, tiling a floor and planning shift rosters all come down to HCF and LCM.',
      hi: 'बस की समय-सारणी, फर्श पर टाइल लगाना और शिफ्ट रोस्टर बनाना सब म.स.प. और ल.स.प. पर आधारित हैं।',
    },
  },

  {
    id: 'syllogisms-basic-l3',
    order: 6,
    title: { en: 'Syllogisms (Basic)', hi: 'न्यायवाक्य (मूल)' },
    subtitle: { en: 'What must be true, and nothing more', hi: 'जो अवश्य सत्य हो, उससे अधिक नहीं' },
    origin: {
      en: 'A syllogism gives you two or three statements and asks which conclusions follow for sure. It trains you to accept only what the statements force, never what merely sounds likely.',
      hi: 'न्यायवाक्य में दो या तीन कथन दिए जाते हैं और पूछा जाता है कि कौन से निष्कर्ष निश्चित रूप से निकलते हैं। यह सिखाता है कि केवल वही मानें जो कथन विवश करते हैं, जो सिर्फ संभावित लगे वह नहीं।',
    },
    steps: [
      { text: { en: 'Picture each statement as circles: "All A are B" puts the A circle inside the B circle', hi: 'हर कथन को वृत्तों में सोचें: "सभी A, B हैं" में A का वृत्त B के अंदर है' }, example: { en: 'All pens are books, all books are tables → pens ⊂ books ⊂ tables.', hi: 'सभी कलमें किताबें, सभी किताबें मेज़ें → कलमें ⊂ किताबें ⊂ मेज़ें।' } },
      { text: { en: 'Know the safe moves: All A are B gives Some B are A; No A is B gives No B is A', hi: 'सुरक्षित चालें जानें: सभी A, B हैं से कुछ B, A हैं; कोई A, B नहीं से कोई B, A नहीं' }, example: { en: 'All roses are flowers ⇒ Some flowers are roses.', hi: 'सभी गुलाब फूल हैं ⇒ कुछ फूल गुलाब हैं।' } },
      { text: { en: 'Reject any jump the circles allow to fail: "some" never becomes "all"', hi: 'जो छलांग वृत्तों में गलत हो सकती है उसे अस्वीकार करें: "कुछ" कभी "सभी" नहीं बनता' }, example: { en: 'Some A are B and some B are C does not give any link between A and C.', hi: 'कुछ A, B हैं और कुछ B, C हैं से A और C का कोई संबंध नहीं निकलता।' } },
    ],
    whyItWorks: {
      en: 'Circles let you test whether a conclusion holds in EVERY possible drawing. If even one valid drawing breaks it, the conclusion is not certain.',
      hi: 'वृत्त आपको जाँचने देते हैं कि निष्कर्ष हर संभव चित्र में सही है या नहीं। यदि एक भी वैध चित्र उसे तोड़ दे तो निष्कर्ष निश्चित नहीं है।',
    },
    example: {
      title: { en: 'Some A are B. All B are C. I: Some A are C. II: All A are C.', hi: 'कुछ A, B हैं। सभी B, C हैं। I: कुछ A, C हैं। II: सभी A, C हैं।' },
      lines: [
        { en: 'The A that are B sit inside B, and B is inside C', hi: 'जो A, B हैं वे B के अंदर हैं और B, C के अंदर है' },
        { en: 'So those A are C: I follows', hi: 'इसलिए वे A, C हैं: I सही' },
        { en: 'Other A may be outside B and C: II is not certain', hi: 'बाकी A, B और C के बाहर हो सकते हैं: II निश्चित नहीं' },
      ],
      result: { en: 'Answer: Only I follows ✓', hi: 'उत्तर: केवल I सही ✓' },
    },
    commonMistake: {
      en: 'Using real-world knowledge. Judge only what the statements say, even if a statement sounds silly like "All pens are tables".',
      hi: 'असली दुनिया का ज्ञान लगाना। केवल वही देखें जो कथन कहते हैं, चाहे कथन "सभी कलमें मेज़ें हैं" जैसा अजीब लगे।',
    },
    realWorld: {
      en: 'Lawyers, programmers and doctors use the same discipline when they check whether a rule really applies to a case.',
      hi: 'वकील, प्रोग्रामर और डॉक्टर यही अनुशासन अपनाते हैं जब वे जाँचते हैं कि कोई नियम सचमुच किसी मामले पर लागू होता है या नहीं।',
    },
  },

  {
    id: 'seating-linear-l3',
    order: 7,
    title: { en: 'Seating Arrangement (Linear)', hi: 'बैठक व्यवस्था (रैखिक)' },
    subtitle: { en: 'Place people one clue at a time', hi: 'एक-एक संकेत से लोगों को बिठाएँ' },
    origin: {
      en: 'A row of people and a handful of clues: who sits where? The puzzle rewards patience. Draw numbered boxes, fix the sure facts first, and the rest falls into place.',
      hi: 'लोगों की एक पंक्ति और कुछ संकेत: कौन कहाँ बैठा है? यह पहेली धैर्य का इनाम देती है। गिने हुए खाने बनाएँ, पहले पक्के तथ्य भरें, बाकी अपने आप बैठ जाता है।',
    },
    steps: [
      { text: { en: 'Draw numbered boxes (1 to n) and fill the fixed clues first: ends, middle, "second from left"', hi: 'गिने हुए खाने (1 से n) बनाएँ और पहले पक्के संकेत भरें: छोर, बीच, "बाएँ से दूसरा"' }, example: { en: '"B is at the right end" → box 5 = B (in a row of 5).', hi: '"B दाएँ छोर पर है" → खाना 5 = B (5 की पंक्ति में)।' } },
      { text: { en: 'Handle "immediately left/right" as a pair that moves together', hi: '"ठीक बाएँ/दाएँ" को ऐसी जोड़ी मानें जो साथ चलती है' }, example: { en: '"A is immediately left of B" with B at box 5 → A is box 4.', hi: '"A, B के ठीक बाएँ" और B खाना 5 पर → A खाना 4।' } },
      { text: { en: 'Use the total formula: Total = position from left + position from right − 1', hi: 'कुल का सूत्र: कुल = बाएँ से स्थान + दाएँ से स्थान − 1' }, example: { en: '3rd from left and 4th from right → 3 + 4 − 1 = 6 people.', hi: 'बाएँ से तीसरा और दाएँ से चौथा → 3 + 4 − 1 = 6 व्यक्ति।' } },
    ],
    whyItWorks: {
      en: 'Each clue removes some possibilities. Fixed clues remove the most, so starting with them leaves almost nothing to guess.',
      hi: 'हर संकेत कुछ संभावनाएँ हटाता है। पक्के संकेत सबसे अधिक हटाते हैं, इसलिए उनसे शुरू करने पर अनुमान लगाने को लगभग कुछ नहीं बचता।',
    },
    example: {
      title: { en: 'A–E in a row. B at the right end, A immediately left of B, C in the middle, E not at the left end. Who is at the left end?', hi: 'A–E एक पंक्ति में। B दाएँ छोर पर, A ठीक B के बाएँ, C बीच में, E बाएँ छोर पर नहीं। बाएँ छोर पर कौन?' },
      lines: [
        { en: 'Box 5 = B, box 4 = A, box 3 = C', hi: 'खाना 5 = B, खाना 4 = A, खाना 3 = C' },
        { en: 'D and E take boxes 1 and 2', hi: 'D और E खाना 1 और 2 में हैं' },
        { en: 'E is not at the left end, so box 1 = D', hi: 'E बाएँ छोर पर नहीं, इसलिए खाना 1 = D' },
      ],
      result: { en: 'Answer: D ✓', hi: 'उत्तर: D ✓' },
    },
    commonMistake: {
      en: 'Mixing up left and right, or forgetting everyone faces north (so your left is the sitter\'s left). Read each clue twice.',
      hi: 'बाएँ-दाएँ में गड़बड़ करना, या यह भूलना कि सब उत्तर की ओर मुख करके हैं। हर संकेत दो बार पढ़ें।',
    },
    realWorld: {
      en: 'Event planners, exam hall seating and queue management use the same step-by-step placement.',
      hi: 'इवेंट प्लानर, परीक्षा हॉल की बैठक और कतार प्रबंधन इसी चरण-दर-चरण स्थान निर्धारण का उपयोग करते हैं।',
    },
  },

  {
    id: 'data-interpretation-l3',
    order: 8,
    title: { en: 'Data Interpretation (Bar/Pie Basics)', hi: 'डेटा व्याख्या (बार/पाई मूल)' },
    subtitle: { en: 'Read first, calculate second', hi: 'पहले पढ़ें, फिर गणना करें' },
    origin: {
      en: 'Charts pack numbers into pictures. A bar shows how much, a pie shows what share. Questions ask you to read values, then find totals, differences, averages and percentage changes.',
      hi: 'चार्ट संख्याओं को चित्र में बदलते हैं। बार बताता है कितना, पाई बताती है कितना हिस्सा। प्रश्न मान पढ़ने के बाद कुल, अंतर, औसत और प्रतिशत परिवर्तन पूछते हैं।',
    },
    steps: [
      { text: { en: 'Read the title, units and labels before any number', hi: 'किसी संख्या से पहले शीर्षक, इकाई और लेबल पढ़ें' }, example: { en: '"Books sold in a week" → values are numbers of books, not rupees.', hi: '"एक सप्ताह में बिकी किताबें" → मान किताबों की संख्या हैं, रुपये नहीं।' } },
      { text: { en: 'For a pie: share % × total = value, and share % × 360° = angle', hi: 'पाई के लिए: हिस्सा % × कुल = मान और हिस्सा % × 360° = कोण' }, example: { en: '30% of ₹40000 = ₹12000; 30% of 360° = 108°.', hi: '₹40000 का 30% = ₹12000; 360° का 30% = 108°।' } },
      { text: { en: 'Percentage change = (new − old) ÷ old × 100', hi: 'प्रतिशत परिवर्तन = (नया − पुराना) ÷ पुराना × 100' }, example: { en: '400 → 460: 60 ÷ 400 × 100 = 15%.', hi: '400 → 460: 60 ÷ 400 × 100 = 15%।' } },
    ],
    whyItWorks: {
      en: 'Most DI questions need only two or three simple operations. Reading carefully saves far more time than fast arithmetic.',
      hi: 'अधिकतर DI प्रश्नों में केवल दो-तीन सरल संक्रियाएँ चाहिए। ध्यान से पढ़ना तेज गणना से कहीं अधिक समय बचाता है।',
    },
    example: {
      title: { en: 'School strength 2021 → 2022: A 400 → 460, B 500 → 550, C 300 → 390. Which grew the most in percent?', hi: 'स्कूल संख्या 2021 → 2022: A 400 → 460, B 500 → 550, C 300 → 390। किसमें प्रतिशत वृद्धि सबसे अधिक?' },
      lines: [
        { en: 'A: 60 ÷ 400 = 15%', hi: 'A: 60 ÷ 400 = 15%' },
        { en: 'B: 50 ÷ 500 = 10%', hi: 'B: 50 ÷ 500 = 10%' },
        { en: 'C: 90 ÷ 300 = 30%', hi: 'C: 90 ÷ 300 = 30%' },
      ],
      result: { en: 'Answer: School C ✓', hi: 'उत्तर: स्कूल C ✓' },
    },
    commonMistake: {
      en: 'Comparing raw increases instead of percentages. B added 50 students against A\'s 60, but percentages depend on the starting size.',
      hi: 'प्रतिशत की जगह सीधी वृद्धि की तुलना करना। प्रतिशत शुरुआती आकार पर निर्भर करता है।',
    },
    realWorld: {
      en: 'News graphs, school report cards and business dashboards all rely on reading charts correctly.',
      hi: 'समाचार के ग्राफ, स्कूल रिपोर्ट कार्ड और बिज़नेस डैशबोर्ड सब चार्ट सही पढ़ने पर निर्भर हैं।',
    },
  },

  {
    id: 'number-system-l3',
    order: 9,
    title: { en: 'Number System (Divisibility, Remainders)', hi: 'संख्या पद्धति (विभाज्यता, शेषफल)' },
    subtitle: { en: 'Shortcuts hidden in digits', hi: 'अंकों में छिपे शॉर्टकट' },
    origin: {
      en: 'Numbers carry patterns: digit sums, last digits, repeating cycles. Knowing them lets you answer in seconds what long division would take minutes to do.',
      hi: 'संख्याओं में पैटर्न होते हैं: अंकों का योग, अंतिम अंक, दोहराते चक्र। इन्हें जानकर आप सेकंडों में वह उत्तर देते हैं जिसमें लंबे भाग में मिनट लगते हैं।',
    },
    steps: [
      { text: { en: 'Learn the quick tests: 2 (last digit even), 3 and 9 (digit sum), 4 (last two digits), 5 (ends in 0 or 5), 11 (alternate digit sum)', hi: 'तेज जाँचें: 2 (अंतिम अंक सम), 3 और 9 (अंकों का योग), 4 (अंतिम दो अंक), 5 (0 या 5 पर अंत), 11 (एकांतर अंकों का योग)' }, example: { en: '231: 2 + 3 + 1 = 6, so divisible by 3.', hi: '231: 2 + 3 + 1 = 6, इसलिए 3 से विभाज्य।' } },
      { text: { en: 'Use the unit-digit cycle for powers: it repeats every 4', hi: 'घातों के लिए इकाई अंक का चक्र: हर 4 बाद दोहराता है' }, example: { en: '3 → 3, 9, 7, 1. For 3¹⁰¹: 101 ÷ 4 leaves 1, so unit digit is 3.', hi: '3 → 3, 9, 7, 1। 3¹⁰¹ के लिए: 101 ÷ 4 में शेष 1, इसलिए इकाई अंक 3।' } },
      { text: { en: 'Remainders multiply and add just like numbers', hi: 'शेषफल संख्याओं की तरह गुणा और जोड़ होते हैं' }, example: { en: 'Remainder 5 mod 7, doubled: 10 mod 7 = 3.', hi: '7 से शेषफल 5, दोगुना: 10 mod 7 = 3।' } },
    ],
    whyItWorks: {
      en: 'Our number system is built on 10, so 9 and 3 see only digit sums, and 2, 4, 5 see only the last digits. Cycles appear because remainders can only repeat.',
      hi: 'हमारी संख्या पद्धति 10 पर आधारित है, इसलिए 9 और 3 केवल अंकों का योग देखते हैं और 2, 4, 5 केवल अंतिम अंक। चक्र इसलिए बनते हैं क्योंकि शेषफल केवल दोहरा सकते हैं।',
    },
    example: {
      title: { en: 'What is the unit digit of 2²⁰²⁴?', hi: '2²⁰²⁴ का इकाई अंक क्या है?' },
      lines: [
        { en: 'Unit digits of powers of 2 repeat: 2, 4, 8, 6', hi: '2 की घातों के इकाई अंक दोहराते हैं: 2, 4, 8, 6' },
        { en: '2024 ÷ 4 leaves remainder 0, so take the 4th in the cycle', hi: '2024 ÷ 4 में शेषफल 0, इसलिए चक्र का चौथा लें' },
      ],
      result: { en: 'Answer: 6 ✓', hi: 'उत्तर: 6 ✓' },
    },
    commonMistake: {
      en: 'When the power leaves remainder 0 on dividing by 4, picking the first digit of the cycle instead of the last.',
      hi: 'जब घात को 4 से भाग देने पर शेषफल 0 आए तो चक्र का पहला अंक चुन लेना, अंतिम की जगह।',
    },
    realWorld: {
      en: 'Check digits on bank accounts, barcodes and ID numbers use these same divisibility ideas to catch typing errors.',
      hi: 'बैंक खातों, बारकोड और पहचान संख्याओं के चेक-डिजिट टाइपिंग की गलतियाँ पकड़ने के लिए यही विभाज्यता के विचार लगाते हैं।',
    },
  },

  {
    id: 'statement-conclusion-l3',
    order: 10,
    title: { en: 'Statement & Conclusion', hi: 'कथन और निष्कर्ष' },
    subtitle: { en: 'Does it truly follow?', hi: 'क्या यह सचमुच निकलता है?' },
    origin: {
      en: 'Given a statement, which conclusions are guaranteed? This is critical thinking in pure form: separate what is said from what you assume.',
      hi: 'कथन दिया है तो कौन से निष्कर्ष निश्चित हैं? यह शुद्ध आलोचनात्मक चिंतन है: जो कहा गया है उसे अपनी मान्यता से अलग करें।',
    },
    steps: [
      { text: { en: 'Use only the information in the statement, not outside knowledge', hi: 'केवल कथन की जानकारी का उपयोग करें, बाहरी ज्ञान का नहीं' }, example: { en: '"Most birds fly" does not prove that every bird flies.', hi: '"अधिकतर पक्षी उड़ते हैं" से यह सिद्ध नहीं होता कि हर पक्षी उड़ता है।' } },
      { text: { en: 'Watch the quantity words: all, some, most, only, at least', hi: 'मात्रा के शब्द देखें: सभी, कुछ, अधिकतर, केवल, कम से कम' }, example: { en: '"Only those with tickets can enter" → no ticket means cannot enter, but a ticket alone is not enough.', hi: '"केवल टिकट वाले प्रवेश कर सकते हैं" → टिकट नहीं तो प्रवेश नहीं, पर केवल टिकट पर्याप्त नहीं।' } },
      { text: { en: 'Beware reversing "if–then": "If you study you pass" does not mean "if you passed you studied"', hi: '"यदि–तो" को उलटने से सावधान: "पढ़ोगे तो पास" का अर्थ "पास हुए तो पढ़े" नहीं' }, example: { en: 'Neeta passed → she may or may not have studied.', hi: 'नीता पास हुई → उसने पढ़ाई की हो भी सकती है, नहीं भी।' } },
    ],
    whyItWorks: {
      en: 'A conclusion is certain only if it is true in every situation the statement allows. Quantity words decide how many situations are allowed.',
      hi: 'निष्कर्ष तभी निश्चित है जब वह कथन द्वारा अनुमत हर स्थिति में सत्य हो। मात्रा के शब्द तय करते हैं कि कितनी स्थितियाँ अनुमत हैं।',
    },
    example: {
      title: { en: 'In a group of 30, 18 like tea and 15 like coffee, everyone likes at least one. I: Exactly 3 like both. II: 12 like only tea.', hi: '30 के समूह में 18 चाय और 15 कॉफी पसंद करते हैं, हर कोई कम से कम एक। I: ठीक 3 दोनों पसंद करते हैं। II: 12 केवल चाय पसंद करते हैं।' },
      lines: [
        { en: 'Both = 18 + 15 − 30 = 3: I is true', hi: 'दोनों = 18 + 15 − 30 = 3: I सही' },
        { en: 'Only tea = 18 − 3 = 15, not 12: II is false', hi: 'केवल चाय = 18 − 3 = 15, 12 नहीं: II गलत' },
      ],
      result: { en: 'Answer: Only I follows ✓', hi: 'उत्तर: केवल I सही ✓' },
    },
    commonMistake: {
      en: 'Accepting a conclusion because it sounds sensible. A sensible guess is still a guess; only certainty counts.',
      hi: 'किसी निष्कर्ष को इसलिए मान लेना कि वह समझदारी भरा लगता है। समझदार अनुमान भी अनुमान है; केवल निश्चितता मायने रखती है।',
    },
    realWorld: {
      en: 'Reading news, contracts and survey results safely means checking what a claim actually says versus what it only suggests.',
      hi: 'समाचार, अनुबंध और सर्वे के परिणाम सुरक्षित रूप से पढ़ने का अर्थ है यह जाँचना कि दावा वास्तव में क्या कहता है और केवल क्या संकेत देता है।',
    },
  },
];

export function getLevel3ChapterContent(chapterId) {
  return RA_LEVEL3_CHAPTERS.find((c) => c.id === chapterId) || null;
}
