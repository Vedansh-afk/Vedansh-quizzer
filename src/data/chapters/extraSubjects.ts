import { buildChapter } from './builder';
import type { ChapterData } from '../../types';

export const EXTRA_SUBJECT_CHAPTERS: ChapterData[] = [
  // Maths Part 2 (Ganita Prakash Part 2) — Ch 13, 14, 15
  buildChapter({
    id: 'mat-13',
    subjectId: 'maths',
    chapterNumber: 13,
    unitLabel: 'Part 2',
    title: 'Another Peek at Decimals & Ratios',
    shortDesc: 'Comparing quantities with ratios, percentages, unit rates, and real-world decimal scaling.',
    readTimeMin: 13,
    notes: [
      {
        heading: 'Ratios, Proportions & Unitary Method',
        points: [
          'A ratio (a : b) compares two quantities of the SAME unit! Always convert first (e.g., 50 cm to 2 m → 50 cm : 200 cm = 1 : 4).',
          'Simplify ratios by dividing both terms by their HCF (highest common factor).',
          'Unitary Method: find the cost/value of 1 unit first, then multiply by the desired quantity. Example: 5 pens cost ₹60 → 1 pen = ₹12 → 8 pens = ₹96!',
        ],
        formulaOrQuote: 'Ratio = a/b (same units) | Proportion: a/b = c/d ⇔ a × d = b × c',
      },
      {
        heading: 'Connecting Fractions, Decimals & Percentages',
        points: [
          '"Per cent" means "out of 100". Multiply any fraction/decimal by 100 to get % (3/4 = 0.75 = 75%).',
          'Fast mental benchmarks: 50% = ½ | 25% = ¼ | 20% = ⅕ | 10% = ⅒.',
        ],
      },
      {
        heading: 'Worked Discount & Increase Examples',
        points: [
          '20% discount on a ₹500 bag: Discount = 0.20 × 500 = ₹100 → Final Price = ₹500 – ₹100 = ₹400.',
          'Common Mistake: Adding ratios with mismatched units (minutes vs hours, grams vs kilograms).',
        ],
      },
    ],
    keyTerms: [
      ['Ratio', 'Comparison of two same-unit quantities written as a : b.'],
      ['Proportion', 'Equality of two ratios (a : b = c : d).'],
      ['Percentage', 'A fraction expressed out of 100 (%).'],
      ['Unitary Method', 'Finding value of 1 single unit to solve scaling problems.'],
    ],
    examTip: 'Always check units match BEFORE simplifying any ratio — convert m to cm or kg to g first!',
    slides: [
      ['Ratios Made Simple', ['Compare same units only', 'Divide both parts by HCF', 'Order matters: 2 : 3 ≠ 3 : 2'], 'Convert units first, simplify second.'],
      ['The Unitary Method', ['Step 1: Find value of 1 item', 'Step 2: Multiply by needed count', 'Fast & foolproof for word problems'], 'Finding "one" unlocks any quantity.'],
      ['Fractions ↔ Decimals ↔ %', ['1/2 = 0.50 = 50%', '1/4 = 0.25 = 25%', '1/5 = 0.20 = 20%'], 'Multiply by 100 to turn decimals into %.'],
      ['Discounts & Real Shopping', ['Discount = (% ÷ 100) × Marked Price', 'Sale Price = Marked Price – Discount', 'Double-check using 10% mental chunks'], 'Math saves money every day!'],
    ],
    flashcards: [
      ['Simplify the ratio 50 cm : 2 m.', 'Convert 2 m = 200 cm → 50 : 200 = 1 : 4.'],
      ['Convert 3/5 into a decimal and percentage.', '0.6 and 60%.'],
      ['What is 15% of 200?', '10% is 20, 5% is 10 → 15% = 30.'],
      ['If 4 books cost ₹240, what do 7 books cost?', '1 book = ₹60 → 7 books = ₹420.'],
      ['When are two ratios in proportion?', 'When their cross products match (a × d = b × c).'],
    ],
    questions: [
      ['What is the simplest ratio of 250 g to 1 kg?', ['1 : 4', '250 : 1', '1 : 2', '4 : 1'], 0, '1 kg = 1000 g → 250 : 1000 = 1 : 4.'],
      ['Convert 0.45 to a percentage:', ['4.5%', '45%', '0.45%', '450%'], 1, '0.45 × 100 = 45%.'],
      ['If 6 apples cost ₹90, what do 10 apples cost?', ['₹120', '₹150', '₹180', '₹135'], 1, '1 apple = ₹15 → 10 apples = ₹150.'],
      ['25% of 80 is:', ['15', '20', '25', '40'], 1, '25% = 1/4 → 80 ÷ 4 = 20.'],
      ['Which pair of ratios is in proportion?', ['2:3 and 4:5', '3:4 and 9:12', '1:2 and 3:4', '5:6 and 10:15'], 1, '3 × 12 = 36 and 4 × 9 = 36.'],
      ['A ₹400 shirt with 10% discount costs:', ['₹390', '₹360', '₹340', '₹350'], 1, '10% of 400 = ₹40 → 400 – 40 = ₹360.'],
      ['Fraction 1/8 equals what percentage?', ['12.5%', '8%', '80%', '25%'], 0, '1 ÷ 8 × 100 = 12.5%.'],
      ['Order matters in ratios. 2:5 compared to 5:2 is:', ['Always equal', 'Different', 'Both zero', 'Both 1'], 1, '2/5 = 0.4 while 5/2 = 2.5.'],
      ['If ratio of boys to girls is 3:2 in 25 students, boys =', ['10', '12', '15', '18'], 2, '3/(3+2) × 25 = 3 × 5 = 15 boys.'],
      ['100% of 47 is:', ['4.7', '47', '470', '100'], 1, '100% means the complete whole.'],
    ],
  }),
  buildChapter({
    id: 'mat-14',
    subjectId: 'maths',
    chapterNumber: 14,
    unitLabel: 'Part 2',
    title: 'Connecting the Dots (Data & Probability)',
    shortDesc: 'Line graphs, double bars, pie insights, and intro to everyday chance & probability.',
    readTimeMin: 12,
    notes: [
      {
        heading: 'Choosing the Best Visual Graph',
        points: [
          'Bar Graph: compares separate categories (favourite sports, subject marks). Double bar graphs compare two groups side by side.',
          'Line Graph: tracks continuous change over time (daily temperature, plant height week by week).',
          'Pie Chart: displays parts of a single whole totalling 100% (360° circle).',
        ],
      },
      {
        heading: 'Probability & Chance Basics',
        points: [
          'Probability measures how likely an event is between 0 (impossible) and 1 (certain).',
          'Formula: P(Event) = (Favourable outcomes) ÷ (Total equally likely outcomes). Coin heads = 1/2 (0.5); rolling a 6 on a fair die = 1/6.',
        ],
        formulaOrQuote: 'P(Event) = Favourable Outcomes ÷ Total Outcomes | 0 ≤ P(E) ≤ 1',
      },
      {
        heading: 'Reading Trends Carefully',
        points: [
          'Always inspect the vertical axis scale — a truncated axis starting at 50 instead of 0 can exaggerate tiny differences!',
          'Watch out for missing units, legends, and titles when reading real newspaper charts.',
        ],
      },
    ],
    keyTerms: [
      ['Line Graph', 'Points connected sequentially to reveal trends across time.'],
      ['Probability', 'Numerical measure of likelihood ranging from 0 to 1.'],
      ['Sample Space', 'Set of every possible outcome in an experiment.'],
      ['Pie Chart', 'Circular graph dividing a 100% whole into proportional sectors.'],
    ],
    examTip: 'Always double-check that the probabilities of all possible outcomes add up to exactly 1!',
    slides: [
      ['Picking the Right Chart', ['Categories → Bar Graph', 'Time trends → Line Graph', 'Parts of a whole → Pie Chart'], 'Clean visuals reveal hidden patterns instantly.'],
      ['Scale Awareness', ['Always check where the Y-axis starts', 'Equal spacing keeps bars honest', 'Include clear title, units & legend'], 'Read axes before jumping to conclusions.'],
      ['Intro to Probability', ['Impossible = 0 | Certain = 1', 'Fair coin Heads = 1/2', 'Fair die rolling 4 = 1/6'], 'Probability turns uncertainty into math.'],
      ['Worked Example', ['Bag: 3 red, 2 blue, 5 green marbles (10 total)', 'P(blue) = 2/10 = 1/5 = 20%', 'P(not red) = 7/10 = 70%'], 'Count favourable ÷ total every time.'],
    ],
    flashcards: [
      ['Which graph is best for tracking daily temperature?', 'A line graph.'],
      ['What is the probability of getting Tails on a fair coin?', '1/2 (or 0.5, 50%).'],
      ['What is the probability of an impossible event?', '0.'],
      ['Sum of angles in a complete pie chart?', '360° (representing 100%).'],
      ['Rolling a fair die, what is P(even number)?', '3/6 = 1/2 (outcomes: 2, 4, 6).'],
    ],
    questions: [
      ['Best graph to show plant height over 6 weeks:', ['Line graph', 'Pie chart', 'Tally only', 'Random dots'], 0, 'Line graphs show continuous growth over time.'],
      ['Probability of a certain event is:', ['0', '0.5', '1', '100'], 2, 'Probability ranges strictly from 0 to 1.'],
      ['On a fair 6-sided die, P(getting a 5) =', ['1/2', '1/6', '5/6', '1/3'], 1, 'One favourable face out of 6 equal faces.'],
      ['A bag has 4 red and 6 yellow balls. P(red) =', ['4/10 = 2/5', '4/6', '6/4', '1/2'], 0, '4 favourable divided by 10 total balls.'],
      ['Total degrees in a full pie chart equal:', ['180°', '270°', '360°', '100°'], 2, 'A full circle measures 360°.'],
      ['What shows two years’ data side by side on one chart?', ['Double bar graph', 'Single line', 'Blank grid', 'Venn only'], 0, 'Paired bars compare two series directly.'],
      ['P(rolling a 9 on a standard 1–6 die) =', ['1', '1/6', '0', '9/6'], 2, '9 is impossible on a 1–6 die.'],
      ['A quarter (25%) sector in a pie chart measures:', ['45°', '90°', '120°', '180°'], 1, '1/4 of 360° = 90°.'],
      ['Why must bar graph bars have uniform width?', ['To look crowded', 'For fair visual comparison', 'To save ink', 'No reason'], 1, 'Unequal widths mislead readers visually.'],
      ['Flipping a fair coin, P(Head) + P(Tail) =', ['0', '0.5', '1', '2'], 2, 'All outcomes sum to certainty (1).'],
    ],
  }),
  buildChapter({
    id: 'mat-15',
    subjectId: 'maths',
    chapterNumber: 15,
    unitLabel: 'Part 2',
    title: 'Constructions and Tilings',
    shortDesc: 'Ruler-and-compass constructions, perpendicular bisectors, symmetry, and tessellating tile art.',
    readTimeMin: 13,
    notes: [
      {
        heading: 'Precision Compass & Ruler Constructions',
        points: [
          'Perpendicular Bisector: draw intersecting arcs of radius > half the segment from both endpoints; connect both intersections to split any segment at 90° into two equal halves!',
          'Angle Bisector: draw an arc from the vertex cutting both arms, then arcs from those two points to divide any angle neatly in half.',
          'Regular Hexagon inside a circle: keep the compass set to the circle’s exact radius and step around the circumference — 6 exact vertices!',
        ],
        formulaOrQuote: 'Regular Polygons That Tile Alone: Equilateral Triangle (60°) · Square (90°) · Regular Hexagon (120°)',
      },
      {
        heading: 'Tessellations (Tilings) & Angle Rule',
        points: [
          'A tessellation covers a flat surface completely with zero gaps and zero overlaps.',
          'For regular polygons to tile cleanly around a vertex, their interior angles MUST divide 360° evenly! (360÷60 = 6 triangles; 360÷90 = 4 squares; 360÷120 = 3 hexagons). Regular pentagons (108°) do NOT tile alone!',
        ],
      },
      {
        heading: 'Architectural Beauty in India',
        points: [
          'Rangoli, kolam patterns, Mughal jaali screens, and tiled palace courtyards all blend rotational symmetry, reflection symmetry, and clever tessellations.',
        ],
      },
    ],
    keyTerms: [
      ['Perpendicular Bisector', 'Line crossing a segment at 90° right through its exact midpoint.'],
      ['Tessellation', 'Gap-free, overlap-free repeating tiling of a flat surface.'],
      ['Regular Polygon', 'Closed shape with all sides and all interior angles equal.'],
      ['Rotational Symmetry', 'Looking identical after spinning less than a full 360° turn.'],
    ],
    examTip: 'To test if a regular polygon tessellates alone, check whether 360° ÷ (one interior angle) is a whole number!',
    slides: [
      ['Compass Construction Essentials', ['Perpendicular bisector splits at 90°', 'Angle bisector halves any angle cleanly', 'Keep compass screw tight for sharp arcs'], 'Sharp pencils + steady radius = exact geometry.'],
      ['Why Only 3 Regular Shapes Tile', ['Triangle: 6 × 60° = 360° ✓', 'Square: 4 × 90° = 360° ✓', 'Hexagon: 3 × 120° = 360° ✓'], 'Pentagon (108°) leaves a 36° gap!'],
      ['Honeycombs & Nature', ['Bees build hexagonal wax cells', 'Maximum space with minimum wax', 'Zero wasted gaps between cells'], 'Nature loves efficient tessellations.'],
      ['Indian Art & Symmetry', ['Kolam & rangoli loops', 'Historic jaali stone screens', 'Translational + rotational beauty'], 'Geometry powers timeless cultural art.'],
    ],
    flashcards: [
      ['Which three regular polygons tessellate alone?', 'Equilateral triangle, square, and regular hexagon.'],
      ['Why can’t a regular pentagon tile a flat floor by itself?', 'Its interior angle (108°) does not divide 360° evenly (leaves a gap).'],
      ['How many regular hexagons meet at one vertex?', '3 (3 × 120° = 360°).'],
      ['What radius constructs a regular hexagon inside a circle?', 'The exact radius of the circle itself.'],
      ['What two rules define a valid tessellation?', 'Zero gaps and zero overlaps across the plane.'],
    ],
    questions: [
      ['Which regular polygon does NOT tessellate alone?', ['Triangle', 'Square', 'Pentagon', 'Hexagon'], 2, '108° does not divide 360° evenly.'],
      ['At one vertex in a square tiling, how many squares meet?', ['2', '3', '4', '6'], 2, '4 × 90° = 360°.'],
      ['Sum of angles around any tiling vertex must equal:', ['180°', '270°', '360°', '90°'], 2, 'A full point on a flat plane is 360°.'],
      ['A perpendicular bisector cuts a segment at:', ['45°', '60°', '90°', '120°'], 2, 'It is perpendicular (90°) and bisects at the midpoint.'],
      ['Honeycomb cells are shaped like:', ['Circles', 'Pentagons', 'Hexagons', 'Stars'], 2, 'Hexagons pack efficiently without gaps.'],
      ['How many equilateral triangles meet at one tiling vertex?', ['3', '4', '5', '6'], 3, '6 × 60° = 360°.'],
      ['Stepping a circle’s radius around its circumference marks a:', ['Square', 'Regular hexagon', 'Triangle only', 'Pentagon'], 1, 'Chord length equals radius for a hexagon.'],
      ['What does a valid tessellation avoid?', ['Symmetry', 'Gaps and overlaps', 'Straight edges', 'Colour'], 1, 'Tiles must fit edge-to-edge completely.'],
      ['Interior angle of a regular hexagon is:', ['60°', '90°', '108°', '120°'], 3, 'Hexagon angles sum to 720° ÷ 6 = 120°.'],
      ['Art forms like rangoli & jaali commonly showcase:', ['Random scribbles', 'Rotational & reflection symmetry', 'Only ovals', 'Gaps'], 1, 'Balanced symmetry gives stunning visual harmony.'],
    ],
  }),

  // Sanskrit Deepakam Supplementary Chapters — पाठ 13, 14, 15
  buildChapter({
    id: 'san-13',
    subjectId: 'sanskrit',
    chapterNumber: 13,
    unitLabel: 'परिशिष्टम्',
    title: 'वर्णमात्रापरिचयः',
    shortDesc: 'संस्कृत स्वर, व्यञ्जन, मात्राएँ, वर्ण-संयोजन और वर्ण-विच्छेद का सरल अभ्यास।',
    readTimeMin: 12,
    notes: [
      {
        heading: 'स्वर (Vowels) एवं व्यञ्जन (Consonants)',
        points: [
          'संस्कृत में मूलतः 13 स्वर (अ, आ, इ, ई, उ, ऊ, ऋ, ॠ, ऌ, ए, ऐ, ओ, औ) होते हैं जिन्हें बिना किसी अन्य वर्ण की सहायता के बोला जा सकता है।',
          'व्यञ्जन (क से ह तक 33) स्वर की सहायता से उच्चरित होते हैं। बिना स्वर के व्यञ्जन के नीचे हल् चिह्न (्) लगता है — जैसे क्, ख्, ग्।',
        ],
      },
      {
        heading: 'वर्ण-विच्छेद एवं वर्ण-संयोजन',
        points: [
          'वर्ण-विच्छेद (तोड़ना): कमलम् = क् + अ + म् + अ + ल् + अ + म्।',
          'संयुक्त व्यञ्जन पहचान: क्ष = क् + ष् + अ | त्र = त् + र् + अ | ज्ञ = ज् + ञ् + अ | श्र = श् + र् + अ।',
        ],
        formulaOrQuote: 'उदाहरण: विद्यालयः = व् + इ + द् + य् + आ + ल् + अ + य् + अः',
      },
      {
        heading: 'उच्चारण स्थान व शुद्ध पाठन',
        points: [
          'क-वर्ग (कण्ठ), च-वर्ग (तालु), ट-वर्ग (मूर्धा), त-वर्ग (दन्त), प-वर्ग (ओष्ठ) — सही उच्चारण स्थान से संस्कृत पाठन मधुर और स्पष्ट होता है।',
        ],
      },
    ],
    keyTerms: [
      ['स्वरः', 'स्वतन्त्र रूप से उच्चरित ध्वनियाँ (अ, आ, इ, ई आदि)।'],
      ['व्यञ्जनम्', 'स्वर की सहायता से बोली जाने वाली ध्वनियाँ (क्, ख्, ग् आदि)।'],
      ['हल् (्)', 'स्वर-रहित शुद्ध व्यञ्जन दिखाने वाला चिह्न।'],
      ['वर्ण-विच्छेदः', 'शब्द के प्रत्येक स्वर और व्यञ्जन को अलग-अलग लिखना।'],
    ],
    examTip: 'अन्तिम ‘म्’ में हलन्त होने पर उसके बाद ‘अ’ नहीं जुड़ता — जैसे बालकम् के अंत में केवल ‘म्’ रहता है!',
    slides: [
      ['स्वर और व्यञ्जन', ['13 स्वर स्वतन्त्र होते हैं', '33 व्यञ्जन स्वर की सहायता लेते हैं', 'हल् (्) स्वर-रहित वर्ण दिखाता है'], 'स्वर बिना व्यञ्जन अपूर्ण होता है।'],
      ['चार प्रमुख संयुक्त वर्ण', ['क्ष = क् + ष् + अ', 'त्र = त् + र् + अ', 'ज्ञ = ज् + ञ् + अ | श्र = श् + र् + अ'], 'इन्हें याद रखें — परीक्षा में बार-बार आते हैं।'],
      ['वर्ण-विच्छेद का आसान तरीका', ['हर अक्षर को व्यञ्जन + मात्रा में तोड़ें', 'विसर्ग (ः) को अंतिम स्वर के साथ रखें', 'अनुस्वार (ं) अलग पहचानें'], 'अभ्यास से शुद्ध वर्तनी पक्की होती है।'],
    ],
    flashcards: [
      ['‘क्ष’ किन वर्णों से मिलकर बनता है?', 'क् + ष् + अ।'],
      ['‘त्र’ का वर्ण-विच्छेद लिखिए।', 'त् + र् + अ।'],
      ['संस्कृत में कुल कितने मुख्य स्वर माने जाते हैं?', '13 स्वर।'],
      ['‘जलम्’ का वर्ण-विच्छेद क्या है?', 'ज् + अ + ल् + अ + म्।'],
      ['व्यञ्जन को स्वर-रहित दिखाने वाला चिह्न?', 'हल् (्) या हलन्त चिह्न।'],
    ],
    questions: [
      ['निम्न में कौन स्वर है?', ['क्', 'आ', 'म्', 'त्'], 1, '‘आ’ स्वतन्त्र स्वर वर्ण है।'],
      ['‘क्ष’ किससे बना है?', ['क् + ष् + अ', 'क् + स + अ', 'च् + छ् + अ', 'त् + र् + अ'], 0, 'क्ष = क् + ष् + अ।'],
      ['‘ज्ञ’ किन वर्णों का योग है?', ['ज् + ञ् + अ', 'ग् + य + अ', 'ज् + न + अ', 'द् + य + अ'], 0, 'ज्ञ = ज् + ञ् + अ।'],
      ['‘फलम्’ में कितने व्यञ्जन हैं?', ['2', '3', '4', '1'], 1, 'फ्, ल् और म् = तीन व्यञ्जन।'],
      ['बिना स्वर वाला व्यञ्जन दर्शाया जाता है:', ['मात्रा से', 'हल् (्) चिह्न से', 'विसर्ग से', 'अल्पविराम से'], 1, 'हलन्त स्वर के अभाव को बताता है।'],
      ['‘त्र’ किसका संयुक्त रूप है?', ['त् + र् + अ', 'ट् + र् + अ', 'थ् + र् + अ', 'प् + र् + अ'], 0, 'त् + र् + अ = त्र।'],
      ['प-वर्ग (प्, फ्, ब्, भ्, म्) का उच्चारण स्थान:', ['कण्ठ', 'ओष्ठ (होंठ)', 'दन्त', 'तालु'], 1, 'दोनों होंठ मिलकर प-वर्ग बोलते हैं।'],
      ['‘कविः’ में अंतिम ध्वनि क्या है?', ['इः', 'अ', 'उ', 'म्'], 0, 'व् में छोटी इ की मात्रा और विसर्ग (इः)।'],
      ['संयुक्त वर्ण ‘श्र’ का सही रूप:', ['श् + र् + अ', 'स् + र् + अ', 'ष् + र् + अ', 'त् + र् + अ'], 0, 'श् + र् + अ = श्र।'],
      ['शब्द को ध्वनियों में तोड़ना कहलाता है:', ['वर्ण-विच्छेदः', 'वर्ण-संयोजनम्', 'समासः', 'उपसर्गः'], 0, 'अलग-अलग वर्ण लिखना वर्ण-विच्छेद है।'],
    ],
  }),
  buildChapter({
    id: 'san-14',
    subjectId: 'sanskrit',
    chapterNumber: 14,
    unitLabel: 'परिशिष्टम्',
    title: 'शब्दरूपाणि',
    shortDesc: 'अकारान्त, आकारान्त, इकारान्त एवं सर्वनाम शब्दों की सात विभक्तियाँ और कारक चिह्न।',
    readTimeMin: 13,
    notes: [
      {
        heading: 'सात विभक्तियाँ और कारक अर्थ',
        points: [
          'प्रथमा (ने / कर्ता) | द्वितीया (को / कर्म) | तृतीया (से, के द्वारा / करण) | चतुर्थी (के लिए / सम्प्रदान)।',
          'पञ्चमी (से अलग / अपादान) | षष्ठी (का, के, की / सम्बन्ध) | सप्तमी (में, पर / अधिकरण) | सम्बोधन (हे! अरे!)।',
        ],
        formulaOrQuote: 'बालक (अकारान्त पुल्लिंग एकवचन): बालकः, बालकम्, बालकेन, बालकाय, बालकात्, बालकस्य, बालके',
      },
      {
        heading: 'तीन वचन (एकवचन · द्विवचन · बहुवचन)',
        points: [
          'संस्कृत की खास विशेषता है द्विवचन (दो के लिए अलग रूप)! जैसे — बालकः (एक), बालकौ (दो), बालकाः (अनेक)।',
          'नपुंसकलिंग (फलम्, पुस्तकम्) में प्रथमा व द्वितीया विभक्ति हमेशा समान होती हैं: फलम्, फले, फलानि।',
        ],
      },
      {
        heading: 'सर्वनाम प्रयोग स्मरण',
        points: [
          'तत् (वह): पुल्लिंग (सः, तौ, ते) | स्त्रीलिंग (सा, ते, ताः) | नपुंसकलिंग (तत्, ते, तानि)।',
        ],
      },
    ],
    keyTerms: [
      ['विभक्तिः', 'संज्ञा/सर्वनाम का वाक्य में कारक सम्बन्ध दिखाने वाला रूप।'],
      ['द्विवचनम्', 'ठीक दो व्यक्तियों या वस्तुओं का बोध कराने वाला वचन।'],
      ['अकारान्त', 'जिस शब्द के अंत में ‘अ’ ध्वनि हो (जैसे बालक, राम, देव)।'],
      ['आकारान्त', 'जिस शब्द के अंत में ‘आ’ ध्वनि हो (जैसे लता, बालिका, रमा)।'],
    ],
    examTip: 'अकारान्त पुल्लिंग और फलम् (नपुंसकलिंग) में तृतीया से सप्तमी तक के सभी रूप बिल्कुल एक जैसे चलते हैं!',
    slides: [
      ['विभक्ति-कारक सेतु', ['प्रथमा → ने | द्वितीया → को', 'तृतीया → से (द्वारा) | चतुर्थी → के लिए', 'पञ्चमी → से अलग | षष्ठी → का/की | सप्तमी → में/पर'], 'कारक अर्थ जानकर अनुवाद आसान होता है।'],
      ['बालकः एकवचन त्वरित सूत्र', ['बालकः, बालकम्, बालकेन', 'बालकाय, बालकात्', 'बालकस्य, बालके'], 'लय के साथ बोलने से रूप कभी नहीं भूलते।'],
      ['नपुंसकलिंग विशेष नियम', ['फलम् — फले — फलानि (प्रथमा)', 'फलम् — फले — फलानि (द्वितीया)', 'शेष विभक्तियाँ बालकवत् चलती हैं'], 'एक सूत्र से दसियों शब्द तैयार!'],
    ],
    flashcards: [
      ['‘बालक’ का षष्ठी एकवचन रूप लिखिए।', 'बालकस्य (बालक का/की)।'],
      ['‘नमः’ के योग में कौन-सी विभक्ति लगती है?', 'चतुर्थी विभक्ति (जैसे गुरवे नमः, मित्राय नमः)।'],
      ['‘फल’ का प्रथमा बहुवचन रूप क्या है?', 'फलानि।'],
      ['‘लता’ शब्द कैसा शब्द है?', 'आकारान्त स्त्रीलिंग शब्द।'],
      ['दो के लिए संस्कृत में कौन-सा वचन होता है?', 'द्विवचनम्।'],
    ],
    questions: [
      ['‘वृक्षात् पत्रं पतति’ में कौन-सी विभक्ति है?', ['प्रथमा', 'पञ्चमी (अपादान)', 'सप्तमी', 'चतुर्थी'], 1, 'अलग होने के अर्थ में पञ्चमी विभक्ति (वृक्षात्) आती है।'],
      ['‘बालक’ की तृतीया एकवचन विभक्ति:', ['बालकेन', 'बालकाय', 'बालकस्य', 'बालके'], 0, 'बालकेन = बालक के द्वारा।'],
      ['‘फल’ का बहुवचन रूप है:', ['फलः', 'फलानि', 'फलम्', 'फलाः'], 1, 'फलम् — फले — फलानि।'],
      ['‘पुस्तकस्य’ का हिन्दी अर्थ:', ['पुस्तक में', 'पुस्तक का/की', 'पुस्तक से', 'पुस्तक के लिए'], 1, 'षष्ठी विभक्ति = का/के/की।'],
      ['‘वने’ शब्द में कौन-सी विभक्ति है?', ['सप्तमी', 'द्वितीया', 'चतुर्थी', 'प्रथमा'], 0, 'वने = वन में।'],
      ['दो बालक के लिए संस्कृत पद:', ['बालकः', 'बालकौ', 'बालकाः', 'बालकम्'], 1, 'द्विवचन रूप बालकौ है।'],
      ['‘लता’ स्त्रीलिंग का प्रथमा बहुवचन:', ['लताः', 'लते', 'लताम्', 'लतायाः'], 0, 'लता — लते — लताः।'],
      ['चतुर्थी विभक्ति का चिह्न क्या है?', ['के लिए', 'में/पर', 'का/की', 'ने'], 0, 'सम्प्रदान कारक = के लिए।'],
      ['‘तत्’ का स्त्रीलिंग प्रथमा एकवचन:', ['सः', 'सा', 'ते', 'ताः'], 1, 'सा = वह (स्त्रीलिंग)।'],
      ['अकारान्त पुल्लिंग का उदाहरण है:', ['लता', 'नदी', 'देव', 'मति'], 2, '‘देव’ शब्द के अंत में ‘अ’ है।'],
    ],
  }),
  buildChapter({
    id: 'san-15',
    subjectId: 'sanskrit',
    chapterNumber: 15,
    unitLabel: 'परिशिष्टम्',
    title: 'धातुरूपाणि',
    shortDesc: 'पठ्, गम्, लिख्, खाद्, भू धातुओं के लट्, लृट् एवं लङ् लकार रूप और कर्ता-क्रिया मेल।',
    readTimeMin: 13,
    notes: [
      {
        heading: 'तीन प्रमुख काल (लकार)',
        points: [
          'लट् लकार = वर्तमान काल (पठति, पठतः, पठन्ति — पढ़ता है)।',
          'लृट् लकार = भविष्यत् काल (पठिष्यति, पठिष्यतः, पठिष्यन्ति — पढ़ेगा)।',
          'लङ् लकार = भूतकाल (अपठत्, अपठताम्, अपठन् — पढ़ा था)।',
        ],
        formulaOrQuote: 'लट् प्रत्यय सूत्र: ति-तः-न्ति (प्रथम) | सि-थः-थ (मध्यम) | मि-वः-मः (उत्तम)',
      },
      {
        heading: 'तीन पुरुष नियम (कर्ता-क्रिया मेल)',
        points: [
          'प्रथम पुरुष: सः/सा/नाम (पठति) | मध्यम पुरुष: त्वम् (पठसि), युवाम् (पठथः), यूयम् (पठथ) | उत्तम पुरुष: अहम् (पठामि), आवाम् (पठावः), वयम् (पठामः)।',
          'महत्वपूर्ण धातु परिवर्तन: गम् → गच्छति (पर लृट् में गमिष्यति!) | पा → पिबति | दृश् → पश्यति | भू → भवति।',
        ],
      },
      {
        heading: 'सही अनुवाद अभ्यास',
        points: [
          'उदाहरण: "मैं पुस्तक पढ़ता हूँ" = अहं पुस्तकं पठामि। "वे दोनों विद्यालय गए" = तौ विद्यालयम् अगच्छताम्।',
        ],
      },
    ],
    keyTerms: [
      ['धातुः', 'क्रिया का मूल रूप (जैसे पठ्, लिख्, खाद्, गम्)।'],
      ['लट् लकारः', 'वर्तमान काल (Present Tense)।'],
      ['लृट् लकारः', 'भविष्यत् काल (Future Tense)।'],
      ['लङ् लकारः', 'भूतकाल (Past Tense — धातु के आगे ‘अ’ जुड़ता है)।'],
    ],
    examTip: 'लङ् लकार (भूतकाल) पहचानने का सबसे आसान तरीका — क्रिया शब्द के आरंभ में लगा हुआ ‘अ’ (अपठत्, अगच्छत्)!',
    slides: [
      ['तीन मुख्य लकार', ['लट्: वर्तमान (पठति — पढ़ता है)', 'लृट्: भविष्यत् (पठिष्यति — पढ़ेगा)', 'लङ्: भूतकाल (अपठत् — पढ़ा था)'], 'एक धातु सीखकर सभी वाक्य बनाइए।'],
      ['पठ् धातु लट् लकार सारणी', ['प्रथम: पठति, पठतः, पठन्ति', 'मध्यम: पठसि, पठथः, पठथ', 'उत्तम: पठामि, पठावः, पठामः'], 'त्वम् → सि, अहम् → मि हमेशा याद रखें।'],
      ['विशेष परिवर्तनशील धातुएँ', ['गम् → गच्छति (लृट्: गमिष्यति)', 'भू → भवति | दृश् → पश्यति', 'पा → पिबति'], 'लृट् लकार में मूल धातु वापस आ जाती है।'],
    ],
    flashcards: [
      ['‘अहम्’ के साथ पठ् धातु का लट् रूप?', 'पठामि।'],
      ['‘त्वम्’ के साथ कौन-सा प्रत्यय आता है?', '-सि (जैसे पठसि, लिखसि, गच्छसि)।'],
      ['‘गम्’ धातु का लृट् लकार प्रथम पुरुष एकवचन?', 'गमिष्यति।'],
      ['भूतकाल के लिए कौन-सा लकार प्रयोग होता है?', 'लङ् लकार (जैसे अपठत्, अगच्छत्)।'],
      ['‘वयम्’ के साथ खाद् धातु का लट् रूप?', 'खादामः (हम सब खाते हैं)।'],
    ],
    questions: [
      ['‘सः ___।’ (पठ्, वर्तमान काल)', ['पठसि', 'पठामि', 'पठति', 'पठन्ति'], 2, 'सः प्रथम पुरुष एकवचन है → पठति।'],
      ['‘अहं लेखं ___।’ (लिख्, लट्)', ['लिखति', 'लिखामि', 'लिखसि', 'लिखन्ति'], 1, 'अहम् के साथ उत्तम पुरुष एकवचन (-मि) लगता है।'],
      ['‘त्वम् कुत्र ___?’ (गम्, लट्)', ['गच्छति', 'गच्छामि', 'गच्छसि', 'गच्छन्ति'], 2, 'त्वम् के साथ मध्यम पुरुष एकवचन (-सि)।'],
      ['लङ् लकार किस काल का बोध कराता है?', ['वर्तमान', 'भूतकाल', 'भविष्यत्', 'आज्ञा'], 1, 'अपठत् / अगच्छत् भूतकाल रूप हैं।'],
      ['‘गम्’ का भविष्यत् (लृट्) रूप है:', ['गच्छिष्यति', 'गमिष्यति', 'अगच्छत्', 'गच्छति'], 1, 'लृट् में मूल रूप ‘गम्’ से गमिष्यति बनता है।'],
      ['‘ते क्रीडन्ति’ का हिन्दी अर्थ:', ['वह खेलता है', 'वे दोनों खेलते हैं', 'वे सब खेलते हैं', 'मैं खेलता हूँ'], 2, 'ते = वे सब (बहुवचन)।'],
      ['‘पा’ धातु का लट् रूप:', ['पाति', 'पिबति', 'पश्यति', 'भवति'], 1, 'पिबति = पीता है।'],
      ['‘वयं जलं ___।’ (पा, लट्)', ['पिबामि', 'पिबामः', 'पिबति', 'पिबसि'], 1, 'वयं (हम सब) उत्तम पुरुष बहुवचन है।'],
      ['‘अपठन्’ में कौन-सा वचन है?', ['एकवचन', 'द्विवचन', 'बहुवचन', 'कोई नहीं'], 2, 'अपठत् — अपठताम् — अपठन्।'],
      ['‘दृश्’ (देखना) धातु का वर्तमान रूप:', ['दृष्टति', 'पश्यति', 'भवति', 'खादति'], 1, 'पश्यति = देखता है।'],
    ],
  }),

  // English Poorvi Unit 5 Bravehearts — Ch 15
  buildChapter({
    id: 'eng-15',
    subjectId: 'english',
    chapterNumber: 15,
    unitLabel: 'Unit 5 · Bravehearts',
    title: 'Rani Abbakka',
    shortDesc: 'The fearless coastal queen of Ullal who resisted Portuguese naval forces for decades.',
    readTimeMin: 12,
    notes: [
      {
        heading: 'Who Was Rani Abbakka Chowta?',
        points: [
          'In the 16th century, Rani Abbakka ruled the prosperous coastal kingdom of Ullal (near Mangaluru, Karnataka), famous for pepper, spices, and busy Arab/coastal sea trade.',
          'When Portuguese fleets tried to control Ullal’s ports and force unfair taxes, Abbakka stood firm, uniting local merchants, fishers, and neighbouring rulers in defence.',
        ],
      },
      {
        heading: 'Clever Strategy & Fearless Leadership',
        points: [
          'Known as the "Abhaya Rani" (Fearless Queen), she led nighttime sea raids using flaming coconut-husk fire-arrows (agnivana) and smart naval alliances that repeatedly drove back stronger European cannons.',
          'Her courage proved that love for one’s people, sharp planning, and unity can stand tall against far larger forces.',
        ],
      },
      {
        heading: 'Legacy & Writing Tips',
        points: [
          'India celebrates Rani Abbakka as one of the earliest women freedom fighters; coastal patrol ships and postage stamps honour her memory.',
          'For exam essays, highlight (1) Ullal’s strategic trade wealth, (2) her alliances & clever fire-arrow defence, and (3) why unity makes leadership unstoppable.',
        ],
      },
    ],
    keyTerms: [
      ['Ullal', 'Strategic coastal trading kingdom ruled by Rani Abbakka in Karnataka.'],
      ['Abhaya Rani', 'Honorific meaning “The Fearless Queen” earned by Abbakka.'],
      ['Agnivana', 'Blazing traditional fire-arrows launched during coastal night defences.'],
      ['Alliance', 'Cooperative agreement uniting neighbouring forces for mutual defence.'],
    ],
    examTip: 'Mention her title “Abhaya Rani” and her clever use of naval strategy & fire-arrows to score full marks!',
    slides: [
      ['Queen of Coastal Ullal', ['16th-century Karnataka port kingdom', 'Thriving spice & maritime trade', 'Refused unfair foreign taxes firmly'], 'Ullal guarded precious coastal freedom.'],
      ['Why “Abhaya Rani”?', ['Fearless in battle & wise in council', 'United fishers, traders & local chiefs', 'Never yielded despite repeated sieges'], 'True bravery protects citizens without hesitation.'],
      ['Brilliant Defence Tactics', ['Used night surprise strikes cleverly', 'Launched burning agnivana fire-arrows', 'Outmanoeuvred heavier enemy warships'], 'Smart strategy beats brute force alone.'],
      ['Enduring Inspiration', ['Remembered in folk songs (Yakshagana)', 'Honoured on stamps & naval vessels', 'Timeless emblem of Indian resilience'], 'Courage keeps heritage alive across centuries.'],
    ],
    flashcards: [
      ['Which kingdom did Rani Abbakka rule?', 'Ullal, a coastal trading kingdom near Mangaluru, Karnataka.'],
      ['What does her title “Abhaya Rani” mean?', 'The Fearless Queen.'],
      ['Against which European power did she fight?', 'Portuguese naval forces trying to dominate coastal trade.'],
      ['What clever weapon is associated with her night defence?', 'Agnivana (flaming fire-arrows).'],
      ['Which folk art form preserves her legend in coastal Karnataka?', 'Yakshagana (and local songs/stories).'],
    ],
    questions: [
      ['Rani Abbakka was the queen of:', ['Ullal', 'Jhansi', 'Jaipur', 'Mysore'], 0, 'Ullal lies on the coast near Mangaluru, Karnataka.'],
      ['Her famous title “Abhaya Rani” means:', ['Silent Queen', 'Fearless Queen', 'Golden Queen', 'Distant Queen'], 1, '“Abhaya” means free from fear.'],
      ['Which foreign naval power challenged Ullal?', ['French', 'Portuguese', 'Dutch', 'Spanish'], 1, 'Portuguese fleets aimed to seize spice trade routes.'],
      ['Which traditional tactic aided her night naval defence?', ['Flaming fire-arrows (agnivana)', 'Submarines', 'Airplanes', 'Radar'], 0, 'Ignited arrows spread confusion on wooden enemy ships.'],
      ['What made Ullal economically attractive to traders?', ['Coal mines', 'Rich spice trade & thriving coastal port', 'Snow peaks', 'Oil wells'], 1, 'Pepper and spices sailed from Ullal across the Arabian Sea.'],
      ['Which value best defines Abbakka’s leadership?', ['Selfishness', 'Courageous unity & strategic wisdom', 'Surrender', 'Isolation'], 1, 'She stood beside merchants, soldiers, and ordinary villagers.'],
      ['Which regional performing art honours her story?', ['Yakshagana', 'Bhangra', 'Garba', 'Bihu'], 0, 'Coastal Karnataka’s Yakshagana celebrates her valour.'],
      ['Abbakka ruled during which century?', ['12th century', '16th century', '19th century', '21st century'], 1, 'She resisted Portuguese expansion in the 1500s.'],
      ['She protected her people mainly against:', ['Fair trade', 'Foreign domination & unjust tributes', 'Rainstorms', 'Schools'], 1, 'She refused to surrender Ullal’s independence.'],
      ['India honoured Rani Abbakka through:', ['Only rumors', 'Postage stamps & coastal patrol vessels', 'Ignoring history', 'Banning her name'], 1, 'She is honoured nationwide as an early freedom icon.'],
    ],
  }),
];
