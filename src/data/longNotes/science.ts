import type { NoteSection } from '../../types';

export interface ChapterLongNotes {
  readTimeMin: number;
  sections: NoteSection[];
}

export const SCIENCE_LONG_NOTES: Record<string, ChapterLongNotes> = {
  'sci-1': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'How Scientific Questions Grow into Discoveries',
        points: [
          'Every major scientific idea starts when someone observes an everyday pattern — like why curd tastes sour, why puddles vanish faster on windy days, or why iron gates rust during monsoons — and asks a clear, testable question.',
          'Scientists never rely on a single lucky guess. They form a hypothesis (a logical prediction), plan a fair test where only one factor changes at a time, keep all other factors constant (controlled variables), and record exact observations in tables.',
          'When measurements disagree with an old explanation, scientists do not discard the evidence. Instead, they refine or replace the old model — which is why science is described as "ever-evolving".',
        ],
        formulaOrQuote: 'Observe → Question → Hypothesize → Fair Test → Record Data → Conclude → Share & Verify',
      },
      {
        heading: 'Variables, Measurement, and Fair Testing (Detailed Example)',
        points: [
          'Suppose you test whether warm water dissolves sugar faster than cold water. Changed (independent) variable: water temperature. Measured (dependent) variable: time taken to dissolve completely.',
          'Controlled variables that MUST stay identical: amount of water (100 mL), amount of sugar (1 spoon), grain size, and stirring speed. Changing two variables at once makes the result unreliable.',
          'Measuring tools such as thermometers, stopwatches, rulers, and weighing balances remove guesswork and allow classmates or scientists in another country to repeat your exact test and compare numbers.',
        ],
      },
      {
        heading: 'Safety, Ethics, and Interconnected Science',
        points: [
          'A good investigator wears safety protection when heating or handling liquids, labels every container clearly, and never tastes unknown substances.',
          'Science bridges subjects: baking a chapati combines chemistry (dough rising/browning), physics (heat transfer by conduction and radiation), and biology (energy from carbohydrates).',
          'Common Mistake to Avoid: Calling a hypothesis a "proven fact" before testing it, or skipping repeated trials. Always run 2–3 trials and take the average when measuring time or distance.',
        ],
      },
    ],
  },
  'sci-2': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Chemical Nature of Everyday Acids, Bases & Neutrals',
        points: [
          'Acids are substances containing hydrogen compounds that taste sour in safe food items: citric acid (lemon, orange), acetic acid (vinegar), lactic acid (curd), tartaric acid (tamarind, grapes), and oxalic acid (spinach, tomato).',
          'Bases feel soapy or slippery when rubbed between fingers and taste bitter (never taste lab bases!). Common examples include sodium bicarbonate (baking soda), soap solution, lime water (calcium hydroxide), and milk of magnesia (magnesium hydroxide).',
          'Neutral substances are neither acidic nor basic — pure distilled water, common salt (NaCl) solution, sugar water, and cooking oil leave both red and blue litmus completely unchanged.',
        ],
      },
      {
        heading: 'Natural Indicators Colour Guide (Exam Comparison)',
        points: [
          'Litmus (from lichens — a partnership of algae & fungus): stays purple in neutral water, turns BLUE → RED in acid, and RED → BLUE in base.',
          'Turmeric paper: stays bright yellow in both acid AND neutral solutions, and turns vivid REDDISH-BROWN in basic solutions (that is why curry stains turn reddish when washed with alkaline soap!).',
          'China-rose (hibiscus) / red rose petal extract: starts light pink, turns DARK PINK / MAGENTA in acids, and turns GREEN in bases. Olfactory indicators like onion and vanilla change smell in bases.',
        ],
        formulaOrQuote: 'Mnemonic — ABR: Acid turns Blue → Red | BAR: Base turns Red → Blue | Turmeric + Base = Reddish-Brown',
      },
      {
        heading: 'Neutralisation in Daily Life (Worked Explanations)',
        points: [
          'During neutralisation, equal strengths of an acid and a base cancel each other out chemically, producing a neutral salt, water, and releasing warmth (exothermic reaction): HCl + NaOH → NaCl + H₂O + Heat.',
          'Indigestion relief: The stomach naturally produces hydrochloric acid (HCl) for digestion. Excess acid causes discomfort, so mild basic antacids (milk of magnesia) neutralise it.',
          'Ant bites & wasp stings: Ants inject formic acid → soothe with mild base like baking soda paste or calamine (zinc carbonate). Wasp stings are slightly basic → soothe with mild vinegar.',
          'Farming & Factory waste: Overuse of chemical fertilisers can turn soil too acidic (treated with basic quicklime/slaked lime) or too basic (treated with organic manure that slowly releases gentle acids). Acidic factory effluent is neutralised before discharge into rivers.',
        ],
      },
    ],
  },
  'sci-3': {
    readTimeMin: 15,
    sections: [
      {
        heading: 'Inside an Electric Cell, Battery & Complete Circuit',
        points: [
          'An electric cell converts stored chemical energy into electrical energy. Its raised metal cap is the POSITIVE (+) terminal and its flat metal disc is the NEGATIVE (–) terminal.',
          'When two or more cells are joined properly — (+) of one cell touching (–) of the next — they form a battery, boosting total voltage (two 1.5 V cells in series = 3 V; three cells = 4.5 V).',
          'Electric current flows only through a complete, unbroken closed loop. By convention, current direction is drawn from (+) to (–) outside the cell, powering bulbs, buzzers, or motors.',
        ],
        formulaOrQuote: 'Series Voltage: V_total = 1.5 V × Number of Cells | Closed Loop = ON | Any Break = OFF',
      },
      {
        heading: 'Components, Symbols & LED Polarity',
        points: [
          'Circuit symbols let engineers anywhere read diagrams quickly: a cell uses one long thin line (+) and one short thick line (–); a bulb is drawn with a loop filament inside a circle; a switch shows a hinged bridge.',
          'A switch works by safely introducing or closing a small air gap in the conducting path. Air is an insulator, so an open switch stops current immediately.',
          'LEDs (Light Emitting Diodes) glow brightly using very little power and last longer than filament bulbs, but they ONLY allow current in one direction — long leg connects to (+) and short leg connects to (–).',
        ],
      },
      {
        heading: 'Conductors vs Insulators & Electrical Safety',
        points: [
          'Good conductors (copper, aluminium, silver, steel, brass) let electric charges move effortlessly and are used inside wires and plug pins. Graphite (pencil lead) is a notable non-metal conductor.',
          'Insulators (rubber, dry wood, plastic, glass, air, ceramic) block charge flow and are wrapped around wire handles, screwdriver grips, and wall switch plates to prevent electric shocks.',
          'Safety rules: never touch switches with wet hands (impure tap water conducts electricity!), never plug metal pins into wall sockets, and always do school experiments only with low-voltage 1.5 V dry cells.',
        ],
      },
    ],
  },
  'sci-4': {
    readTimeMin: 13,
    sections: [
      {
        heading: 'Physical Properties: Metals vs Non-Metals Side-by-Side',
        points: [
          'Lustre: Freshly cut metals (gold, silver, copper, iron) shine brightly. Non-metals (sulphur, charcoal, wood) appear dull — exception: iodine crystals and diamond are lustrous.',
          'Malleability & Ductility: Metals can be hammered into thin sheets (aluminium foil, iron sheets) and drawn into long wires (copper cables). Non-metals are brittle and shatter when struck.',
          'Conductivity & Sonority: Metals conduct heat and electricity well and produce a ringing sound (sonorous) when tapped — ideal for school bells, cooking pans, and wiring. Exceptions: mercury is liquid at room temperature; sodium and potassium are soft enough to cut with a knife.',
        ],
      },
      {
        heading: 'Corrosion, Rusting & Prevention Methods',
        points: [
          'Rusting is a slow chemical reaction requiring BOTH oxygen (air) AND water/moisture. Iron reacts to form flaky reddish-brown iron oxide (rust), gradually weakening bridges, gates, and ship hulls.',
          'Green coating on copper & black tarnish on silver: Copper exposed to moist air forms a dull green layer; silver reacts with sulphur traces in air to turn black.',
          'How to prevent rusting: (1) Painting or oiling/greasing blocks air & moisture; (2) Galvanisation coats iron with a protective layer of zinc; (3) Alloying (stainless steel mixes iron with chromium & nickel) resists rust naturally.',
        ],
        formulaOrQuote: 'Iron + Oxygen + Water (Moisture) → Hydrated Iron Oxide (Rust)',
      },
      {
        heading: 'Oxide Nature & Real-World Uses',
        points: [
          'Metallic oxides (like magnesium oxide ash dissolved in water) generally form BASIC solutions that turn red litmus blue.',
          'Non-metallic oxides (like carbon dioxide or sulphur dioxide dissolved in water) form ACIDIC solutions that turn blue litmus red — the reason polluted air can create acid rain.',
          'Key uses of non-metals: Oxygen supports respiration & combustion; Nitrogen keeps soil fertile and prevents packaged chips from going stale; Chlorine disinfects drinking water; Carbon (graphite) makes pencil leads and batteries.',
        ],
      },
    ],
  },
  'sci-5': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Physical Changes vs Chemical Changes Explained',
        points: [
          'In a physical change, ONLY physical appearance changes (shape, size, state, or temperature) and NO brand-new substance is created. Examples: melting ice, folding paper, cutting vegetables, dissolving salt in water, stretching a rubber band.',
          'In a chemical change (chemical reaction), atoms rearrange to form one or more COMPLETELY NEW substances with different chemical properties. Examples: burning wood, souring milk into curd, rusting iron, digesting food, cooking an egg.',
          'Watch out for reversible vs irreversible clues! Melting wax is physical (reversible), while burning the wick produces CO₂, water vapour, ash, and soot — chemical (irreversible).',
        ],
      },
      {
        heading: 'Five Telltale Signs of a Chemical Change',
        points: [
          '1. Change in colour (iron turns reddish-brown; green copper sulphate turns bluish-green when iron nails react with it).',
          '2. Release of gas/bubbles (vinegar + baking soda fizzes briskly releasing carbon dioxide gas, which turns lime water milky!).',
          '3. Production of heat, light, or sound (burning magnesium ribbon emits dazzling white light and forms white MgO ash).',
          '4. Change in smell or taste (spoiled food or cooked dough). 5. Formation of an insoluble solid (precipitate).',
        ],
        formulaOrQuote: 'Lime Water Test: Calcium Hydroxide + CO₂ → Calcium Carbonate (White Milky Precipitate) + H₂O',
      },
      {
        heading: 'Slow Natural Chemical Changes: Weathering & Combustion',
        points: [
          'Rock weathering combines physical forces (freezing water cracking stone, wind sandblasting) with slow chemical reactions (weak acidic rainwater dissolving limestone) over thousands of years to build soil.',
          'Combustion needs three ingredients (the Fire Triangle): Fuel (wood, LPG), Oxygen (air), and Ignition Temperature (sufficient heat). Removing any one extinguishes the flame.',
          'Crystallisation is a PHYSICAL purification method: cooling a hot saturated salt or copper sulphate solution produces sparkling pure crystals without forming a new substance.',
        ],
      },
    ],
  },
  'sci-6': {
    readTimeMin: 12,
    sections: [
      {
        heading: 'Understanding Adolescence and Puberty',
        points: [
          'Adolescence is the transitional life stage (roughly ages 10–19) during which the body matures from childhood into adulthood. Puberty marks the physical changes that happen during this period.',
          'Everyone grows on a slightly different timetable — some classmates shoot up in height earlier, others a year or two later. These differences are completely normal and natural.',
          'Hormones act as chemical messengers travelling through the bloodstream to coordinate height growth, voice changes, mood shifts, and the development of reproductive organs.',
        ],
      },
      {
        heading: 'Key Physical & Emotional Changes',
        points: [
          'Growth spurt: Long bones in legs and arms lengthen rapidly. Eating calcium-rich foods (milk, curd, ragi, green leaves) and protein (pulses, paneer, eggs) supports healthy bone & muscle building.',
          'Voice & skin: The voice box (larynx) enlarges more noticeably in boys, forming a visible bump called the Adam’s apple and temporarily causing voice cracks. Active sweat and oil glands mean regular bathing and face washing help prevent pimples and odour.',
          'Emotional awareness: Feeling curious, self-conscious, independent, or suddenly moody is part of brain growth. Open conversations with trusted parents, teachers, or school counsellors build confidence.',
        ],
      },
      {
        heading: 'Menstrual Hygiene, Nutrition & Healthy Choices',
        points: [
          'Menstruation is a healthy, natural monthly biological cycle in girls that signals reproductive maturity. Clean sanitary pads, regular changing every 4–6 hours, and proper disposal support comfort and health.',
          'Avoid myths and taboos around adolescence and menstruation — rely on accurate biology and respectful support for peers.',
          'Balanced daily routine: eat whole grains, seasonal fruits, iron-rich foods (spinach, jaggery, dates), sleep 8–9 hours nightly, play outdoors daily, limit excessive screen time, and firmly say NO to tobacco, alcohol, or unsafe substances.',
        ],
      },
    ],
  },
  'sci-7': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Three Modes of Heat Transfer Compared',
        points: [
          'Conduction: Heat moves particle-by-particle through SOLIDS without the material shifting places. Good conductors (copper, steel, aluminium) heat quickly; insulators (wood, plastic, trapped air, wool) slow heat loss dramatically.',
          'Convection: Heat travels inside LIQUIDS and GASES as warm, less-dense fluid rises and cooler, denser fluid sinks to replace it, creating continuous circulation loops called convection currents.',
          'Radiation: Heat travels straight across empty space (vacuum) as infrared energy — no particles or medium required! That is how sunlight warms Earth across millions of kilometres of space.',
        ],
        formulaOrQuote: 'Solids → Conduction | Liquids & Gases → Convection Currents | Vacuum / Space → Radiation',
      },
      {
        heading: 'Sea Breeze vs Land Breeze (Coastal Convection)',
        points: [
          'During the DAY: Land heats up much faster than sea water. Warm air above land expands and rises, creating low pressure. Cooler, heavier air over the sea sweeps inland to fill the gap → SEA BREEZE.',
          'During the NIGHT: Land cools down much faster than the sea. Now the warmer air above the sea rises, and cooler air from the land flows seaward → LAND BREEZE.',
          'This natural convection moderates coastal cities like Mumbai, Kochi, and Chennai so summers and winters feel less extreme than inland deserts.',
        ],
      },
      {
        heading: 'Clothing, Architecture & the Water Cycle Link',
        points: [
          'Dark-coloured, rough surfaces absorb more radiant heat (great for winter jackets & solar cookers). Light-coloured, shiny surfaces reflect radiant heat (great for summer cotton shirts & whitewashed desert roofs).',
          'Woollen clothes do NOT generate their own warmth — trapped air pockets inside wool act as a thermal insulator, slowing body heat from escaping. Wearing two thin blankets traps an extra insulating air layer!',
          'In the Water Cycle, solar radiation heats lakes/oceans → water evaporates and rises by convection → cools at high altitude to condense into clouds → falls back as rain/snow (precipitation) → seeps underground to recharge groundwater (infiltration).',
        ],
      },
    ],
  },
  'sci-8': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Measuring Time: Ancient Clocks to Quartz & Atomic Accuracy',
        points: [
          'Early societies tracked repeating natural cycles: sundials (shadow angle), sandglasses/hourglass, water clocks (ghatika-yantra / clepsydra), and candle clocks.',
          'Galileo noticed a simple pendulum swings with a steady time period (T) — the time for one complete to-and-fro oscillation. T depends on the LENGTH of the string, NOT the bob’s mass (for small swings).',
          'Modern precision watches use tiny vibrating quartz crystals (accurate to seconds per month), while GPS satellites and scientific labs rely on atomic clocks.',
        ],
        formulaOrQuote: 'Time Period (T) = Total Time ÷ Number of Oscillations | Speed (v) = Distance ÷ Time',
      },
      {
        heading: 'Speed Calculations & Unit Conversion (Worked Examples)',
        points: [
          'SI unit of speed is metres per second (m/s); highway vehicles use kilometres per hour (km/h).',
          'Conversion rule: Multiply km/h by 5/18 to get m/s. Multiply m/s by 18/5 to get km/h. Worked Example: A train runs at 72 km/h → 72 × (5/18) = 20 m/s.',
          'Worked Example 2: If a cyclist travels 300 m in 60 s, Speed = 300 ÷ 60 = 5 m/s. If they maintain 5 m/s for 10 min (600 s), Distance = 5 × 600 = 3000 m = 3 km.',
        ],
      },
      {
        heading: 'Uniform vs Non-Uniform Motion & Instruments',
        points: [
          'Uniform motion: equal distances covered in equal time intervals (straight, tilted line on a distance–time graph).',
          'Non-uniform motion: speed varies continuously, like a bus stopping in city traffic (curved or jagged distance–time graph). A horizontal flat line means the object is at REST (zero speed).',
          'Dashboard tools: A speedometer shows instantaneous speed (km/h), while an odometer counts total cumulative distance travelled (km).',
        ],
      },
    ],
  },
  'sci-9': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Journey of Food Through the Human Digestive System',
        points: [
          '1. Mouth (Buccal Cavity): Teeth cut and grind food mechanically while saliva mixes in amylase enzyme, converting complex starch into sweet simpler sugars.',
          '2. Food Pipe (Oesophagus): Rhythmic wave-like muscle squeezes (peristalsis) gently push chewed food downward into the stomach.',
          '3. Stomach & Liver/Pancreas: Stomach secretes acid (kills germs) and digestive juices for proteins. Liver produces bile (stored in gall bladder) to break fats into tiny droplets; pancreas adds enzymes.',
          '4. Small Intestine (~6–7 m coiled): Complete digestion and absorption happen here through millions of tiny finger-like villi that dramatically increase surface area. Large intestine absorbs leftover water and salts before egestion.',
        ],
      },
      {
        heading: 'How Herbivores Digest Tough Grass (Ruminants)',
        points: [
          'Cows, buffaloes, and deer swallow grass quickly into a special stomach pouch called the rumen, where helpful bacteria soften tough cellulose into partially digested cud.',
          'Later while resting, animals bring the cud back up to their mouths and chew it steadily again (rumination) for thorough digestion.',
          'Birds lack teeth and swallow tiny grit stones into a muscular gizzard to grind grains.',
        ],
      },
      {
        heading: 'Breathing vs Cellular Respiration',
        points: [
          'Breathing is the PHYSICAL movement of pulling oxygen-rich air in (inhalation: ribs move UP & OUT, diaphragm flattens DOWN) and pushing CO₂-rich air out (exhalation: ribs move IN & DOWN, diaphragm domes UP).',
          'Cellular respiration is the CHEMICAL reaction inside every cell: Glucose + Oxygen → Carbon Dioxide + Water + Energy. Note that exhaled air turns lime water milky because it contains ~4% CO₂!',
          'Other organisms: Fish extract dissolved O₂ through feathery gills; earthworms breathe through moist skin; insects take in air via tiny side pores called spiracles connected to tracheae tubes.',
        ],
        formulaOrQuote: 'Glucose + O₂ → CO₂ + H₂O + Energy (Cellular Respiration)',
      },
    ],
  },
  'sci-10': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Photosynthesis: How Leaves Manufacture Food',
        points: [
          'Green plants are autotrophs — they combine carbon dioxide (CO₂ entered through tiny leaf pores called stomata), water + minerals (pulled up from soil by roots), and trapped sunlight energy inside green chlorophyll pigments to manufacture glucose food and release oxygen (O₂).',
          'Leaf starch test proof: Boil a sunlit leaf in water → remove green pigment in alcohol (using a safe water bath!) → add iodine drops. Blue-black colour proves stored starch is present!',
          'Guard cells surround every stoma pore, swelling open during daylight for gas exchange and closing during extreme heat or night to conserve precious water.',
        ],
        formulaOrQuote: '6 CO₂ + 6 H₂O + Sunlight (via Chlorophyll) → C₆H₁₂O₆ (Glucose) + 6 O₂',
      },
      {
        heading: 'Transport Highways: Xylem vs Phloem',
        points: [
          'Xylem vessels act as sturdy one-way upward pipes pulling water and dissolved minerals from roots through stems all the way to leaves — powered by transpiration pull (gentle water evaporation through stomata).',
          'Phloem vessels transport manufactured sugary food (sap) in TWO directions — downward to storage roots/tubers AND upward to growing buds, flowers, and ripening fruits.',
          'Think of Xylem as the water supply pipe ("Xy" → W-a-t-e-r UP) and Phloem as the food delivery line ("Ph" → Food flows everywhere!).',
        ],
      },
      {
        heading: 'Respiration in Plants & Soil Balance',
        points: [
          'A very common myth is that plants do not respire! In reality, roots, stems, and leaves ALL respire 24 hours a day to release energy from glucose for growth and repair.',
          'During bright daytime, photosynthesis outpaces respiration so plants release a NET surplus of oxygen. At night without sunlight, photosynthesis stops and only gentle CO₂ release from respiration continues.',
          'Roots absorb oxygen from tiny air pockets between soil particles — overwatering fills those pockets and suffocates roots.',
        ],
      },
    ],
  },
  'sci-11': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Rectilinear Propagation, Shadows & Translucent Objects',
        points: [
          'Light travels along straight paths (rectilinear propagation) inside a uniform medium — proven by viewing a candle flame through three aligned pinholes or forming a sharp shadow.',
          'Transparent materials (clear glass, clean water, air) transmit nearly all light; translucent materials (butter paper, frosted glass) scatter part of it; opaque materials (wood, brick, metal) block light completely and cast crisp dark shadows.',
          'A shadow always requires three things: (1) a light source, (2) an opaque object, and (3) a screen/surface behind it. Shadows are always dark regardless of the object’s colour, though their size grows as the object moves closer to the light.',
        ],
      },
      {
        heading: 'Pinhole Camera & Reflection Laws',
        points: [
          'A pinhole camera forms a real, upside-down (inverted) image on its screen because light rays from the candle’s top travel straight downward through the tiny hole while bottom rays travel straight upward.',
          'Reflection off a flat polished mirror follows two crisp laws: (1) The angle of incidence equals the angle of reflection (∠i = ∠r); (2) The incident ray, reflected ray, and normal all lie in the same flat plane.',
          'Plane mirror image checklist: Same size as object | Same distance behind mirror as object is in front | Upright (erect) | Virtual (cannot be caught on a screen) | Laterally inverted (left ↔ right swapped — why AMBULANCE is printed mirrored!).',
        ],
        formulaOrQuote: 'Law of Reflection: ∠i = ∠r | Plane Mirror: Virtual · Erect · Same Size · Laterally Inverted',
      },
      {
        heading: 'Periscopes, Kaleidoscopes & Everyday Applications',
        points: [
          'A periscope positions two plane mirrors tilted at exactly 45° facing each other inside a Z-shaped tube, allowing submarines or observers behind tall walls to peek over obstacles safely.',
          'A kaleidoscope arranges three narrow mirror strips into a triangle prism; colourful glass beads reflect repeatedly to form symmetrical changing geometric patterns.',
          'Rough paper or painted walls cause diffuse (scattered) reflection so we can comfortably read a book from any angle without blinding mirror glare.',
        ],
      },
    ],
  },
  'sci-12': {
    readTimeMin: 14,
    sections: [
      {
        heading: 'Earth’s Two Key Motions: Rotation & Revolution',
        points: [
          'Rotation: Earth spins west-to-east around its tilted axis once every ~24 hours. That eastward spin makes the Sun appear to rise in the East and sweep westward, causing day and night.',
          'Revolution: Earth orbits the Sun once every ~365¼ days (the extra quarter adds up to 1 Leap Day every 4 years — Feb 29!).',
          'Why seasons change (crucial myth-buster!): Seasons are NOT caused by Earth moving closer or farther from the Sun! Earth’s axis stays tilted at 23.5°, so when the Northern Hemisphere tilts toward the Sun it gets longer, more direct summer rays; six months later it tilts away for winter.',
        ],
        formulaOrQuote: 'Rotation (24 h) → Day & Night | Axial Tilt (23.5°) + Revolution (365¼ d) → Seasons',
      },
      {
        heading: 'Phases of the Moon Explained Clearly',
        points: [
          'The Moon produces NO light of its own — we see reflected sunlight. As the Moon orbits Earth roughly every 29.5 days (one lunar month), the sunlit portion visible from Earth grows and shrinks.',
          'Waxing phase (New Moon / Amavasya → Crescent → First Quarter → Gibbous → Full Moon / Purnima): bright side increases nightly.',
          'Waning phase (Full Moon → Gibbous → Last Quarter → Crescent → New Moon): bright side gradually shrinks back to dark.',
        ],
      },
      {
        heading: 'Solar & Lunar Eclipses (Why Not Every Month?)',
        points: [
          'Solar Eclipse (Sun – Moon – Earth): Occurs ONLY on a New Moon when the Moon passes directly between Sun and Earth, casting its shadow on a narrow strip of Earth. Never look directly at a solar eclipse without certified solar-filter glasses!',
          'Lunar Eclipse (Sun – Earth – Moon): Occurs ONLY on a Full Moon when Earth passes between Sun and Moon, casting Earth’s shadow across the Moon (turning it coppery red during totality). Safe to view with naked eyes!',
          'Why eclipses don’t happen twice every month: The Moon’s orbit is slightly tilted (~5°) relative to Earth’s orbital plane, so most months the Moon passes just above or below the exact shadow line.',
        ],
      },
    ],
  },
};
