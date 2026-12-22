import type { ChapterLongNotes } from './science';

export const EXTRA_LONG_NOTES: Record<string, ChapterLongNotes> = {
  // === MATHS PART 2 (Ganita Prakash Part 2) ===
  'mat-13': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Detailed Concept Guide: Comparing Quantities',
        points: [
          'Every time you compare two lengths, prices, marks, or ingredients in real life, you are using ratios, decimals, or percentages. Decimals make division precise, ratios show relative share, and percentages express everything on a universal 0–100 scale so comparing 18/25 with 23/30 becomes effortless.',
          'Golden rule of ratios: ALWAYS convert both quantities into the exact same unit before writing a : b. For example, comparing 45 minutes to 2 hours means 45 : 120, which simplifies by dividing by HCF (15) to 3 : 8 — never 45 : 2!',
          'Percentages connect directly to everyday life: battery charge (82%), cricket strike rates, rainfall change, GST/taxes, and festival shopping discounts.',
        ],
        formulaOrQuote: 'Percentage = (Part ÷ Whole) × 100 | Ratio a : b = a/b (same units only)',
      },
      {
        heading: 'Step-by-Step Worked Examples',
        points: [
          'Example 1 (Ratio Split): Divide ₹600 between Aarav and Diya in the ratio 2 : 3. Total parts = 2 + 3 = 5. One part = ₹600 ÷ 5 = ₹120. Aarav gets 2 × ₹120 = ₹240; Diya gets 3 × ₹120 = ₹360. Check: 240 + 360 = ₹600 ✓.',
          'Example 2 (Percentage Change): A bicycle’s price rises from ₹4,000 to ₹4,600. Increase = ₹600. % Increase = (600 ÷ 4000) × 100 = 15%!',
          'Example 3 (Unitary Method): If 8 notebooks cost ₹280, what do 11 notebooks cost? Cost of 1 notebook = ₹280 ÷ 8 = ₹35. Cost of 11 notebooks = 11 × ₹35 = ₹385.',
        ],
      },
      {
        heading: 'Common Exam Mistakes & Memory Tricks',
        points: [
          'Mistake 1: Swapping the order of a ratio. "Boys to Girls = 2 : 3" is NOT the same as "Girls to Boys = 2 : 3". Always write labels first!',
          'Mistake 2: Dividing by the NEW value instead of the ORIGINAL value when calculating percentage increase or decrease.',
          'Quick Mental Trick: To find 15% of any number, find 10% (shift decimal left by 1), halve it for 5%, and add both! (15% of 320 = 32 + 16 = 48).',
        ],
      },
    ],
  },
  'mat-14': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Turning Raw Data Into Clear Stories',
        points: [
          'Numbers scattered in a notebook are hard to read — graphs turn them into instant stories! Pick Bar Graphs for categories (sports, marks), Double Bar Graphs for comparing two groups side by side, Line Graphs for continuous trends over time (weather, height), and Pie Charts for slices of one whole (100% = 360°).',
          'Before drawing any graph, decide a clean uniform scale (e.g., 1 cm = 10 students), start the vertical axis at 0 whenever possible so visual heights stay honest, and ALWAYS add a title, axis labels, units, and legend.',
        ],
        formulaOrQuote: 'Pie Angle = (Value ÷ Total) × 360° | Probability P(E) = Favourable ÷ Total',
      },
      {
        heading: 'Step-by-Step Worked Examples (Mean, Pie & Chance)',
        points: [
          'Example 1 (Pie Sector): In a survey of 40 students, 10 prefer cycling. Angle = (10 ÷ 40) × 360° = 90° (exactly a quarter circle!).',
          'Example 2 (Double Event Chance): A spinner has 8 equal wedges: 3 blue, 2 green, 2 yellow, 1 red. P(blue) = 3/8. P(not red) = 7/8. Notice P(red) + P(not red) = 1/8 + 7/8 = 1!',
          'Example 3 (Mean / Average Check): Scores of 5 friends are 12, 18, 15, 20, 15. Mean = 80 ÷ 5 = 16.',
        ],
      },
      {
        heading: 'Common Exam Mistakes & Memory Tricks',
        points: [
          'Mistake 1: Giving a probability larger than 1 or written negatively — impossible! Every probability sits strictly between 0 and 1 (0% to 100%).',
          'Mistake 2: Using a pie chart when values do NOT belong to a single whole (e.g., marks out of 100 in 5 separate subjects should be a bar graph, not a pie chart).',
          'Check Habit: Always verify pie chart angles add up to 360° and probabilities add up to 1.',
        ],
      },
    ],
  },
  'mat-15': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Mastery of Compass & Straightedge Geometry',
        points: [
          'Geometric constructions train accuracy without guessing! Keep your pencil tip sharp, tighten the compass hinge so the radius never slips mid-arc, and leave light construction arcs visible so your teacher sees every step.',
          'Every point on a perpendicular bisector is equidistant from BOTH endpoints of the segment — which is why engineers use it to place water towers or clinics equally far from two villages!',
          'Every point on an angle bisector is equidistant from BOTH arms of the angle.',
        ],
        formulaOrQuote: 'Regular Polygon Interior Angle = ((n – 2) × 180°) ÷ n | Must divide 360° evenly to tile alone',
      },
      {
        heading: 'Step-by-Step Constructions & Tiling Logic',
        points: [
          'Perpendicular Bisector of AB: (1) Open compass slightly more than half of AB. (2) Draw arcs above and below AB from A. (3) Keeping the exact same radius, cut those arcs from B. (4) Join both crossing points — it splits AB cleanly at 90°!',
          'Semi-Regular Tessellations: Even though octagons (135°) cannot tile alone, octagons + squares DO tile cleanly! At every vertex: 135° + 135° + 90° = 360°!',
          'Regular Hexagon in a Circle: Draw a circle of radius r, pick any starting point, and step radius r around the edge 6 times — connect the 6 points.',
        ],
      },
      {
        heading: 'Real-World Heritage & Exam Pitfalls',
        points: [
          'Spot symmetry and tessellations in honeycombs (hexagons), floor tiles (squares/rectangles), Jaipur jaali lattices, and Tamil Nadu kolam patterns.',
          'Common Pitfall: Forgetting to label vertices, arc intersections, and right-angle symbols (∟) — neat labelling earns full marks!',
        ],
      },
    ],
  },

  // === SST PART 2 (Exploring Society: India and Beyond Part 2) ===
  'sst-13': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Deep Dive: How India’s Geography Shapes Farming',
        points: [
          'Agriculture supports nearly half of India’s workforce and connects geography, climate, soil science, and tradition. From terraced rice paddies in the Himalayas to sugarcane belts in Uttar Pradesh and spice gardens in Kerala, farmers adapt ingeniously to local rain and terrain.',
          'Why monsoons matter: Over half of India’s net sown area still depends directly or indirectly on seasonal rains. A strong monsoon fills tanks, recharges groundwater, and powers Kharif harvests — while weak rains demand drought-hardy millets (jowar, bajra, ragi).',
        ],
        formulaOrQuote: 'Kharif (June–Oct, Rainy) · Rabi (Nov–Apr, Winter) · Zaid (Mar–June, Short Summer)',
      },
      {
        heading: 'Soil Profiles & Sustainable Innovation',
        points: [
          'Alluvial soil (Indo-Gangetic plain): renewed by river silt, rich in potash, superb for wheat, rice, and sugarcane.',
          'Black regur soil (Deccan Plateau): deep cracks in summer aerate the soil, holds moisture deeply for cotton and pulses.',
          'Red & Laterite soils (peninsula & high-rainfall slopes): enriched with organic compost, support millets, groundnut, tea, and coffee.',
          'Future of farming: Zero-budget natural compost, vermicompost, solar water pumps, soil-health cards, and drip irrigation cut water use by up to 50% while protecting rivers from chemical runoff.',
        ],
      },
      {
        heading: 'Key Exam Comparisons & Map Tips',
        points: [
          'Always be ready to contrast Kharif vs Rabi with sowing month, harvest month, climate need, and 2 example crops each.',
          'Real-Life Connection: Ask at home which grains on your dinner plate (wheat roti, rice dal, bajra khichdi) come from Rabi vs Kharif!',
        ],
      },
    ],
  },
  'sst-14': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Understanding India’s Strategic Neighbourhood',
        points: [
          'India sits at the heart of South Asia and commands a central peninsula projecting deep into the Indian Ocean — giving us natural land links to West, Central, and East Asia plus maritime highways connecting Africa, Europe, and Southeast Asia.',
          'Exact border snapshot (7 land neighbours): Bangladesh (~4,096 km, longest), China, Pakistan, Nepal, Myanmar, Bhutan, and Afghanistan (~106 km, shortest, northwest tip). Plus 2 island neighbours across the Indian Ocean: Sri Lanka and the Maldives.',
        ],
        formulaOrQuote: 'Land Length Order Trick: "Bachpan Mein MBA" (Bangladesh, China, Pakistan, Nepal, Myanmar, Bhutan, Afghanistan)',
      },
      {
        heading: 'Shared Ecology, Culture & People-to-People Ties',
        points: [
          'Himalayan rivers (Indus, Ganga, Brahmaputra) ignore political borders — linking glaciers, farms, and deltas across multiple neighbours.',
          'Cultural bridges include ancient Nalanda & Taxila scholarship, Buddhist heritage connecting India–Nepal–Sri Lanka–Bhutan–Myanmar, shared music, spices, textiles, and warm family ties across borders.',
        ],
      },
      {
        heading: 'Regional Cooperation & Exam Tips',
        points: [
          'Disaster alerts (cyclones, floods), power sharing (Bhutan’s clean hydroelectricity), cross-border trains/bridges, and medical/student exchanges show how peaceful cooperation lifts every citizen.',
          'Map Practice Tip: Trace clockwise from Pakistan → Afghanistan → China → Nepal → Bhutan → Myanmar → Bangladesh → Sri Lanka → Maldives.',
        ],
      },
    ],
  },
  'sst-15': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'India Between 600 CE and 1000 CE: A Vibrant Mosaic',
        points: [
          'Following the Gupta era, powerful regional dynasties blossomed simultaneously across India — turning Kannauj, Badami, Kanchipuram, Ellora, and Nalanda into glittering hubs of science, literature, and stone sculpture.',
          'Harshavardhana ruled from Kannauj (606–647 CE) with generous charity assemblies every five years at Prayagraj, and Xuanzang’s travel diary (*Si-Yu-Ki*) praises India’s thriving universities, clean cities, and respectful scholars.',
        ],
        formulaOrQuote: 'Timeline: Harsha (606–647 CE) · Pulakeshin II (~610–642 CE) · Tripartite Struggle (8th–10th c.)',
      },
      {
        heading: 'Architectural Wonders & Engineering Feats',
        points: [
          'Kailasa Temple (Ellora, Rashtrakutas): carved top-down out of ONE solid basalt cliff — removing an estimated 200,000+ tonnes of rock with zero mortar!',
          'Mahabalipuram (Pallavas): monolithic granite Rathas and the coastal Shore Temple built to brave centuries of sea spray.',
          'Nagara (North — curved shikhara) vs Dravida (South — stepped vimana & soaring gopuram) temples also functioned as schools, granaries, banks, and community theatres.',
        ],
      },
      {
        heading: 'High-Scoring Exam Comparisons',
        points: [
          'Be able to match each dynasty to its capital & famous monument: Harsha → Kannauj | Chalukyas → Badami | Pallavas → Kanchipuram/Mahabalipuram | Rashtrakutas → Ellora Kailasa | Palas → Bengal/Vikramashila.',
          'Memory Trick for Tripartite Struggle: "P-P-R raced for K" (Palas, Pratiharas, Rashtrakutas contesting Kannauj).',
        ],
      },
    ],
  },
  'sst-16': {
    readTimeMin: 18,
    sections: [
      {
        heading: 'Golden Height of Chola Administration & Culture',
        points: [
          'The Imperial Cholas perfected a remarkable balance of strong central leadership and democratic village self-governance. Uttaramerur stone inscriptions record exact rules for selecting village committee members via fair palm-leaf ballot draws (*kudavolai*).',
          'Brihadeeswarar Temple at Thanjavur showcases a ~66 m granite tower capped by an ~80-tonne monolithic stone moved using a gentle miles-long earthen ramp — stunning ancient civil engineering!',
        ],
        formulaOrQuote: 'Chola Bronze Art (Lost-Wax) · Thanjavur Granite Tower (~1010 CE) · Tarain (1191 & 1192 CE)',
      },
      {
        heading: 'Diverse Regional Kingdoms & Political Shifts',
        points: [
          'Across the 11th–12th centuries, Rajputs (Chauhans, Paramaras, Chandellas), Hoysalas (Belur & Halebidu star-plan temples), and Senas fostered regional languages, poetry, astronomy, and trade.',
          'Raids and invasions from Central Asia exposed how divided kingdoms struggled to coordinate united defence, culminating in the Battles of Tarain (1191 victory for Prithviraj Chauhan; 1192 defeat) that opened a new chapter in Indian history.',
        ],
      },
      {
        heading: 'Exam Readiness Checklist',
        points: [
          'Always explain WHAT made the Chola navy unique (expeditions across the Bay of Bengal protecting merchant guilds).',
          'Connect geography to history: mountain passes in the northwest (like the Khyber Pass) served both as trade corridors and invasion routes.',
        ],
      },
    ],
  },
  'sst-17': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Why India Became a Home to Countless Traditions',
        points: [
          'Geography + hospitality made India an extraordinary crossroads. Ancient monsoon winds carried sailing ships reliably back and forth across the Arabian Sea, bringing scholars, silk traders, spice merchants, and families seeking peace.',
          'Over millennia, communities blended foods, architectural arches, musical ragas, weaving looms, and festivals while preserving their distinct roots — creating a living quilt instead of a single uniform cloth.',
        ],
        formulaOrQuote: 'Vasudhaiva Kutumbakam + Atithi Devo Bhava → Living Pluralism',
      },
      {
        heading: 'Everyday Proof of Cultural Synthesis',
        points: [
          'Food: Samosas, dosas, biryanis, momos, dhoklas, and rasgullas travel freely across states and combine ingredients from distant regions.',
          'Languages & Scripts: India celebrates 22 Scheduled Languages and hundreds of thriving regional dialects and scripts.',
          'Arts & Music: Classical instruments, Sufi & Bhakti poetry, folk paintings (Madhubani, Warli, Pattachitra), and tribal dance weave shared human joy.',
        ],
      },
      {
        heading: 'Values That Keep Diversity Strong',
        points: [
          'Constitutional guarantees (equality, religious freedom, cultural & educational rights) protect every citizen regardless of background.',
          'For long answers, always pair a historical reason (trade/refuge) with a modern everyday example (festivals/school friendships).',
        ],
      },
    ],
  },
  'sst-18': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'Understanding India’s Three-Tier Federal System',
        points: [
          'A vast country of 1.4 billion people cannot be run effectively from one desk alone. India divides duties across three clear tiers: Union (central — defence, railways, currency), State (health, police, schools, agriculture), and Local Self-Government (Panchayats & Municipalities — clean water, street lights, drains, parks).',
          'State Legislative Assembly (Vidhan Sabha): Every constituency elects one MLA for 5 years. The party or coalition holding more than half the seats forms the government led by the Chief Minister.',
        ],
        formulaOrQuote: 'Union (PM & Parliament) · State (CM & Vidhan Sabha) · Local (Sarpanch / Mayor)',
      },
      {
        heading: 'From Public Taxes to Daily Welfare',
        points: [
          'Every time citizens pay direct or indirect taxes (like GST), funds flow into public schools, mid-day meals, Primary Health Centres (PHCs), clean drinking water pipelines, and rural roads.',
          'Press conferences, legislative question hours, independent courts, and Right to Information (RTI) keep governments answerable to the public.',
        ],
      },
      {
        heading: 'How Students Practise Active Citizenship',
        points: [
          'Keep school and neighbourhood clean, conserve water/electricity, respect traffic rules, and participate in student councils or Gram Sabha discussions with family.',
          'Exam Tip: Remember Governor = constitutional head (appointed); Chief Minister = elected executive head!',
        ],
      },
    ],
  },
  'sst-19': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'The Invisible Backbone of Modern Life',
        points: [
          'Whenever you switch on a light, drink clean tap water, ride a smooth road to school, or pay for groceries by scanning a QR code, you are using infrastructure! It is divided into Physical (roads, rail, ports, power), Social (schools, clinics, sanitation), and Digital (fibre internet, UPI, cloud portals).',
          'Strong infrastructure cuts travel time, keeps fresh farm produce from spoiling in heat, connects remote towns to specialist doctors (telemedicine), and attracts clean jobs.',
        ],
        formulaOrQuote: 'Physical + Social + Digital Infrastructure = Inclusive & Green National Growth',
      },
      {
        heading: 'Building Sustainably for Future Generations',
        points: [
          'Modern planning balances speed with planet care: electrified freight trains, metro lines, solar micro-grids, rainwater-harvested highways, and cyclone-resilient coastal bridges.',
          'Every citizen acts as a co-owner — protecting public buses, keeping railway stations spotless, and conserving electricity extends infrastructure life for decades.',
        ],
      },
      {
        heading: 'Exam Answer Blueprint',
        points: [
          'If asked "How does infrastructure help farmers?", trace the full chain: Rural Road → Cold Storage → Wholesale Market / Port → Fair Farmer Income → Lower Consumer Price!',
        ],
      },
    ],
  },
  'sst-20': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'How Money Works & Why Banks Matter',
        points: [
          'Before banks, families hid coins at home where they faced theft or loss and earned zero growth. Banks keep money safe, pay depositors Interest, and lend pooled funds as productive Loans (farming seeds, tractors, homes, education, small factories) that grow the entire economy.',
          'The Reserve Bank of India (RBI) acts as the "bank of all banks" — printing rupee notes with security threads/watermarks, setting benchmark interest rates, and protecting depositors.',
        ],
        formulaOrQuote: 'Simple Interest = (P × R × T) ÷ 100 | Safe Habit: Save First → Spend Wisely',
      },
      {
        heading: 'Worked Interest Calculation & Account Choices',
        points: [
          'Example: Maya deposits ₹2,000 in a savings scheme at 6% yearly simple interest for 3 years. SI = (2000 × 6 × 3) ÷ 100 = ₹360. Total Amount = ₹2,000 + ₹360 = ₹2,360!',
          'Account guide: Savings Account (everyday access), Fixed Deposit / FD (locked term, higher interest), Recurring Deposit / RD (builds steady monthly saving discipline).',
        ],
      },
      {
        heading: 'Golden Digital Banking Safety Rules',
        points: [
          'NEVER share OTP, ATM PIN, CVV, or banking passwords with anyone — real banks NEVER call asking for them.',
          'Pause before clicking surprise SMS links promising "free prize" or "blocked account"; always confirm directly with a parent or official bank app.',
        ],
      },
    ],
  },

  // === SANSKRIT DEEPAKAM SUPPLEMENTARY GRAMMAR ===
  'san-13': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'विस्तृत परिचय: संस्कृत वर्णमाला एवं उच्चारण',
        points: [
          'संस्कृत को वैज्ञानिक भाषा कहा जाता है क्योंकि जैसा लिखा जाता है ठीक वैसा ही बोला जाता है। हर ध्वनि के मुख में एक निश्चित उच्चारण स्थान होता है — इसलिए शुद्ध पाठन से स्मृति और संगीत दोनों निखरते हैं।',
          'ह्रस्व स्वर (अ, इ, उ, ऋ, ऌ — एक मात्रा समय) और दीर्घ स्वर (आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ — दो मात्रा समय) में स्पष्ट अंतर बोलकर अभ्यास कीजिए।',
        ],
        formulaOrQuote: 'कण्ठ (क-वर्ग) · तालु (च-वर्ग) · मूर्धा (ट-वर्ग) · दन्त (त-वर्ग) · ओष्ठ (प-वर्ग)',
      },
      {
        heading: 'हल किए हुए वर्ण-विच्छेद व वर्ण-संयोजन उदाहरण',
        points: [
          'पुस्तकम् = प् + उ + स् + त् + अ + क् + अ + म्।',
          'शिक्षकः = श् + इ + क् + ष् + अ + क् + अः।',
          'ज्ञानी = ज् + ञ् + आ + न् + ई।',
          'छात्रा = छ् + आ + त् + र् + आ।',
        ],
      },
      {
        heading: 'परीक्षा की सामान्य गलतियाँ व याद रखने के उपाय',
        points: [
          'गलती: ‘क्ष’ को ‘क् + स’ या ‘त्र’ को ‘ट् + र’ लिख देना! सही रूप हमेशा याद रखें: क्ष = क्+ष्+अ, त्र = त्+र्+अ, ज्ञ = ज्+ञ्+अ, श्र = श्+र्+अ।',
          'हलन्त (्) लगे अंतिम व्यञ्जन (जैसे फलम् का म्) के बाद कोई ‘अ’ नहीं जुड़ता।',
        ],
      },
    ],
  },
  'san-14': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'विभक्तियाँ और कारक प्रयोग — गहरी समझ',
        points: [
          'संस्कृत में शब्दों का स्थान बदलने से अर्थ नहीं बदलता — विभक्तियाँ ही तय करती हैं कि कौन काम कर रहा है (कर्ता), किस पर काम हो रहा है (कर्म), और किससे/किसके लिए काम हो रहा है!',
          'महत्वपूर्ण उपपद विभक्तियाँ: ‘नमः’ के साथ चतुर्थी (सूर्याय नमः), ‘सह’ के साथ तृतीया (मित्रेण सह), और ‘बहिः’ के साथ पञ्चमी (ग्रामात् बहिः)।',
        ],
        formulaOrQuote: 'बालक एकवचन: बालकः, बालकम्, बालकेन, बालकाय, बालकात्, बालकस्य, बालके, हे बालक!',
      },
      {
        heading: 'तीनों वचनों का त्वरित तुलनात्मक अभ्यास',
        points: [
          'पुल्लिंग (बालक): प्रथमा — बालकः | बालकौ | बालकाः। द्वितीया — बालकम् | बालकौ | बालकान्।',
          'स्त्रीलिंग (लता): प्रथमा — लता | लते | लताः। षष्ठी एकवचन — लतायाः (लता का/की)।',
          'नपुंसकलिंग (फल): प्रथमा व द्वितीया दोनों समान — फलम् | फले | फलानि।',
        ],
      },
      {
        heading: 'वाक्य-प्रयोग टिप्स',
        points: [
          'अनुवाद में हमेशा पहले हिंदी कारक चिह्न खोजें (ने/को/से/के लिए/का-की/में-पर), फिर ठीक वही विभक्ति लगा दें — उत्तर हमेशा सही होगा!',
        ],
      },
    ],
  },
  'san-15': {
    readTimeMin: 17,
    sections: [
      {
        heading: 'धातु और लकार प्रणाली — सरल व्याख्या',
        points: [
          'संस्कृत में क्रिया का मूल बीज ‘धातु’ कहलाता है (जैसे पठ् = पढ़ना, लिख् = लिखना, खाद् = खाना, क्रीड् = खेलना)। अलग-अलग प्रत्यय जोड़ने से काल और वचन बदलते हैं।',
          'प्रत्येक लकार के 9 रूप होते हैं: 3 पुरुष (प्रथम, मध्यम, उत्तम) × 3 वचन (एक, द्वि, बहु)।',
        ],
        formulaOrQuote: 'त्वम् + सि | युवाम् + थः | यूयम् + थ | अहम् + मि | आवाम् + वः | वयम् + मः',
      },
      {
        heading: 'तीनों प्रमुख लकारों के हल किए उदाहरण (गम् धातु)',
        points: [
          'लट् (वर्तमान): गच्छति, गच्छतः, गच्छन्ति | गच्छसि, गच्छथः, गच्छथ | गच्छामि, गच्छावः, गच्छामः।',
          'लृट् (भविष्यत् — मूल धातु गम् लौट आती है!): गमिष्यति, गमिष्यतः, गमिष्यन्ति।',
          'लङ् (भूतकाल — आगे ‘अ’ लगता है!): अगच्छत्, अगच्छताम्, अगच्छन्।',
        ],
      },
      {
        heading: 'परीक्षा ट्रिक व आम गलती से बचाव',
        points: [
          'गलती: ‘गम्’ का भविष्यत् रूप ‘गच्छिष्यति’ लिख देना — सही शब्द है **गमिष्यति**!',
          'किसी भी वाक्य में कर्ता (सः/त्वम्/अहम्/वयम्) को देखकर ही क्रिया का पुरुष व वचन चुनें।',
        ],
      },
    ],
  },

  // === ENGLISH POORVI UNIT 5 ===
  'eng-15': {
    readTimeMin: 16,
    sections: [
      {
        heading: 'Historical Context & Summary of Rani Abbakka',
        points: [
          'In the 16th century, coastal Ullal (near present-day Mangaluru, Karnataka) thrived as a wealthy spice port trading black pepper and fine goods across the Arabian Sea. When Portuguese naval fleets sought to monopolise the coast and force heavy tributes, Queen Abbakka Chowta refused to surrender her people’s freedom.',
          'For over four decades she stood defiant — rallying fisherfolk, sailors, local chiefs, and soldiers of every faith to defend Ullal with extraordinary courage and sharp strategy.',
        ],
        formulaOrQuote: 'Key Title: “Abhaya Rani” (The Fearless Queen) · Key Tactic: Night Raids & Agnivana Fire-Arrows',
      },
      {
        heading: 'Character Sketch & Key Literary Themes',
        points: [
          'Bravery with Brains: Rather than matching heavier European cannons head-on, Abbakka relied on swift coastal boats, nighttime surprise strikes, flaming coconut-husk arrows (*agnivana*), and loyal local alliances.',
          'Unity & Self-Respect: Her leadership shows true strength comes from protecting ordinary citizens equally and never compromising dignity for comfort.',
        ],
      },
      {
        heading: 'Exam Writing Guide & Vocabulary Boost',
        points: [
          'Useful words to include in answers: *sovereignty, maritime trade, defiant, coalition, ingenious, tribute, resilience, heritage*.',
          '3-Point Paragraph Structure: (1) Introduce Ullal & Abbakka’s background, (2) Describe the Portuguese threat & her clever defence tactics, (3) Conclude with her lasting legacy in Yakshagana folk art, Indian stamps, and patrol ships.',
        ],
      },
    ],
  },
};
