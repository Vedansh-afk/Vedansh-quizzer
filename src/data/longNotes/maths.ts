import type { ChapterLongNotes } from './science';

export const MATHS_LONG_NOTES: Record<string, ChapterLongNotes> = {
  'mat-1': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Indian vs International Place Value Systems Compared',
        points: [
          'Indian system groups commas as 3-2-2-2 from right to left: Ones (3) | Thousands (2) | Lakhs (2) | Crores (2). Example: 12,34,56,789 = Twelve crore thirty-four lakh fifty-six thousand seven hundred eighty-nine.',
          'International system groups commas strictly in 3-3-3 from right to left: Ones | Thousands | Millions | Billions. Example: 123,456,789 = One hundred twenty-three million four hundred fifty-six thousand seven hundred eighty-nine.',
          'Quick conversion table to memorise: 1 Lakh = 100 Thousand (10⁵) | 10 Lakhs = 1 Million (10⁶) | 1 Crore = 10 Million (10⁷) | 100 Crore = 1 Billion (10⁹).',
        ],
        formulaOrQuote: '10 Lakhs = 1 Million | 1 Crore = 10 Million | 100 Crores = 1 Billion',
      },
      {
        heading: 'Estimation, Rounding & Mental Benchmarks',
        points: [
          'When estimating sums or populations, check the digit immediately to the right of your rounding place: 0–4 rounds DOWN (keep digit); 5–9 rounds UP (add 1).',
          'Benchmarks make huge numbers meaningful: India’s coastline exceeds 7,500 km, a crore seconds is ~115 days, and a human heart beats roughly 1,00,000 times per single day!',
          'Common Mistake: Forgetting leading zeroes when converting words to digits — e.g., "Five crore two thousand" is 5,00,02,000 (NOT 5,2000). Always write blank place holders.',
        ],
      },
    ],
  },
  'mat-2': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Order of Operations & Reading Terms Properly',
        points: [
          'Expressions are evaluated in a universal order so every mathematician reaches the exact same answer: Brackets first → Multiplication & Division (strictly left to right) → Addition & Subtraction (strictly left to right).',
          'Split complex expressions into terms separated by top-level (+) or (–) signs. Example: 18 + 4 × 5 – 12 ÷ 3 has 3 terms → 18 + 20 – 4 = 34.',
          'Swapping terms safely: keep the sign attached directly to its number! 25 – 8 + 5 equals 25 + 5 – 8 = 22 (NOT 25 – 13).',
        ],
        formulaOrQuote: 'Distributive Law: a × (b + c) = (a × b) + (a × c) | Subtraction inside bracket flips inner signs: a – (b + c) = a – b – c',
      },
      {
        heading: 'Worked Step-by-Step Bracket Problems',
        points: [
          'Problem 1: Simplify 50 – (12 + 8 × 2). First multiply inside bracket: 8 × 2 = 16 → 50 – (12 + 16) → 50 – 28 = 22.',
          'Problem 2: Fast mental multiply 48 × 99 → rewrite as 48 × (100 – 1) = 4800 – 48 = 4752!',
          'Problem 3: Always test equivalence with numbers when unsure: 3(x + 4) = 3x + 12. Plug in x = 2 → 3(6) = 18 and 6 + 12 = 18 (match!).',
        ],
      },
    ],
  },
  'mat-3': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Decimal Place Value & Comparing Decimals',
        points: [
          'Moving RIGHT after the decimal point divides place value by 10 each step: Tenths (1/10 = 0.1), Hundredths (1/100 = 0.01), Thousandths (1/1000 = 0.001).',
          'To compare decimals without falling for traps, align decimal points and pad trailing zeroes so both have equal decimal places: comparing 0.6 vs 0.58 → write 0.60 vs 0.58 → 0.60 > 0.58!',
          'Adding trailing zeroes right of a decimal never changes its value (2.5 = 2.50 = 2.500), whereas adding zeroes right after the point DOES (2.5 ≠ 2.05).',
        ],
        formulaOrQuote: '1 cm = 0.01 m | 1 mm = 0.1 cm = 0.001 m | 1 g = 0.001 kg | 1 mL = 0.001 L',
      },
      {
        heading: 'Decimal Addition, Subtraction & Real-Life Conversions',
        points: [
          'Worked Example (Subtraction): 15 – 4.37 → write 15.00 – 4.37 lining up the dots vertically → borrow cleanly → 10.63.',
          'Multiply/Divide by 10, 100, 1000: multiplying shifts the decimal RIGHT by the number of zeroes (3.45 × 100 = 345); dividing shifts it LEFT (3.45 ÷ 10 = 0.345).',
          'Always estimate first to catch misplaced decimal points: ₹14.75 + ₹9.80 ≈ ₹15 + ₹10 = ₹25 (exact: ₹24.55).',
        ],
      },
    ],
  },
  'mat-4': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Variables, Coefficients, Constants & Like Terms',
        points: [
          'A letter-number (variable) like n, x, or p represents an unknown or changing quantity. A fixed value like 7 or –3 is a constant.',
          'In the term 5x², 5 is the numerical coefficient, x is the variable, and 2 is the exponent. Only LIKE terms (identical variable parts!) can be combined: 6a + 4a – 2a = 8a, whereas 6a + 4b stays 6a + 4b.',
          'Real-life algebra translation: "5 less than twice a number x" is 2x – 5 (NOT 5 – 2x!). "Half a number increased by 3" is x/2 + 3.',
        ],
        formulaOrQuote: 'Perimeter of Square = 4s | Rectangle = 2(l + b) | Matchstick Chain Rule = 3n + 1',
      },
      {
        heading: 'Substitution & Pattern Rules (Worked Examples)',
        points: [
          'Evaluate 4x – 3y + 7 when x = 5 and y = 2: substitute carefully with brackets → 4(5) – 3(2) + 7 = 20 – 6 + 7 = 21.',
          'Finding a number pattern rule: Sequence 5, 9, 13, 17… increases by +4 each step → starts with 4n, check n = 1: 4(1) = 4, need +1 → Rule = 4n + 1!',
          'Check n = 20 using the rule: 4(20) + 1 = 81 (no need to count 20 steps manually!).',
        ],
      },
    ],
  },
  'mat-5': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Intersecting, Perpendicular & Parallel Lines',
        points: [
          'Two lines on a flat plane that cross at one point are intersecting lines. Opposite angles formed (vertically opposite angles) are ALWAYS equal.',
          'Adjacent angles forming a straight line add up to 180° (linear pair). Perpendicular lines intersect at exactly 90°.',
          'Parallel lines (l ∥ m) stay the exact same distance apart forever and never intersect — like opposite edges of a ruler or railway tracks.',
        ],
      },
      {
        heading: 'Transversal Angle Relationships (F · Z · C Rules)',
        points: [
          'Corresponding Angles (F-shape): occupy the same relative corner at each intersection. When lines are parallel, corresponding angles are EQUAL.',
          'Alternate Interior Angles (Z-shape): sit on opposite sides of the transversal inside the parallel lines. When lines are parallel, alternate interior angles are EQUAL.',
          'Co-interior / Allied Angles (C-shape): sit on the same side of the transversal between parallel lines. When lines are parallel, they are SUPPLEMENTARY (add to 180°)!',
        ],
        formulaOrQuote: 'F-Shape: Corresponding (Equal) | Z-Shape: Alternate Interior (Equal) | C-Shape: Co-interior (Sum = 180°)',
      },
      {
        heading: 'Worked Example: Finding All Missing Angles',
        points: [
          'If line t cuts parallel lines l ∥ m creating an angle of 65°, its vertically opposite angle = 65°; its corresponding angle = 65°; its alternate interior angle = 65°.',
          'Its linear pair and co-interior angles both equal 180° – 65° = 115°. Notice every single one of the 8 angles is either 65° or 115°!',
          'Converse test: If a transversal gives equal corresponding angles, the two lines are GUARANTEED to be parallel.',
        ],
      },
    ],
  },
  'mat-6': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Divisibility Shortcuts, Parity & Number Tricks',
        points: [
          'Parity laws: Even + Even = Even | Odd + Odd = Even | Even + Odd = Odd | Odd × Odd = Odd | Any number × Even = Even.',
          'Quick divisibility rules: by 3 or 9 (sum of digits divisible by 3 or 9); by 4 (last 2 digits divisible by 4); by 5 (ends in 0 or 5); by 11 (difference of alternating digit sums is 0 or a multiple of 11).',
          'Palindromes read the same forward and backward (121, 3443, 9889). Cryptarithms replace hidden digits with letters — start with units/carry columns where only 0 or 1 can carry!',
        ],
      },
      {
        heading: 'Supercells, Digital Roots & Collatz Patterns',
        points: [
          'In number puzzles like Supercells, a number beats its immediate horizontal/vertical neighbours only if strictly larger — look at edges and corners first.',
          'Kaprekar-style reversals and digit sums help reveal hidden mathematical symmetry without checking every case by brute force.',
          'Try this trick: Think of any 3-digit number (abc) with a ≠ c → reverse it (cba) → subtract smaller from larger → result is ALWAYS a multiple of 99 (middle digit is always 9)!',
        ],
      },
    ],
  },
  'mat-7': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Triangle Inequality & Angle Sum Property',
        points: [
          'Triangle Inequality Theorem: Three line segments form a valid triangle ONLY if the sum of ANY two sides is strictly GREATER than the third side. (Test quickly: smallest + middle > largest!).',
          'Worked Example: Can 4 cm, 5 cm, 9 cm form a triangle? 4 + 5 = 9 (NOT strictly greater than 9 → flat line, NO triangle!). Can 5 cm, 6 cm, 9 cm? 5 + 6 = 11 > 9 (YES!).',
          'Angle Sum Property: The three interior angles of ANY triangle always sum to exactly 180° (equilateral = 60° each).',
        ],
        formulaOrQuote: 'a + b > c | ∠A + ∠B + ∠C = 180° | Exterior Angle = Sum of Two Remote Interior Angles',
      },
      {
        heading: 'Classification & Exterior Angle Property',
        points: [
          'By sides: Equilateral (3 equal sides), Isosceles (2 equal sides; base angles opposite equal sides are equal!), Scalene (all sides different).',
          'By angles: Acute (all < 90°), Right (one = 90°), Obtuse (one > 90°). A triangle can NEVER have two right or two obtuse angles.',
          'Exterior Angle Worked Example: If two remote interior angles are 45° and 65°, the exterior angle = 45° + 65° = 110°.',
        ],
      },
    ],
  },
  'mat-8': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Multiplying Fractions & Area Model Intuition',
        points: [
          'Multiply fractions straight across: (a/b) × (c/d) = (a × c) / (b × d). Always simplify (cross-cancel common factors!) BEFORE multiplying to keep numbers tiny and error-free.',
          'Visual meaning: "1/2 of 3/4" means taking half of a 3/4 shaded bar, which equals 3/8 — smaller than BOTH original proper fractions!',
          'Convert mixed numbers into improper fractions first! Worked Example: 1½ × 2⅓ = (3/2) × (7/3) = cancel the 3s → 7/2 = 3½.',
        ],
        formulaOrQuote: 'Multiply: (a/b) × (c/d) = ac/bd | Divide (KCF): (a/b) ÷ (c/d) = (a/b) × (d/c)',
      },
      {
        heading: 'Dividing Fractions (Keep · Change · Flip)',
        points: [
          'The reciprocal of a non-zero fraction a/b is b/a (their product is always 1). Example: reciprocal of 5/7 is 7/5; reciprocal of 4 is 1/4.',
          'Division rule: Keep the first fraction, Change ÷ to ×, Flip the second fraction to its reciprocal! Example: (3/4) ÷ (3/8) = (3/4) × (8/3) = 2.',
          'Real-life check: Dividing 3 metres of ribbon into ½-metre pieces gives 3 ÷ ½ = 6 pieces (NOT 1.5!).',
        ],
      },
    ],
  },
  'mat-9': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Four Triangle Congruence Criteria (With Order Warning!)',
        points: [
          'Two figures are congruent (≅) if they have the EXACT same shape AND exact same size — one fits completely over the other without stretching.',
          'SSS (Side–Side–Side): all three corresponding sides match. SAS (Side–Angle–Side): two sides AND the INCLUDED angle trapped right between them match.',
          'ASA (Angle–Side–Angle) / AAS: two angles and a corresponding side match. RHS (Right angle–Hypotenuse–Side): for right-angled triangles only.',
        ],
        formulaOrQuote: 'Valid: SSS · SAS · ASA · RHS | NOT Valid: AAA (same shape, different size!) or SSA',
      },
      {
        heading: 'Matching Vertex Order Correctly',
        points: [
          'Writing ΔABC ≅ ΔPQR implies EXACT vertex pairing: A↔P, B↔Q, C↔R, so AB = PQ, BC = QR, CA = RP, and ∠B = ∠Q.',
          'Mirror-flipped triangles can still be congruent — flip/rotate them mentally to check matching side lengths.',
          'Real-world uses: mass-produced tiles, gears, phone screens, bridge trusses, and stamp templates all depend on congruence.',
        ],
      },
    ],
  },
  'mat-10': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Sign Rules for Integer Arithmetic (Clear Reference)',
        points: [
          'Addition: Same signs → add magnitudes, keep the sign (–4 + –7 = –11). Different signs → subtract smaller from larger, keep sign of the larger magnitude (–9 + 5 = –4).',
          'Subtraction: Subtracting a negative is the same as ADDING its positive! Always rewrite: a – (–b) = a + b. Example: 6 – (–4) = 10.',
          'Multiplication & Division: Same signs → POSITIVE (+). Opposite signs → NEGATIVE (–). Example: (–6) × (–5) = +30 | (–24) ÷ 6 = –4.',
        ],
        formulaOrQuote: '(+) × (+) = (+) | (–) × (–) = (+) | (+) × (–) = (–) | (–) × (+) = (–)',
      },
      {
        heading: 'Number Line Intuition & Real-World Examples',
        points: [
          'On a horizontal number line, numbers strictly increase going RIGHT: –8 < –2 < 0 < 3 < 7. Caution: –10 is SMALLER than –3 because it lies farther left!',
          'Elevators, mountain heights (+8,848 m) vs ocean depths (–1,200 m), winter temperatures (–5°C rising by 9°C → +4°C), and bank deposits/debits all rely on integers.',
          'Multiplying an EVEN count of negative factors yields (+); an ODD count yields (–).',
        ],
      },
    ],
  },
  'mat-11': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Mean, Median, Mode & Range Explained',
        points: [
          'Mean (average) = (Sum of all observations) ÷ (Total count of observations). Sensitive to extreme outliers!',
          'Median = exact middle value AFTER sorting data in ascending or descending order. For an even number of items, average the two middle values.',
          'Mode = value that appears most frequently (useful for shoe sizes or favourite flavours). Range = Highest value – Lowest value (shows data spread).',
        ],
        formulaOrQuote: 'Mean = Sum ÷ Count | Range = Max – Min | Always sort BEFORE finding Median!',
      },
      {
        heading: 'Worked Data Set Example',
        points: [
          'Data: 8, 5, 12, 5, 10. Sorted: 5, 5, 8, 10, 12.',
          'Mean = (5+5+8+10+12) ÷ 5 = 40 ÷ 5 = 8 | Median = 8 (middle) | Mode = 5 (appears twice) | Range = 12 – 5 = 7.',
          'Double bar graphs let you compare two related series (e.g., Unit Test 1 vs Unit Test 2 scores) cleanly on the same labelled axis with a legend.',
        ],
      },
    ],
  },
  'mat-12': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'The Balance Method & Transposition Rules',
        points: [
          'Think of an equation as a balanced weighing scale: whatever operation you apply to the Left Hand Side (LHS), apply the exact same operation to the Right Hand Side (RHS).',
          'Shortcut (Transposition): crossing the (=) sign flips every operation to its inverse: (+) ↔ (–) and (×) ↔ (÷).',
          'Always CHECK your final answer by plugging it back into the original equation!',
        ],
        formulaOrQuote: 'ax + b = c  ⇒  ax = c – b  ⇒  x = (c – b) / a',
      },
      {
        heading: 'Worked Multi-Step & Word Problems',
        points: [
          'Solve 3x – 7 = 14: Move –7 → 3x = 14 + 7 = 21 → Divide by 3 → x = 7. Check: 3(7) – 7 = 21 – 7 = 14 ✓.',
          'Word Problem: "When 5 is added to 4 times a number, the result is 37." Let number = n → 4n + 5 = 37 → 4n = 32 → n = 8.',
          'Bracket Equation: 2(y + 3) = 18 → divide both sides by 2 first (fast!): y + 3 = 9 → y = 6!',
        ],
      },
    ],
  },
};
