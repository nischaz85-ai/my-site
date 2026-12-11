import type { Question } from "@/lib/types";

export const questions: Question[] = [
  // ---------------------------------------------------------------- Life Science
  {
    id: "gs-001",
    subject: "gs",
    topic: "Life Science",
    difficulty: 1,
    question: "Which cell structure releases most of the energy a cell uses by breaking down sugar with oxygen?",
    choices: ["Ribosome", "Mitochondrion", "Nucleus", "Golgi apparatus"],
    answer: 1,
    explanation:
      "Mitochondria carry out cellular respiration, turning sugar and oxygen into ATP, the cell's usable energy. Ribosomes build proteins and the nucleus stores DNA.",
  },
  {
    id: "gs-002",
    subject: "gs",
    topic: "Life Science",
    difficulty: 1,
    question: "Which gas do green plants take in from the air and use to make sugar during photosynthesis?",
    choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2,
    explanation:
      "Photosynthesis combines carbon dioxide and water, using light energy, to make glucose. Oxygen is the gas plants give off, not the one they take in for this process.",
  },
  {
    id: "gs-003",
    subject: "gs",
    topic: "Life Science",
    difficulty: 1,
    question: "An animal that eats only plants is called",
    choices: ["A herbivore", "A carnivore", "An omnivore", "A decomposer"],
    answer: 0,
    explanation:
      "Herbivores eat only plants. Carnivores eat other animals, omnivores eat both plants and animals, and decomposers break down dead material.",
  },
  {
    id: "gs-004",
    subject: "gs",
    topic: "Life Science",
    difficulty: 1,
    question: "Which structure is found in plant cells but not in animal cells?",
    choices: ["Cell membrane", "Mitochondrion", "Ribosome", "Cell wall"],
    answer: 3,
    explanation:
      "Plant cells have a stiff cell wall outside the cell membrane that gives them support and shape. Animal cells have a membrane, mitochondria, and ribosomes, but no cell wall.",
  },
  {
    id: "gs-005",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question:
      "In a meadow, grass is eaten by grasshoppers, grasshoppers are eaten by frogs, and frogs are eaten by snakes. In this food chain the frog is a",
    choices: ["Producer", "Primary consumer", "Secondary consumer", "Tertiary consumer"],
    answer: 2,
    explanation:
      "The grass is the producer and the grasshopper that eats it is the primary consumer. The frog eats a primary consumer, which makes it a secondary consumer; the snake is the tertiary consumer.",
  },
  {
    id: "gs-006",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question: "In the scientific name Homo sapiens, the word Homo identifies the organism's",
    choices: ["Genus", "Species", "Family", "Kingdom"],
    answer: 0,
    explanation:
      "A scientific name has two parts: the genus comes first and is capitalized, and the species comes second in lowercase. Homo is the genus and sapiens is the species.",
  },
  {
    id: "gs-007",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question:
      "In pea plants, the allele for tall stems (T) is dominant over the allele for short stems (t). If two Tt plants are crossed, what percentage of the offspring is expected to be short?",
    choices: ["0%", "25%", "50%", "75%"],
    answer: 1,
    explanation:
      "The cross gives four equally likely combinations: TT, Tt, Tt, and tt. Only tt has no dominant allele, so 1 out of 4 offspring (25%) is short and 75% are tall.",
  },
  {
    id: "gs-008",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question: "Which process produces sex cells that have half the normal number of chromosomes?",
    choices: ["Mitosis", "Binary fission", "Fertilization", "Meiosis"],
    answer: 3,
    explanation:
      "Meiosis divides a cell twice to make sperm or egg cells with half the usual chromosome number. Mitosis makes identical cells with the full number, and fertilization joins two sex cells to restore the full number.",
  },
  {
    id: "gs-009",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question:
      "Bees get nectar from flowers, and the flowers are pollinated by the bees. A relationship in which both species benefit is called",
    choices: ["Mutualism", "Parasitism", "Commensalism", "Competition"],
    answer: 0,
    explanation:
      "In mutualism both partners gain. In parasitism one benefits while the other is harmed, and in commensalism one benefits while the other is unaffected.",
  },
  {
    id: "gs-010",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    question:
      "The movement of water across a cell membrane, from the side where water is more concentrated to the side where it is less concentrated, is called",
    choices: ["Active transport", "Osmosis", "Transpiration", "Evaporation"],
    answer: 1,
    explanation:
      "Osmosis is the diffusion of water across a membrane and needs no energy from the cell. Active transport uses energy to move substances from low concentration to high, and transpiration is water vapor leaving a plant's leaves.",
  },
  {
    id: "gs-011",
    subject: "gs",
    topic: "Life Science",
    difficulty: 3,
    question: "In a DNA molecule, the base adenine always pairs with",
    choices: ["Guanine", "Cytosine", "Uracil", "Thymine"],
    answer: 3,
    explanation:
      "In DNA, adenine pairs with thymine and cytosine pairs with guanine. Uracil takes the place of thymine only in RNA.",
  },
  {
    id: "gs-012",
    subject: "gs",
    topic: "Life Science",
    difficulty: 3,
    question: "Which of these cells is prokaryotic, meaning it has no membrane-bound nucleus?",
    choices: ["A yeast cell", "A human muscle cell", "A bacterial cell", "A moss leaf cell"],
    answer: 2,
    explanation:
      "Bacteria are prokaryotes: their DNA is not enclosed in a nucleus. Fungi such as yeast, animals, and plants such as moss are all eukaryotes, whose cells have a nucleus.",
  },

  // ------------------------------------------------------------------ Human Body
  {
    id: "gs-013",
    subject: "gs",
    topic: "Human Body",
    difficulty: 1,
    question: "Which component of blood carries most of the oxygen from the lungs to the body's tissues?",
    choices: ["White blood cells", "Red blood cells", "Platelets", "Plasma"],
    answer: 1,
    explanation:
      "Red blood cells are packed with hemoglobin, an iron-containing protein that binds oxygen. White blood cells fight infection, platelets help blood clot, and plasma is the liquid that carries everything along.",
  },
  {
    id: "gs-014",
    subject: "gs",
    topic: "Human Body",
    difficulty: 1,
    question: "Blood vessels that carry blood away from the heart are called",
    choices: ["Arteries", "Veins", "Capillaries", "Lymph vessels"],
    answer: 0,
    explanation:
      "Arteries carry blood away from the heart and veins carry it back. Capillaries are the tiny vessels between them where exchange with the tissues takes place.",
  },
  {
    id: "gs-015",
    subject: "gs",
    topic: "Human Body",
    difficulty: 1,
    question: "Which nutrient is used mainly to build and repair body tissues such as muscle?",
    choices: ["Carbohydrates", "Fats", "Vitamins", "Proteins"],
    answer: 3,
    explanation:
      "Proteins are broken down into amino acids, which the body uses to build and repair muscle, skin, and other tissues. Carbohydrates and fats are used mainly for energy.",
  },
  {
    id: "gs-016",
    subject: "gs",
    topic: "Human Body",
    difficulty: 1,
    question: "Which organ filters waste products out of the blood and produces urine?",
    choices: ["Liver", "Bladder", "Kidney", "Spleen"],
    answer: 2,
    explanation:
      "The kidneys filter wastes and extra water from the blood to form urine. The bladder only stores urine until it leaves the body.",
  },
  {
    id: "gs-017",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "In which organ are most nutrients from digested food absorbed into the bloodstream?",
    choices: ["Stomach", "Large intestine", "Small intestine", "Esophagus"],
    answer: 2,
    explanation:
      "The small intestine finishes digestion and absorbs most nutrients through its folded, finger-like lining. The large intestine mainly absorbs water.",
  },
  {
    id: "gs-018",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "Which organ produces insulin, the hormone that lowers the level of sugar in the blood?",
    choices: ["Pancreas", "Liver", "Gallbladder", "Thyroid"],
    answer: 0,
    explanation:
      "The pancreas releases insulin, which signals body cells to take in sugar from the blood. The liver stores sugar and makes bile, but it does not make insulin.",
  },
  {
    id: "gs-019",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "In the lungs, oxygen passes into the blood and carbon dioxide passes out of it in tiny air sacs called",
    choices: ["Trachea", "Bronchi", "Diaphragm", "Alveoli"],
    answer: 3,
    explanation:
      "Alveoli are thin-walled air sacs wrapped in capillaries, where gas exchange takes place. The trachea and bronchi are only the airways that lead to them.",
  },
  {
    id: "gs-020",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "What kind of tissue attaches a muscle to a bone?",
    choices: ["Ligament", "Tendon", "Cartilage", "Marrow"],
    answer: 1,
    explanation:
      "Tendons connect muscle to bone so that a contracting muscle can pull the bone. Ligaments connect bone to bone at a joint.",
  },
  {
    id: "gs-021",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "Which part of the brain is mainly responsible for balance and for coordinating muscle movements?",
    choices: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
    answer: 1,
    explanation:
      "The cerebellum, at the lower back of the brain, coordinates movement and balance. The cerebrum handles thinking and voluntary decisions, and the medulla controls automatic functions such as breathing and heartbeat.",
  },
  {
    id: "gs-022",
    subject: "gs",
    topic: "Human Body",
    difficulty: 2,
    question: "Which vitamin does the skin make when it is exposed to sunlight?",
    choices: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
    answer: 2,
    explanation:
      "Ultraviolet light from the Sun lets the skin produce vitamin D, which helps the body absorb calcium for strong bones. The other vitamins listed must come from food or, for vitamin K, partly from gut bacteria.",
  },
  {
    id: "gs-023",
    subject: "gs",
    topic: "Human Body",
    difficulty: 3,
    question: "Which chamber of the heart pumps oxygen-rich blood out to the body through the aorta?",
    choices: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"],
    answer: 3,
    explanation:
      "The left ventricle has the thickest wall and pumps oxygen-rich blood into the aorta. The right ventricle pumps oxygen-poor blood to the lungs, and the atria only receive blood.",
  },
  {
    id: "gs-024",
    subject: "gs",
    topic: "Human Body",
    difficulty: 3,
    question: "In the ABO blood group system, which blood type is known as the universal donor of red blood cells?",
    choices: ["Type O", "Type A", "Type B", "Type AB"],
    answer: 0,
    explanation:
      "Type O red blood cells carry neither the A nor the B marker, so they do not trigger an ABO reaction in any recipient. Type AB is the universal recipient, not the universal donor.",
  },

  // ------------------------------------------------------- Earth & Space Science
  {
    id: "gs-025",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 1,
    question: "Which planet orbits closest to the Sun?",
    choices: ["Venus", "Mercury", "Mars", "Earth"],
    answer: 1,
    explanation:
      "The order of the planets from the Sun begins Mercury, Venus, Earth, Mars. Mercury is both the closest planet to the Sun and the smallest.",
  },
  {
    id: "gs-026",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 1,
    question: "Clouds form when water vapor in the air cools and changes into tiny liquid droplets. This change is called",
    choices: ["Evaporation", "Precipitation", "Condensation", "Transpiration"],
    answer: 2,
    explanation:
      "Condensation is a gas changing to a liquid. Evaporation is the reverse (liquid to gas), and precipitation is water falling from clouds as rain or snow.",
  },
  {
    id: "gs-027",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 1,
    question: "Which of Earth's layers is the thinnest?",
    choices: ["Crust", "Mantle", "Outer core", "Inner core"],
    answer: 0,
    explanation:
      "The crust is only about 5 to 70 km thick, like the skin of an apple. The mantle beneath it is roughly 2,900 km thick and is the thickest layer.",
  },
  {
    id: "gs-028",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "Which gas makes up the largest part of Earth's atmosphere?",
    choices: ["Oxygen", "Carbon dioxide", "Argon", "Nitrogen"],
    answer: 3,
    explanation:
      "Air is about 78% nitrogen and 21% oxygen. Argon is a little under 1%, and carbon dioxide is only about 0.04%.",
  },
  {
    id: "gs-029",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "What is the main cause of the seasons on Earth?",
    choices: [
      "Earth's changing distance from the Sun",
      "The tilt of Earth's axis of rotation",
      "The Moon's gravitational pull on Earth",
      "Changes in the Sun's energy output",
    ],
    answer: 1,
    explanation:
      "Earth's axis is tilted about 23.5°, so each hemisphere gets more direct sunlight and longer days for part of the year. Distance is not the cause: Earth is actually closest to the Sun in early January.",
  },
  {
    id: "gs-030",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "Which of these rocks is an igneous rock, formed when molten rock cooled and hardened?",
    choices: ["Granite", "Sandstone", "Marble", "Limestone"],
    answer: 0,
    explanation:
      "Granite forms when magma cools slowly underground, making it igneous. Sandstone and limestone are sedimentary, and marble is a metamorphic rock made from limestone.",
  },
  {
    id: "gs-031",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "Which instrument is used to measure air pressure?",
    choices: ["Thermometer", "Anemometer", "Barometer", "Hygrometer"],
    answer: 2,
    explanation:
      "A barometer measures air (atmospheric) pressure. An anemometer measures wind speed and a hygrometer measures humidity.",
  },
  {
    id: "gs-032",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "In which layer of the atmosphere does nearly all of Earth's weather occur?",
    choices: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
    answer: 0,
    explanation:
      "The troposphere is the lowest layer and holds most of the atmosphere's air and water vapor, so clouds and storms form there. The stratosphere above it contains the ozone layer.",
  },
  {
    id: "gs-033",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    question: "A light-year is a unit used to measure",
    choices: ["Time", "Speed", "Brightness", "Distance"],
    answer: 3,
    explanation:
      "A light-year is the distance light travels in one year, about 9.5 trillion kilometers. Despite the word year, it is not a unit of time.",
  },
  {
    id: "gs-034",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 3,
    question: "A solar eclipse can happen only during which phase of the Moon?",
    choices: ["Full moon", "New moon", "First quarter", "Third quarter"],
    answer: 1,
    explanation:
      "In a solar eclipse the Moon passes directly between the Sun and Earth, which is its position at new moon. A lunar eclipse happens at full moon, when Earth is between the Sun and the Moon.",
  },
  {
    id: "gs-035",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 3,
    question: "Very high mountain ranges such as the Himalayas were formed mainly by",
    choices: [
      "Two plates sliding sideways past each other",
      "Two plates pulling apart from each other",
      "Two continental plates colliding",
      "A plate drifting over a volcanic hot spot",
    ],
    answer: 2,
    explanation:
      "When two continental plates collide, neither sinks easily, so the crust crumples upward into mountains; the Himalayas rose where India pushed into Asia. Plates sliding past each other mainly cause earthquakes, and plates pulling apart form rifts and mid-ocean ridges.",
  },
  {
    id: "gs-036",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 3,
    question: "Which type of cloud is a tall, towering cloud that produces thunderstorms?",
    choices: ["Cirrus", "Stratus", "Altocumulus", "Cumulonimbus"],
    answer: 3,
    explanation:
      "Cumulonimbus clouds build to great heights and bring lightning, thunder, and heavy rain. Cirrus clouds are thin and wispy, and stratus clouds are flat gray layers.",
  },

  // ------------------------------------------------------------------- Chemistry
  {
    id: "gs-037",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 1,
    question: "What is the chemical symbol for sodium?",
    choices: ["S", "K", "Sn", "Na"],
    answer: 3,
    explanation:
      "Sodium's symbol, Na, comes from its Latin name, natrium. S is sulfur, K is potassium, and Sn is tin.",
  },
  {
    id: "gs-038",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 1,
    question: "Which part of an atom carries a negative electric charge?",
    choices: ["Electron", "Proton", "Neutron", "Nucleus"],
    answer: 0,
    explanation:
      "Electrons are negative, protons are positive, and neutrons have no charge. The nucleus holds the protons and neutrons, so it is positive overall.",
  },
  {
    id: "gs-039",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 1,
    question: "Which state of matter has a definite volume but takes the shape of its container?",
    choices: ["Solid", "Liquid", "Gas", "Plasma"],
    answer: 1,
    explanation:
      "A liquid keeps the same volume but flows to match its container's shape. A solid keeps its own shape, and a gas spreads out to fill any container, so it has neither a fixed shape nor a fixed volume.",
  },
  {
    id: "gs-040",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question: "Which of the following is a chemical change?",
    choices: [
      "Ice melting into water",
      "Sugar dissolving in tea",
      "Iron rusting in damp air",
      "Glass shattering on a floor",
    ],
    answer: 2,
    explanation:
      "Rusting is a chemical change because iron reacts with oxygen to form a new substance, iron oxide. Melting, dissolving, and breaking change only the form of a substance, not what it is.",
  },
  {
    id: "gs-041",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question: "The atomic number of an element is equal to the number of",
    choices: [
      "Protons in each atom",
      "Neutrons in each atom",
      "Protons plus neutrons in each atom",
      "Electron shells in each atom",
    ],
    answer: 0,
    explanation:
      "The atomic number is the number of protons, and it is what identifies the element. Protons plus neutrons gives the mass number, not the atomic number.",
  },
  {
    id: "gs-042",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question:
      "Dry ice (solid carbon dioxide) changes directly into a gas without first becoming a liquid. This change is called",
    choices: ["Evaporation", "Condensation", "Deposition", "Sublimation"],
    answer: 3,
    explanation:
      "Sublimation is a solid changing straight to a gas. Evaporation starts from a liquid, and deposition is the opposite of sublimation: a gas changing straight to a solid, as when frost forms.",
  },
  {
    id: "gs-043",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question: "Pure table salt (NaCl) is best classified as which of the following?",
    choices: ["An element", "A compound", "A mixture", "A solution"],
    answer: 1,
    explanation:
      "Table salt is a compound: two elements, sodium and chlorine, chemically bonded in a fixed ratio. A mixture or solution, such as salt water, is only physically combined and can be separated without a chemical reaction.",
  },
  {
    id: "gs-044",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question:
      "Helium, neon, and argon are found in Group 18, the far right column of the periodic table. This family of very unreactive elements is called the",
    choices: ["Alkali metals", "Halogens", "Noble gases", "Transition metals"],
    answer: 2,
    explanation:
      "The noble gases have full outer electron shells, so they rarely react. The halogens are the very reactive nonmetals next door in Group 17, and the alkali metals are in Group 1.",
  },
  {
    id: "gs-045",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    question: "Which of these solutions is the most strongly acidic?",
    choices: [
      "A solution with a pH of 2",
      "A solution with a pH of 6",
      "A solution with a pH of 8",
      "A solution with a pH of 13",
    ],
    answer: 0,
    explanation:
      "On the pH scale, 7 is neutral, values below 7 are acidic, and the lower the number the stronger the acid. A pH of 13 is the opposite extreme: a strong base.",
  },
  {
    id: "gs-046",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 3,
    question: "A chemical bond in which two atoms share one or more pairs of electrons is called",
    choices: ["An ionic bond", "A metallic bond", "A hydrogen bond", "A covalent bond"],
    answer: 3,
    explanation:
      "Atoms joined by a covalent bond share electrons, as the hydrogen and oxygen atoms do in water. In an ionic bond, electrons are transferred from one atom to another instead of being shared.",
  },
  {
    id: "gs-047",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 3,
    question: "An atom of carbon-14 has 6 protons. How many neutrons does it have?",
    choices: ["6", "8", "14", "20"],
    answer: 1,
    explanation:
      "The 14 in carbon-14 is the mass number, which is protons plus neutrons. Subtracting the 6 protons leaves 14 − 6 = 8 neutrons.",
  },
  {
    id: "gs-048",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 3,
    question: "What number must replace the question mark to balance this chemical equation?  ? Fe + 3O₂ → 2Fe₂O₃",
    choices: ["2", "3", "4", "6"],
    answer: 2,
    explanation:
      "The right side has 2 × 2 = 4 iron atoms, so 4 Fe are needed on the left. Oxygen already balances: 3 × 2 = 6 atoms on the left and 2 × 3 = 6 on the right.",
  },

  // --------------------------------------------------------------------- Physics
  {
    id: "gs-049",
    subject: "gs",
    topic: "Physics",
    difficulty: 1,
    question: "A truck travels 150 miles in 3 hours. What is its average speed?",
    choices: ["45 mph", "50 mph", "147 mph", "450 mph"],
    answer: 1,
    explanation:
      "Speed equals distance divided by time: 150 miles ÷ 3 hours = 50 miles per hour. Multiplying instead of dividing gives the wrong answer of 450.",
  },
  {
    id: "gs-050",
    subject: "gs",
    topic: "Physics",
    difficulty: 1,
    question: "Sound waves cannot travel through which of the following?",
    choices: ["Water", "Steel", "Air", "A vacuum"],
    answer: 3,
    explanation:
      "Sound is a vibration passed from particle to particle, so it needs matter to travel through. A vacuum has no particles, which is why there is no sound in empty space.",
  },
  {
    id: "gs-051",
    subject: "gs",
    topic: "Physics",
    difficulty: 1,
    question: "A boulder resting at the top of a cliff has mostly which kind of energy?",
    choices: ["Kinetic energy", "Sound energy", "Potential energy", "Electrical energy"],
    answer: 2,
    explanation:
      "Potential energy is stored energy, and an object held high above the ground stores gravitational potential energy. It has no kinetic energy until it starts to move.",
  },
  {
    id: "gs-052",
    subject: "gs",
    topic: "Physics",
    difficulty: 1,
    question: "In the metric (SI) system, force is measured in which unit?",
    choices: ["Newton", "Joule", "Watt", "Pascal"],
    answer: 0,
    explanation:
      "The newton is the unit of force. The joule measures energy or work, the watt measures power, and the pascal measures pressure.",
  },
  {
    id: "gs-053",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question: "Energy from the Sun crosses the near-vacuum of space and reaches Earth by which process?",
    choices: ["Conduction", "Convection", "Radiation", "Evaporation"],
    answer: 2,
    explanation:
      "Radiation carries energy as electromagnetic waves, which need no matter to travel through. Conduction needs direct contact and convection needs a moving liquid or gas, so neither works across empty space.",
  },
  {
    id: "gs-054",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question:
      "A rocket rises because it pushes hot exhaust gas downward and the gas pushes the rocket upward. Which law best describes this?",
    choices: [
      "Newton's first law of motion",
      "Newton's second law of motion",
      "Newton's third law of motion",
      "The law of universal gravitation",
    ],
    answer: 2,
    explanation:
      "Newton's third law says every action force has an equal and opposite reaction force. The rocket pushes the gas one way and the gas pushes the rocket the other way.",
  },
  {
    id: "gs-055",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question: "A net force of 20 newtons acts on a 4-kilogram cart. What is the cart's acceleration?",
    choices: ["0.2 m/s²", "5 m/s²", "24 m/s²", "80 m/s²"],
    answer: 1,
    explanation:
      "Newton's second law is force = mass × acceleration, so acceleration = force ÷ mass = 20 ÷ 4 = 5 m/s². Multiplying the two numbers gives the wrong answer of 80.",
  },
  {
    id: "gs-056",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question:
      "A straw standing in a glass of water looks bent at the surface because light changes speed and direction as it passes between water and air. This bending of light is called",
    choices: ["Reflection", "Diffraction", "Absorption", "Refraction"],
    answer: 3,
    explanation:
      "Refraction is the bending of light as it crosses from one material into another and changes speed. Reflection is light bouncing off a surface, as in a mirror.",
  },
  {
    id: "gs-057",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question: "The pitch of a sound, meaning how high or low it sounds, depends mainly on the sound wave's",
    choices: ["Frequency", "Amplitude", "Speed", "Direction"],
    answer: 0,
    explanation:
      "Pitch is set by frequency: more vibrations per second means a higher pitch. Amplitude controls loudness, not pitch.",
  },
  {
    id: "gs-058",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    question:
      "An astronaut travels from Earth to the Moon, where gravity is weaker. What happens to the astronaut's mass and weight?",
    choices: [
      "Mass stays the same and weight decreases",
      "Mass decreases and weight stays the same",
      "Mass and weight both decrease",
      "Mass and weight both stay the same",
    ],
    answer: 0,
    explanation:
      "Mass is the amount of matter in an object and does not change with location. Weight is the force of gravity on that mass, so it drops to about one-sixth on the Moon.",
  },
  {
    id: "gs-059",
    subject: "gs",
    topic: "Physics",
    difficulty: 3,
    question: "If a car's speed doubles while its mass stays the same, what happens to its kinetic energy?",
    choices: ["It stays the same", "It doubles", "It triples", "It quadruples"],
    answer: 3,
    explanation:
      "Kinetic energy = ½ × mass × speed². Because speed is squared, doubling the speed multiplies the kinetic energy by 2² = 4.",
  },
  {
    id: "gs-060",
    subject: "gs",
    topic: "Physics",
    difficulty: 3,
    question: "Which of these types of electromagnetic radiation has the highest frequency?",
    choices: ["X-rays", "Gamma rays", "Microwaves", "Ultraviolet light"],
    answer: 1,
    explanation:
      "From lowest to highest frequency the spectrum runs radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. Gamma rays have the highest frequency, the shortest wavelength, and the most energy.",
  },
];
