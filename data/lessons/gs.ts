import type { Lesson } from "@/lib/types";

export const lessons: Lesson[] = [
  // ---------------------------------------------------------------- Life Science
  {
    id: "gs-life-science",
    subject: "gs",
    topic: "Life Science",
    title: "Life Science: Cells, Genetics, and Ecosystems",
    summary:
      "How cells work, how traits are inherited, how living things are classified, and how energy moves through a food chain.",
    minutes: 6,
    sections: [
      {
        heading: "Cells: The Basic Unit of Life",
        blocks: [
          {
            type: "p",
            text: "Every living thing is made of cells. Prokaryotic cells (bacteria) are simple and have no membrane-bound nucleus; their DNA floats loose inside the cell. Eukaryotic cells (plants, animals, fungi, and protists) keep their DNA inside a nucleus and have specialized parts called organelles.",
          },
          {
            type: "table",
            headers: ["Cell part", "Job"],
            rows: [
              ["Nucleus", "Holds the DNA and controls the cell"],
              ["Mitochondria", "Release energy from sugar (cellular respiration)"],
              ["Ribosomes", "Build proteins"],
              ["Cell membrane", "Controls what enters and leaves the cell"],
              ["Chloroplasts", "Carry out photosynthesis; in plant cells, not animal cells"],
              ["Cell wall", "Stiff outer layer that supports plant cells; animal cells have none"],
            ],
          },
          {
            type: "p",
            text: "Substances cross the cell membrane by diffusion, moving from where they are more concentrated to where they are less concentrated. Osmosis is the diffusion of water across a membrane. Active transport is different: the cell spends energy to move a substance from low concentration to high.",
          },
        ],
      },
      {
        heading: "Photosynthesis and Respiration",
        blocks: [
          {
            type: "formula",
            label: "Photosynthesis (in chloroplasts)",
            formula: "carbon dioxide + water + light energy → glucose + oxygen",
          },
          {
            type: "formula",
            label: "Cellular respiration (in mitochondria)",
            formula: "glucose + oxygen → carbon dioxide + water + energy (ATP)",
            note: "The two processes are opposites. Photosynthesis stores energy in sugar; respiration releases it.",
          },
          {
            type: "p",
            text: "Plants take in carbon dioxide and give off oxygen during photosynthesis. Both plants and animals carry out respiration.",
          },
        ],
      },
      {
        heading: "Cell Division and Genetics",
        blocks: [
          {
            type: "list",
            items: [
              "Mitosis makes two identical cells with the full set of chromosomes. The body uses it for growth and repair.",
              "Meiosis makes sex cells (sperm and eggs) with half the normal number of chromosomes. Human body cells have 46 chromosomes; sex cells have 23.",
              "DNA is a twisted ladder built from four bases. Adenine always pairs with thymine, and cytosine always pairs with guanine. RNA uses uracil in place of thymine.",
              "A gene is a section of DNA that codes for a trait. The different versions of a gene are called alleles.",
            ],
          },
          {
            type: "p",
            text: "A dominant allele (capital letter) hides a recessive allele (lowercase letter). The recessive trait shows up only when both alleles are recessive.",
          },
          {
            type: "example",
            title: "Using a Punnett square",
            problem:
              "In pea plants, purple flowers (P) are dominant over white flowers (p). A Pp plant is crossed with a pp plant. What percentage of the offspring should have white flowers?",
            steps: [
              "The first parent can pass on P or p. The second parent can pass on only p.",
              "Combine them every possible way: Pp, Pp, pp, pp.",
              "Pp plants are purple because they carry one dominant allele. Only pp plants are white.",
            ],
            answer:
              "2 out of 4, or 50%, are white. If both parents were Pp, the combinations would be PP, Pp, Pp, pp: 75% purple and 25% white.",
          },
        ],
      },
      {
        heading: "Classifying Living Things",
        blocks: [
          {
            type: "p",
            text: "Living things are sorted into groups that get smaller and more specific: kingdom, phylum, class, order, family, genus, species. A memory aid is King Philip Came Over For Good Soup. A kingdom holds the most kinds of organisms; a species holds just one.",
          },
          {
            type: "p",
            text: "A scientific name has two parts: the genus first (capitalized), then the species (lowercase). Humans are Homo sapiens: genus Homo, species sapiens.",
          },
        ],
      },
      {
        heading: "Ecosystems and Food Chains",
        blocks: [
          {
            type: "list",
            items: [
              "Producers (plants and algae) make their own food by photosynthesis.",
              "Primary consumers eat producers. Secondary consumers eat primary consumers, and tertiary consumers eat secondary consumers.",
              "Herbivores eat only plants, carnivores eat animals, and omnivores eat both.",
              "Decomposers (fungi and bacteria) break down dead material and return nutrients to the soil.",
            ],
          },
          {
            type: "p",
            text: "Only about 10% of the energy at one level of a food chain is passed on to the next; the rest is mostly lost as heat. That is why an ecosystem has far fewer predators than plants.",
          },
          {
            type: "table",
            headers: ["Relationship", "What happens", "Example"],
            rows: [
              ["Mutualism", "Both species benefit", "Bees and flowers"],
              ["Commensalism", "One benefits; the other is unaffected", "Barnacles riding on a whale"],
              ["Parasitism", "One benefits; the other is harmed", "A tick on a dog"],
            ],
          },
          {
            type: "tip",
            text: "For a food chain question, count steps starting at the plant: step 1 is the producer, step 2 is the primary consumer, step 3 is the secondary consumer.",
          },
        ],
      },
    ],
    keyPoints: [
      "Bacteria are prokaryotes (no nucleus); plant, animal, and fungus cells are eukaryotes.",
      "Mitochondria release energy; chloroplasts and cell walls are found in plant cells but not animal cells.",
      "Photosynthesis uses carbon dioxide and releases oxygen; respiration does the reverse.",
      "Mitosis makes identical body cells; meiosis makes sex cells with half the chromosomes.",
      "In DNA, A pairs with T and C pairs with G. A recessive trait shows only with two recessive alleles.",
      "Classification runs kingdom, phylum, class, order, family, genus, species; a scientific name is genus then species.",
    ],
  },

  // ------------------------------------------------------------------ Human Body
  {
    id: "gs-human-body",
    subject: "gs",
    topic: "Human Body",
    title: "The Human Body: Systems, Organs, and Nutrition",
    summary:
      "The major body systems, what each organ does, how blood moves through the heart, and what the main nutrients are for.",
    minutes: 6,
    sections: [
      {
        heading: "Body Systems at a Glance",
        blocks: [
          {
            type: "p",
            text: "Most human body questions ask which organ or system does which job. Learn this table first.",
          },
          {
            type: "table",
            headers: ["System", "Main parts", "Job"],
            rows: [
              ["Circulatory", "Heart, blood, blood vessels", "Carries oxygen, nutrients, and wastes around the body"],
              ["Respiratory", "Lungs, trachea, diaphragm", "Brings in oxygen and removes carbon dioxide"],
              ["Digestive", "Stomach, intestines, liver, pancreas", "Breaks down food and absorbs nutrients"],
              ["Urinary", "Kidneys, bladder", "Kidneys filter wastes from the blood and make urine; the bladder stores it"],
              ["Nervous", "Brain, spinal cord, nerves", "Senses and controls with fast electrical signals"],
              ["Endocrine", "Glands such as the thyroid and pancreas", "Controls the body with hormones"],
              ["Skeletal", "Bones, cartilage, ligaments", "Supports the body and protects organs"],
              ["Muscular", "Muscles, tendons", "Produces movement"],
            ],
          },
        ],
      },
      {
        heading: "The Heart and Blood",
        blocks: [
          {
            type: "p",
            text: "The heart has four chambers. The two upper chambers (atria) receive blood, and the two lower chambers (ventricles) pump it out. The right side handles oxygen-poor blood; the left side handles oxygen-rich blood.",
          },
          {
            type: "list",
            items: [
              "The right atrium receives oxygen-poor blood from the body.",
              "The right ventricle pumps that blood to the lungs.",
              "The left atrium receives oxygen-rich blood from the lungs.",
              "The left ventricle, the strongest chamber, pumps it to the whole body through the aorta, the largest artery.",
            ],
          },
          {
            type: "p",
            text: "Arteries carry blood away from the heart. Veins carry blood back to the heart. Capillaries are the tiny, thin-walled vessels between them where oxygen and nutrients pass into the tissues.",
          },
          {
            type: "table",
            headers: ["Part of blood", "Job"],
            rows: [
              ["Red blood cells", "Carry oxygen using hemoglobin, a protein that contains iron"],
              ["White blood cells", "Fight infection"],
              ["Platelets", "Help blood clot"],
              ["Plasma", "The liquid part; carries cells, nutrients, hormones, and wastes"],
            ],
          },
          {
            type: "p",
            text: "The ABO blood types are A, B, AB, and O. Type O is the universal donor of red blood cells, and type AB is the universal recipient.",
          },
        ],
      },
      {
        heading: "Breathing and Digestion",
        blocks: [
          {
            type: "p",
            text: "Air travels down the trachea (windpipe), through the bronchi, and into millions of tiny air sacs called alveoli. Gas exchange happens in the alveoli: oxygen passes into the blood and carbon dioxide passes out. The diaphragm is the muscle under the lungs that pulls air in.",
          },
          {
            type: "p",
            text: "Food follows this path: mouth, esophagus, stomach, small intestine, large intestine.",
          },
          {
            type: "list",
            items: [
              "Stomach: acid and enzymes begin breaking down protein.",
              "Small intestine: finishes digestion and absorbs most nutrients into the blood.",
              "Large intestine: absorbs water and forms solid waste.",
              "Liver: makes bile, which helps digest fat, and removes toxins from the blood. The gallbladder stores the bile.",
              "Pancreas: makes digestive enzymes and insulin, the hormone that lowers blood sugar.",
            ],
          },
        ],
      },
      {
        heading: "Bones, Muscles, and the Brain",
        blocks: [
          {
            type: "list",
            items: [
              "An adult has 206 bones. Blood cells are made in the marrow inside bones.",
              "Tendons connect muscle to bone.",
              "Ligaments connect bone to bone at a joint.",
              "Cartilage is the smooth, flexible tissue that cushions the ends of bones.",
            ],
          },
          {
            type: "table",
            headers: ["Part of the brain", "Controls"],
            rows: [
              ["Cerebrum (largest part)", "Thinking, memory, speech, the senses, voluntary movement"],
              ["Cerebellum", "Balance and coordination of muscle movements"],
              ["Brain stem (includes the medulla)", "Automatic functions such as heartbeat and breathing"],
            ],
          },
          {
            type: "tip",
            text: "Tendon and ligament are easy to mix up. Remember that a tendon ties muscle to bone, and that ligaments link bones together.",
          },
        ],
      },
      {
        heading: "Nutrition",
        blocks: [
          {
            type: "table",
            headers: ["Nutrient", "Main use"],
            rows: [
              ["Carbohydrates", "The body's main source of quick energy"],
              ["Fats", "Stored, concentrated energy"],
              ["Proteins", "Building and repairing tissues such as muscle"],
              ["Vitamins and minerals", "Needed in small amounts to keep body processes working"],
            ],
          },
          {
            type: "list",
            items: [
              "Vitamin A: needed for vision.",
              "Vitamin C: found in citrus fruit; prevents scurvy.",
              "Vitamin D: made by the skin in sunlight; helps the body absorb calcium.",
              "Vitamin K: needed for blood clotting.",
              "Calcium builds bones and teeth. Iron is needed to make hemoglobin.",
            ],
          },
        ],
      },
    ],
    keyPoints: [
      "Blood flows right atrium, right ventricle, lungs, left atrium, left ventricle, aorta, body.",
      "Arteries carry blood away from the heart; veins carry it back; exchange happens in capillaries.",
      "Red blood cells carry oxygen, white blood cells fight infection, platelets clot. Type O is the universal donor.",
      "Gas exchange happens in the alveoli; most nutrient absorption happens in the small intestine.",
      "Kidneys filter the blood and make urine; the pancreas makes insulin.",
      "Tendons join muscle to bone; ligaments join bone to bone; the cerebellum controls balance.",
    ],
  },

  // ------------------------------------------------------- Earth & Space Science
  {
    id: "gs-earth-space-science",
    subject: "gs",
    topic: "Earth & Space Science",
    title: "Earth and Space Science: Rocks, Weather, and the Solar System",
    summary:
      "Earth's layers and moving plates, the three kinds of rock, the atmosphere and weather, and the Sun, Moon, and planets.",
    minutes: 6,
    sections: [
      {
        heading: "Inside the Earth",
        blocks: [
          {
            type: "table",
            headers: ["Layer", "Description"],
            rows: [
              ["Crust", "Solid rock we live on; the thinnest layer, about 5 to 70 km thick"],
              ["Mantle", "Hot rock that flows very slowly; the thickest layer"],
              ["Outer core", "Liquid iron and nickel"],
              ["Inner core", "Solid iron and nickel; the hottest layer"],
            ],
          },
          {
            type: "p",
            text: "The crust and the top of the mantle are broken into large tectonic plates that move a few centimeters a year. Most earthquakes and volcanoes occur where plates meet.",
          },
          {
            type: "list",
            items: [
              "Plates colliding (convergent boundary): two continental plates crumple upward into mountains, as the Himalayas did where India pushed into Asia. Where an ocean plate sinks under another plate, deep trenches and volcanoes form.",
              "Plates pulling apart (divergent boundary): magma rises and makes new crust, as at the Mid-Atlantic Ridge.",
              "Plates sliding sideways past each other (transform boundary): earthquakes, as along the San Andreas Fault.",
            ],
          },
        ],
      },
      {
        heading: "Three Kinds of Rock",
        blocks: [
          {
            type: "table",
            headers: ["Type", "How it forms", "Examples"],
            rows: [
              ["Igneous", "Molten rock (magma or lava) cools and hardens", "Granite, basalt, obsidian"],
              ["Sedimentary", "Layers of sediment are pressed and cemented together; often holds fossils", "Sandstone, limestone, shale"],
              ["Metamorphic", "Existing rock is changed by heat and pressure", "Marble (from limestone), slate (from shale)"],
            ],
          },
          {
            type: "p",
            text: "Weathering breaks rock into smaller pieces, and erosion carries the pieces away. Over time any type of rock can be changed into another type; this is the rock cycle.",
          },
        ],
      },
      {
        heading: "Atmosphere and Weather",
        blocks: [
          {
            type: "p",
            text: "Air is about 78% nitrogen and 21% oxygen. The last 1% is mostly argon; carbon dioxide is only about 0.04%. From the ground up, the layers of the atmosphere are the troposphere (where nearly all weather happens), the stratosphere (which holds the ozone layer), the mesosphere, and the thermosphere.",
          },
          {
            type: "list",
            items: [
              "Evaporation: liquid water becomes water vapor.",
              "Condensation: water vapor cools into liquid droplets, forming clouds.",
              "Precipitation: water falls as rain, snow, sleet, or hail.",
              "Transpiration: plants release water vapor from their leaves.",
            ],
          },
          {
            type: "table",
            headers: ["Instrument", "Measures"],
            rows: [
              ["Thermometer", "Temperature"],
              ["Barometer", "Air pressure"],
              ["Anemometer", "Wind speed"],
              ["Hygrometer", "Humidity"],
            ],
          },
          {
            type: "list",
            items: [
              "Cirrus clouds: high, thin, and wispy; made of ice crystals.",
              "Stratus clouds: low, flat, gray layers.",
              "Cumulus clouds: puffy and white; fair weather.",
              "Cumulonimbus clouds: tall, towering thunderstorm clouds.",
            ],
          },
        ],
      },
      {
        heading: "Earth, Moon, and Sun",
        blocks: [
          {
            type: "list",
            items: [
              "Earth rotates (spins) on its axis once every 24 hours, causing day and night.",
              "Earth revolves around the Sun once every 365¼ days, which is one year.",
              "Seasons are caused by the 23.5° tilt of Earth's axis, not by distance from the Sun. The hemisphere tilted toward the Sun has summer.",
              "The Moon orbits Earth about once a month. Its gravity is the main cause of ocean tides.",
              "Solar eclipse: the Moon passes between the Sun and Earth. It can happen only at new moon.",
              "Lunar eclipse: Earth passes between the Sun and the Moon, and Earth's shadow falls on the Moon. It can happen only at full moon.",
            ],
          },
        ],
      },
      {
        heading: "The Solar System and Beyond",
        blocks: [
          {
            type: "p",
            text: "The eight planets in order from the Sun are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. A memory aid: My Very Educated Mother Just Served Us Nachos.",
          },
          {
            type: "list",
            items: [
              "The four inner planets are small and rocky. The four outer planets are giants made mostly of gas and ice.",
              "Mercury is the smallest planet and the closest to the Sun. Venus is the hottest. Jupiter is the largest. Saturn has the brightest rings. Mars is the red planet.",
              "The asteroid belt lies between Mars and Jupiter.",
              "The Sun is a star made mostly of hydrogen and helium. It shines by nuclear fusion.",
              "A light-year is the distance light travels in one year, about 9.5 trillion km. It measures distance, not time.",
            ],
          },
          {
            type: "tip",
            text: "Two favorite traps: seasons come from Earth's tilt (not its distance from the Sun), and a light-year measures distance (not time).",
          },
        ],
      },
    ],
    keyPoints: [
      "Earth's layers from the outside in: crust (thinnest), mantle (thickest), outer core (liquid), inner core (solid).",
      "Igneous rock forms from cooled magma, sedimentary from cemented layers, metamorphic from heat and pressure.",
      "Air is 78% nitrogen and 21% oxygen; weather happens in the troposphere.",
      "A barometer measures air pressure; cumulonimbus clouds bring thunderstorms.",
      "Earth's tilt causes the seasons; solar eclipses occur at new moon and lunar eclipses at full moon.",
      "Planet order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
    ],
  },

  // ------------------------------------------------------------------- Chemistry
  {
    id: "gs-chemistry",
    subject: "gs",
    topic: "Chemistry",
    title: "Chemistry: Atoms, Matter, and Reactions",
    summary:
      "What atoms are made of, how the periodic table is organized, how matter changes, and how acids, bases, and equations work.",
    minutes: 6,
    sections: [
      {
        heading: "Inside the Atom",
        blocks: [
          {
            type: "table",
            headers: ["Particle", "Charge", "Location"],
            rows: [
              ["Proton", "Positive (+)", "In the nucleus"],
              ["Neutron", "None (neutral)", "In the nucleus"],
              ["Electron", "Negative (−)", "In shells around the nucleus"],
            ],
          },
          {
            type: "list",
            items: [
              "Atomic number = number of protons. It identifies the element: every carbon atom has 6 protons.",
              "Mass number = protons + neutrons.",
              "A neutral atom has equal numbers of protons and electrons. An atom that gains or loses electrons becomes a charged ion.",
              "Isotopes are atoms of the same element with different numbers of neutrons, such as carbon-12 and carbon-14. The number after the name is the mass number.",
            ],
          },
          {
            type: "formula",
            label: "Finding neutrons",
            formula: "neutrons = mass number − atomic number",
          },
          {
            type: "example",
            problem: "A sodium atom has an atomic number of 11 and a mass number of 23. How many neutrons does it have?",
            steps: [
              "The atomic number tells you there are 11 protons.",
              "The mass number, 23, is protons plus neutrons.",
              "Subtract: 23 − 11 = 12.",
            ],
            answer: "12 neutrons",
          },
        ],
      },
      {
        heading: "The Periodic Table",
        blocks: [
          {
            type: "p",
            text: "Elements are arranged in order of atomic number. Rows are called periods and columns are called groups. Elements in the same group react in similar ways. Metals are on the left and in the center; nonmetals are on the right.",
          },
          {
            type: "table",
            headers: ["Group", "Family", "Behavior"],
            rows: [
              ["1", "Alkali metals", "Soft, very reactive metals (sodium, potassium)"],
              ["3 to 12", "Transition metals", "Typical metals (iron, copper, gold)"],
              ["17", "Halogens", "Very reactive nonmetals (fluorine, chlorine)"],
              ["18", "Noble gases", "Very unreactive gases (helium, neon, argon)"],
            ],
          },
          {
            type: "p",
            text: "Some symbols come from Latin names and must be memorized: Na is sodium, K is potassium, Fe is iron, Cu is copper, Ag is silver, Au is gold, Sn is tin, and Pb is lead.",
          },
        ],
      },
      {
        heading: "Elements, Compounds, and Mixtures",
        blocks: [
          {
            type: "list",
            items: [
              "Element: one kind of atom, such as oxygen or iron.",
              "Compound: two or more elements chemically bonded in a fixed ratio, such as water (H₂O), table salt (NaCl), and carbon dioxide (CO₂).",
              "Mixture: substances physically combined but not bonded, such as air or salt water. A solution is an evenly blended mixture.",
              "Ionic bond: one atom transfers electrons to another, as in NaCl.",
              "Covalent bond: atoms share electrons, as in H₂O.",
            ],
          },
        ],
      },
      {
        heading: "States of Matter and Changes",
        blocks: [
          {
            type: "table",
            headers: ["State", "Shape", "Volume"],
            rows: [
              ["Solid", "Definite", "Definite"],
              ["Liquid", "Takes the shape of its container", "Definite"],
              ["Gas", "Fills its container", "Not definite"],
            ],
          },
          {
            type: "list",
            items: [
              "Melting: solid to liquid. Freezing: liquid to solid.",
              "Evaporation: liquid to gas. Condensation: gas to liquid.",
              "Sublimation: solid straight to gas, as with dry ice.",
              "Deposition: gas straight to solid, as when frost forms.",
            ],
          },
          {
            type: "p",
            text: "A physical change alters the form of a substance but not what it is: melting, dissolving, breaking. A chemical change produces a new substance: burning, rusting, cooking an egg.",
          },
        ],
      },
      {
        heading: "Reactions, Acids, and Bases",
        blocks: [
          {
            type: "p",
            text: "In a chemical equation, the reactants are on the left of the arrow and the products are on the right. Atoms are never created or destroyed, so both sides must have the same number of each kind of atom. To balance an equation, change the large numbers in front of the formulas, never the small subscripts.",
          },
          {
            type: "example",
            title: "Balancing an equation",
            problem: "What number balances this equation?  ? H₂ + O₂ → 2H₂O",
            steps: [
              "Count hydrogen on the right: 2 molecules × 2 atoms = 4 hydrogen atoms.",
              "Each H₂ on the left supplies 2 hydrogen atoms, so 2 molecules are needed.",
              "Check oxygen: 2 atoms on the left and 2 × 1 = 2 on the right.",
            ],
            answer: "2, giving 2H₂ + O₂ → 2H₂O",
          },
          {
            type: "table",
            headers: ["pH", "Type", "Examples"],
            rows: [
              ["Below 7", "Acid (lower means stronger)", "Stomach acid, lemon juice, vinegar"],
              ["7", "Neutral", "Pure water"],
              ["Above 7, up to 14", "Base (higher means stronger)", "Baking soda, ammonia, drain cleaner"],
            ],
          },
          {
            type: "p",
            text: "Acids taste sour and turn blue litmus paper red. Bases feel slippery and turn red litmus paper blue. An acid and a base react to form a salt and water.",
          },
        ],
      },
    ],
    keyPoints: [
      "Protons are positive, electrons are negative, neutrons are neutral; protons and neutrons are in the nucleus.",
      "Atomic number = protons; mass number = protons + neutrons; isotopes differ in neutrons.",
      "Columns of the periodic table are groups: alkali metals (1), halogens (17), noble gases (18).",
      "Compounds are chemically bonded; mixtures are not. Ionic bonds transfer electrons; covalent bonds share them.",
      "Sublimation is solid to gas; rusting and burning are chemical changes.",
      "pH 7 is neutral, below 7 is acid, above 7 is base.",
    ],
  },

  // --------------------------------------------------------------------- Physics
  {
    id: "gs-physics",
    subject: "gs",
    topic: "Physics",
    title: "Physics: Motion, Energy, Heat, and Waves",
    summary:
      "Speed and Newton's laws, mass versus weight, work and energy, the three kinds of heat transfer, and how sound and light behave.",
    minutes: 6,
    sections: [
      {
        heading: "Motion and Newton's Laws",
        blocks: [
          {
            type: "formula",
            label: "Speed",
            formula: "speed = distance ÷ time",
            note: "Velocity is speed in a stated direction. Acceleration is how quickly velocity changes.",
          },
          {
            type: "list",
            items: [
              "First law (inertia): an object at rest stays at rest, and a moving object keeps moving in a straight line at the same speed, unless an unbalanced force acts on it.",
              "Second law: force = mass × acceleration. A bigger force gives more acceleration; a bigger mass gives less.",
              "Third law: every action has an equal and opposite reaction. A rocket pushes gas backward, and the gas pushes the rocket forward.",
            ],
          },
          {
            type: "formula",
            label: "Newton's second law",
            formula: "F = m × a",
            note: "Force in newtons (N), mass in kilograms (kg), acceleration in meters per second squared (m/s²).",
          },
          {
            type: "example",
            problem: "A net force of 12 N pushes a 3 kg box. What is the box's acceleration?",
            steps: ["Rearrange F = m × a to get a = F ÷ m.", "a = 12 ÷ 3 = 4."],
            answer: "4 m/s²",
          },
        ],
      },
      {
        heading: "Mass, Weight, and Units",
        blocks: [
          {
            type: "p",
            text: "Mass is the amount of matter in an object. It is measured in kilograms and is the same everywhere. Weight is the force of gravity on that mass, so it changes with location. On the Moon, where gravity is about one-sixth as strong, you would weigh one-sixth as much, but your mass would not change.",
          },
          {
            type: "table",
            headers: ["Quantity", "SI unit"],
            rows: [
              ["Force (and weight)", "newton (N)"],
              ["Energy and work", "joule (J)"],
              ["Power", "watt (W)"],
              ["Pressure", "pascal (Pa)"],
              ["Frequency", "hertz (Hz)"],
            ],
          },
        ],
      },
      {
        heading: "Work, Energy, and Power",
        blocks: [
          {
            type: "formula",
            label: "Work",
            formula: "work = force × distance",
            note: "If nothing moves, no work is done.",
          },
          {
            type: "formula",
            label: "Power",
            formula: "power = work ÷ time",
            note: "Power is how fast work is done.",
          },
          {
            type: "list",
            items: [
              "Potential energy is stored energy. A rock at the top of a cliff and a stretched spring both have it.",
              "Kinetic energy is the energy of motion: kinetic energy = ½ × mass × speed². Because speed is squared, doubling the speed gives four times the kinetic energy.",
              "Energy is conserved. It cannot be created or destroyed, only changed from one form to another. As a rock falls, its potential energy becomes kinetic energy.",
            ],
          },
        ],
      },
      {
        heading: "Heat",
        blocks: [
          {
            type: "table",
            headers: ["Method", "How heat moves", "Example"],
            rows: [
              ["Conduction", "Direct contact between particles", "A metal spoon heating up in hot soup"],
              ["Convection", "Movement of a heated liquid or gas", "Hot air rising from a heater"],
              ["Radiation", "Electromagnetic waves; needs no matter", "Sunlight crossing space to Earth"],
            ],
          },
          {
            type: "p",
            text: "Heat always flows from hotter objects to colder ones. Water freezes at 0 °C (32 °F) and boils at 100 °C (212 °F).",
          },
        ],
      },
      {
        heading: "Waves, Sound, and Light",
        blocks: [
          {
            type: "list",
            items: [
              "Wavelength is the distance from one crest to the next. Frequency is the number of waves per second. Amplitude is the height of the wave.",
              "Sound is a vibration that needs matter to travel through. It moves fastest through solids and cannot travel through a vacuum.",
              "Higher frequency means higher pitch. Larger amplitude means a louder sound.",
              "Light is an electromagnetic wave. It can cross empty space and travels far faster than sound, which is why you see lightning before you hear thunder.",
            ],
          },
          {
            type: "formula",
            label: "Wave speed",
            formula: "wave speed = frequency × wavelength",
          },
          {
            type: "p",
            text: "The electromagnetic spectrum from lowest frequency to highest is radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. Higher frequency means shorter wavelength and more energy. Visible light runs from red (longest wavelength) to violet (shortest).",
          },
          {
            type: "list",
            items: [
              "Reflection: light bounces off a surface, as in a mirror.",
              "Refraction: light bends as it passes from one material into another, because its speed changes. This is how lenses work and why a straw in water looks bent.",
            ],
          },
          {
            type: "tip",
            text: "On a calculation question, write the formula first and check the units in the choices. The most common wrong choice comes from multiplying when you should divide.",
          },
        ],
      },
    ],
    keyPoints: [
      "speed = distance ÷ time; force = mass × acceleration; work = force × distance; power = work ÷ time.",
      "Newton's laws: inertia, F = m × a, and equal and opposite reactions.",
      "Mass never changes with location; weight depends on gravity.",
      "Potential energy is stored; kinetic energy is motion and grows with the square of speed.",
      "Heat moves by conduction (contact), convection (moving fluid), and radiation (waves through space).",
      "Sound needs matter and its pitch depends on frequency; gamma rays have the highest frequency of all electromagnetic waves.",
    ],
  },
];
