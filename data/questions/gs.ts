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
  // ───────────────────────── Diagram questions ─────────────────────────
  {
    id: "gs-061",
    subject: "gs",
    topic: "Physics",
    difficulty: 1,
    figure: {
      alt: "A transverse wave drawn along a dashed center line. A bracket labeled d spans the horizontal distance from the top of one crest to the top of the next crest.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"20\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"var(--line)\" stroke-dasharray=\"5 5\"/><path d=\"M30 110 C40 89 50 70 60 70 S80 89 90 110 S110 150 120 150 S140 131 150 110 S170 70 180 70 S200 89 210 110 S230 150 240 150 S260 131 270 110 S290 70 300 70 S320 89 330 110\"/><g stroke=\"var(--line)\" stroke-width=\"1.25\" stroke-dasharray=\"3 4\"><line x1=\"60\" y1=\"50\" x2=\"60\" y2=\"64\"/><line x1=\"180\" y1=\"50\" x2=\"180\" y2=\"64\"/></g><g stroke=\"var(--accent)\"><line x1=\"60\" y1=\"40\" x2=\"180\" y2=\"40\"/><line x1=\"60\" y1=\"33\" x2=\"60\" y2=\"47\"/><line x1=\"180\" y1=\"33\" x2=\"180\" y2=\"47\"/></g><text x=\"120\" y=\"28\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">d</text></svg>",
    },
    question: "In the figure, the distance d is measured from the top of one crest of the wave to the top of the next crest. What property of the wave is d?",
    choices: ["Amplitude", "Frequency", "Wavelength", "Period"],
    answer: 2,
    explanation:
      "Wavelength is the distance between two matching points on neighboring waves, such as crest to crest. Amplitude is the height of a crest above the center line, and frequency and period describe timing, not distance.",
  },
  {
    id: "gs-062",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    figure: {
      alt: "A light ray strikes a flat mirror and reflects. The incoming ray makes a 25° angle with the mirror surface. A dashed normal line stands at 90° to the mirror at the point where the ray hits, and the angle between the normal and the reflected ray is marked with a question mark.",
      svg: "<svg viewBox=\"0 0 360 210\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"40\" y1=\"160\" x2=\"320\" y2=\"160\" stroke-width=\"3\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><line x1=\"60\" y1=\"162\" x2=\"52\" y2=\"172\"/><line x1=\"90\" y1=\"162\" x2=\"82\" y2=\"172\"/><line x1=\"120\" y1=\"162\" x2=\"112\" y2=\"172\"/><line x1=\"150\" y1=\"162\" x2=\"142\" y2=\"172\"/><line x1=\"180\" y1=\"162\" x2=\"172\" y2=\"172\"/><line x1=\"210\" y1=\"162\" x2=\"202\" y2=\"172\"/><line x1=\"240\" y1=\"162\" x2=\"232\" y2=\"172\"/><line x1=\"270\" y1=\"162\" x2=\"262\" y2=\"172\"/><line x1=\"300\" y1=\"162\" x2=\"292\" y2=\"172\"/></g><line x1=\"180\" y1=\"40\" x2=\"180\" y2=\"158\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\"/><text x=\"180\" y=\"30\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">normal</text><line x1=\"44\" y1=\"96.6\" x2=\"180\" y2=\"160\"/><path d=\"M87.5 123.5 L100 122.7 L92.6 112.6\"/><line x1=\"180\" y1=\"160\" x2=\"316\" y2=\"96.6\"/><path d=\"M262.6 128.1 L270 118 L257.5 117.2\"/><path d=\"M130 160 A50 50 0 0 1 134.7 138.9\" stroke-width=\"1.5\"/><text x=\"108\" y=\"154\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">25°</text><path d=\"M180 116 A44 44 0 0 1 219.9 141.4\" stroke=\"var(--accent)\"/><text x=\"213\" y=\"111\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">?</text><text x=\"62\" y=\"80\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">incoming ray</text><text x=\"298\" y=\"80\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">reflected ray</text><text x=\"180\" y=\"194\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">mirror</text></svg>",
    },
    question: "In the figure, a light ray strikes a flat mirror at an angle of 25° to the mirror's surface. What is the angle of reflection, the angle marked with a question mark?",
    choices: ["65°", "25°", "50°", "130°"],
    answer: 0,
    explanation:
      "Angles of incidence and reflection are measured from the normal, the line at 90° to the mirror. The incoming ray is 90° − 25° = 65° from the normal, and the law of reflection says the angle of reflection equals the angle of incidence, so it is also 65°.",
  },
  {
    id: "gs-063",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    figure: {
      alt: "A distance-time graph with time in seconds from 0 to 8 and distance in meters from 0 to 16. Segment A is a straight line from (0 s, 0 m) to (2 s, 8 m). Segment B is flat from (2 s, 8 m) to (5 s, 8 m). Segment C is a straight line from (5 s, 8 m) to (7 s, 14 m).",
      svg: "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--line)\" stroke-width=\"1\"><line x1=\"92\" y1=\"30\" x2=\"92\" y2=\"190\"/><line x1=\"124\" y1=\"30\" x2=\"124\" y2=\"190\"/><line x1=\"156\" y1=\"30\" x2=\"156\" y2=\"190\"/><line x1=\"188\" y1=\"30\" x2=\"188\" y2=\"190\"/><line x1=\"220\" y1=\"30\" x2=\"220\" y2=\"190\"/><line x1=\"252\" y1=\"30\" x2=\"252\" y2=\"190\"/><line x1=\"284\" y1=\"30\" x2=\"284\" y2=\"190\"/><line x1=\"316\" y1=\"30\" x2=\"316\" y2=\"190\"/><line x1=\"60\" y1=\"170\" x2=\"316\" y2=\"170\"/><line x1=\"60\" y1=\"150\" x2=\"316\" y2=\"150\"/><line x1=\"60\" y1=\"130\" x2=\"316\" y2=\"130\"/><line x1=\"60\" y1=\"110\" x2=\"316\" y2=\"110\"/><line x1=\"60\" y1=\"90\" x2=\"316\" y2=\"90\"/><line x1=\"60\" y1=\"70\" x2=\"316\" y2=\"70\"/><line x1=\"60\" y1=\"50\" x2=\"316\" y2=\"50\"/><line x1=\"60\" y1=\"30\" x2=\"316\" y2=\"30\"/></g><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"60\" y1=\"30\" x2=\"60\" y2=\"190\"/><line x1=\"60\" y1=\"190\" x2=\"316\" y2=\"190\"/></g><g fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\"><text x=\"60\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">0</text><text x=\"92\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">1</text><text x=\"124\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">2</text><text x=\"156\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">3</text><text x=\"188\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">4</text><text x=\"220\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">5</text><text x=\"252\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">6</text><text x=\"284\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">7</text><text x=\"316\" y=\"205\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">8</text></g><g fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\"><text x=\"53\" y=\"194\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">0</text><text x=\"53\" y=\"174\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">2</text><text x=\"53\" y=\"154\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">4</text><text x=\"53\" y=\"134\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">6</text><text x=\"53\" y=\"114\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">8</text><text x=\"53\" y=\"94\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">10</text><text x=\"53\" y=\"74\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">12</text><text x=\"53\" y=\"54\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">14</text><text x=\"53\" y=\"34\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\" text-anchor=\"end\">16</text></g><text x=\"188\" y=\"228\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Time (s)</text><text x=\"18\" y=\"110\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-90 18 110)\">Distance (m)</text><path d=\"M60 190 L124 110 L220 110\" stroke-width=\"2.5\"/><path d=\"M220 110 L284 50\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"60\" cy=\"190\" r=\"3.5\"/><circle cx=\"124\" cy=\"110\" r=\"3.5\"/><circle cx=\"220\" cy=\"110\" r=\"3.5\"/><circle cx=\"284\" cy=\"50\" r=\"3.5\"/></g><g stroke=\"var(--muted)\" stroke-width=\"1\" fill=\"var(--surface)\"><circle cx=\"76\" cy=\"137\" r=\"10\"/><circle cx=\"172\" cy=\"92\" r=\"10\"/><circle cx=\"236\" cy=\"66\" r=\"10\"/></g><g stroke=\"none\" font-size=\"12\" text-anchor=\"middle\"><text x=\"76\" y=\"141\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\" text-anchor=\"middle\">A</text><text x=\"172\" y=\"96\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\" text-anchor=\"middle\">B</text><text x=\"236\" y=\"70\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"12\" text-anchor=\"middle\">C</text></g></svg>",
    },
    question: "The graph shows the distance a cart has traveled over time. What is the cart's speed during segment C?",
    choices: ["2 m/s", "4 m/s", "7 m/s", "3 m/s"],
    answer: 3,
    explanation:
      "Speed is the change in distance divided by the change in time, which is the slope of a distance-time graph. During segment C the cart goes from 8 m to 14 m (6 m) between 5 s and 7 s (2 s), so its speed is 6 ÷ 2 = 3 m/s.",
  },
  {
    id: "gs-064",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    figure: {
      alt: "A light ray travels down through air and strikes a water surface at an angle. A dashed normal line is drawn at 90° to the surface. Four possible paths in the water are shown: path A crosses to the same side of the normal as the incoming ray, path B bends closer to the normal, path C continues in a straight line, and path D bends farther from the normal.",
      svg: "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"20\" y=\"90\" width=\"320\" height=\"132\" fill=\"var(--sunken)\" stroke=\"none\"/><line x1=\"20\" y1=\"90\" x2=\"340\" y2=\"90\"/><line x1=\"170\" y1=\"30\" x2=\"170\" y2=\"216\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-dasharray=\"5 5\"/><text x=\"170\" y=\"21\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">normal</text><text x=\"34\" y=\"76\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">air</text><text x=\"34\" y=\"112\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">water</text><line x1=\"88.1\" y1=\"32.6\" x2=\"170\" y2=\"90\"/><path d=\"M123.7 51.5 L129 61.3 L117.9 59.7\"/><text x=\"80\" y=\"40\" text-anchor=\"end\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">light ray</text><g stroke-dasharray=\"6 5\" stroke-width=\"1.75\"><line x1=\"170\" y1=\"90\" x2=\"119.3\" y2=\"198.7\"/><line x1=\"170\" y1=\"90\" x2=\"243.9\" y2=\"184.6\"/><line x1=\"170\" y1=\"90\" x2=\"268.3\" y2=\"158.9\"/><line x1=\"170\" y1=\"90\" x2=\"284.1\" y2=\"127.1\"/></g><g stroke-width=\"1.75\"><path d=\"M128 191.7 L119.3 198.7 L119 187.5\"/><path d=\"M241.6 173.6 L243.9 184.6 L233.8 179.8\"/><path d=\"M263 149.1 L268.3 158.9 L257.2 157.3\"/><path d=\"M276.1 119.2 L284.1 127.1 L273.1 128.8\"/></g><g fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\" font-size=\"13\"><text x=\"112\" y=\"216\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">A</text><text x=\"254\" y=\"202\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">B</text><text x=\"282\" y=\"173\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">C</text><text x=\"299\" y=\"136\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">D</text></g></svg>",
    },
    question: "In the figure, a ray of light traveling through air strikes the surface of a pool of water at an angle. Which dashed path does the ray follow in the water?",
    choices: ["Path A", "Path B", "Path C", "Path D"],
    answer: 1,
    explanation:
      "Light slows down when it passes from air into water, so it refracts toward the normal. Path B is the one that bends closer to the normal; path C would mean no bending at all, and path D bends the wrong way.",
  },
  {
    id: "gs-065",
    subject: "gs",
    topic: "Physics",
    difficulty: 2,
    figure: {
      alt: "A beam of white light enters the left side of a triangular glass prism and leaves the right side spread into a fan of rays. Ray X at the top of the fan is turned the least from the beam's original direction, and ray Y at the bottom is turned the most.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M170 30 L240 170 L100 170 Z\" fill=\"var(--sunken)\"/><text x=\"170\" y=\"160\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">glass prism</text><line x1=\"20\" y1=\"140\" x2=\"128\" y2=\"114\"/><path d=\"M71.5 132.8 L80 125.6 L69.1 123\"/><text x=\"58\" y=\"160\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">white light</text><g stroke=\"var(--muted)\" stroke-width=\"1.25\"><path d=\"M128 114 L211.5 113 L335 147\"/><path d=\"M128 114 L214.6 119.2 L335 168\"/></g><path d=\"M128 114 L217.6 125.2 L335 190\"/><path d=\"M128 114 L208.5 107 L335 125\" stroke=\"var(--accent)\"/><text x=\"347\" y=\"130\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">X</text><text x=\"347\" y=\"195\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">Y</text></svg>",
    },
    question: "In the figure, a glass prism spreads a beam of white light into the colors of the visible spectrum. Which color of light is ray X?",
    choices: ["Red", "Violet", "Green", "Yellow"],
    answer: 0,
    explanation:
      "A prism bends each color by a different amount: red light, with the longest wavelength, is bent the least and violet is bent the most. Ray X is turned the least from the original direction of the beam, so it is red, and ray Y is violet.",
  },
  {
    id: "gs-066",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 3,
    figure: {
      alt: "A shell model of a particle. The nucleus is labeled 11 p and 12 n, where p means proton and n means neutron. Two electrons are on the inner shell and eight electrons are on the outer shell.",
      svg: "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><circle cx=\"130\" cy=\"115\" r=\"55\"/><circle cx=\"130\" cy=\"115\" r=\"88\"/></g><circle cx=\"130\" cy=\"115\" r=\"30\" fill=\"var(--sunken)\"/><text x=\"130\" y=\"111\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">11 p</text><text x=\"130\" y=\"128\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\">12 n</text><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"130\" cy=\"60\" r=\"5\"/><circle cx=\"130\" cy=\"170\" r=\"5\"/><circle cx=\"211.3\" cy=\"81.3\" r=\"5\"/><circle cx=\"163.7\" cy=\"33.7\" r=\"5\"/><circle cx=\"96.3\" cy=\"33.7\" r=\"5\"/><circle cx=\"48.7\" cy=\"81.3\" r=\"5\"/><circle cx=\"48.7\" cy=\"148.7\" r=\"5\"/><circle cx=\"96.3\" cy=\"196.3\" r=\"5\"/><circle cx=\"163.7\" cy=\"196.3\" r=\"5\"/><circle cx=\"211.3\" cy=\"148.7\" r=\"5\"/></g><g fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\"><text x=\"252\" y=\"92\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">p = proton</text><text x=\"252\" y=\"114\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">n = neutron</text><text x=\"268\" y=\"136\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">= electron</text></g><circle cx=\"257\" cy=\"132\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/></svg>",
    },
    question: "The figure shows a model of a single particle with its protons, neutrons, and electrons. What is the overall electric charge of this particle?",
    choices: ["−1", "0", "+2", "+1"],
    answer: 3,
    explanation:
      "Each proton has a charge of +1, each electron has a charge of −1, and neutrons have no charge. The particle has 11 protons but only 2 + 8 = 10 electrons, so its overall charge is 11 − 10 = +1 (it is a sodium ion).",
  },
  {
    id: "gs-067",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    figure: {
      alt: "A single periodic table tile. From top to bottom it reads: 15, P, Phosphorus, 30.97.",
      svg: "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"125\" y=\"25\" width=\"110\" height=\"140\" rx=\"6\" fill=\"var(--sunken)\"/><text x=\"180\" y=\"54\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">15</text><text x=\"180\" y=\"88\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\" font-weight=\"700\">P</text><text x=\"180\" y=\"118\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"12\">Phosphorus</text><text x=\"180\" y=\"148\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\">30.97</text></svg>",
    },
    question: "The figure shows the periodic table entry for phosphorus. How many neutrons are in a phosphorus atom that has a mass number of 31?",
    choices: ["15", "16", "31", "46"],
    answer: 1,
    explanation:
      "The whole number on the tile, 15, is the atomic number, which is the number of protons. Mass number is protons plus neutrons, so the atom has 31 − 15 = 16 neutrons.",
  },
  {
    id: "gs-068",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 1,
    figure: {
      alt: "A pH scale drawn as a strip of boxes numbered 0 through 14. An arrow labeled solution points to the box numbered 8.",
      svg: "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"30\" y=\"80\" width=\"300\" height=\"28\" fill=\"var(--sunken)\"/><g stroke-width=\"1.25\"><line x1=\"50\" y1=\"80\" x2=\"50\" y2=\"108\"/><line x1=\"70\" y1=\"80\" x2=\"70\" y2=\"108\"/><line x1=\"90\" y1=\"80\" x2=\"90\" y2=\"108\"/><line x1=\"110\" y1=\"80\" x2=\"110\" y2=\"108\"/><line x1=\"130\" y1=\"80\" x2=\"130\" y2=\"108\"/><line x1=\"150\" y1=\"80\" x2=\"150\" y2=\"108\"/><line x1=\"170\" y1=\"80\" x2=\"170\" y2=\"108\"/><line x1=\"190\" y1=\"80\" x2=\"190\" y2=\"108\"/><line x1=\"210\" y1=\"80\" x2=\"210\" y2=\"108\"/><line x1=\"230\" y1=\"80\" x2=\"230\" y2=\"108\"/><line x1=\"250\" y1=\"80\" x2=\"250\" y2=\"108\"/><line x1=\"270\" y1=\"80\" x2=\"270\" y2=\"108\"/><line x1=\"290\" y1=\"80\" x2=\"290\" y2=\"108\"/><line x1=\"310\" y1=\"80\" x2=\"310\" y2=\"108\"/></g><g fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\"><text x=\"40\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">0</text><text x=\"60\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">1</text><text x=\"80\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">2</text><text x=\"100\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">3</text><text x=\"120\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">4</text><text x=\"140\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">5</text><text x=\"160\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">6</text><text x=\"180\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">7</text><text x=\"200\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">8</text><text x=\"220\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">9</text><text x=\"240\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">10</text><text x=\"260\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">11</text><text x=\"280\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">12</text><text x=\"300\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">13</text><text x=\"320\" y=\"98\" fill=\"currentColor\" stroke=\"none\" font-size=\"11\" text-anchor=\"middle\">14</text></g><rect x=\"190\" y=\"80\" width=\"20\" height=\"28\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"70\" stroke=\"var(--accent)\"/><path d=\"M194 61 L200 71 L206 61\" stroke=\"var(--accent)\"/><text x=\"200\" y=\"30\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\">solution</text><text x=\"180\" y=\"136\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">pH scale</text></svg>",
    },
    question: "The arrow in the figure marks the pH of a solution on the pH scale. How is this solution best described?",
    choices: ["Strongly acidic", "Slightly acidic", "Slightly basic", "Strongly basic"],
    answer: 2,
    explanation:
      "A pH of 7 is neutral, values below 7 are acidic, and values above 7 are basic. The arrow points to 8, which is just above neutral, so the solution is slightly basic.",
  },
  {
    id: "gs-069",
    subject: "gs",
    topic: "Chemistry",
    difficulty: 2,
    figure: {
      alt: "A graph of temperature in °C against heat added for a sample that starts as ice. Segment A slopes up from below 0 °C to 0 °C, segment B is flat at 0 °C, segment C slopes up from 0 °C to 100 °C, segment D is flat at 100 °C, and segment E slopes up above 100 °C.",
      svg: "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g stroke=\"var(--line)\" stroke-width=\"1.25\" stroke-dasharray=\"4 5\"><line x1=\"60\" y1=\"160\" x2=\"330\" y2=\"160\"/><line x1=\"60\" y1=\"72\" x2=\"330\" y2=\"72\"/></g><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"60\" y1=\"204\" x2=\"60\" y2=\"26\"/><path d=\"M55 35 L60 25 L65 35\"/><line x1=\"60\" y1=\"204\" x2=\"338\" y2=\"204\"/><path d=\"M329 199 L339 204 L329 209\"/><line x1=\"55\" y1=\"160\" x2=\"60\" y2=\"160\"/><line x1=\"55\" y1=\"72\" x2=\"60\" y2=\"72\"/></g><text x=\"50\" y=\"164\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">0</text><text x=\"50\" y=\"76\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">100</text><text x=\"16\" y=\"115\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\" transform=\"rotate(-90 16 115)\">Temperature (°C)</text><text x=\"199\" y=\"227\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Heat added</text><path d=\"M72 188 L105 160 L150 160 L205 72\" stroke-width=\"2.5\"/><path d=\"M290 72 L325 44\" stroke-width=\"2.5\"/><path d=\"M205 72 L290 72\" stroke=\"var(--accent)\" stroke-width=\"3\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"72\" cy=\"188\" r=\"3.5\"/><circle cx=\"105\" cy=\"160\" r=\"3.5\"/><circle cx=\"150\" cy=\"160\" r=\"3.5\"/><circle cx=\"205\" cy=\"72\" r=\"3.5\"/><circle cx=\"290\" cy=\"72\" r=\"3.5\"/><circle cx=\"325\" cy=\"44\" r=\"3.5\"/></g><g stroke=\"none\" font-size=\"13\" text-anchor=\"middle\"><text x=\"100\" y=\"190\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">A</text><text x=\"128\" y=\"149\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">B</text><text x=\"194\" y=\"124\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">C</text><text x=\"247\" y=\"60\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">D</text><text x=\"322\" y=\"68\" fill=\"currentColor\" stroke=\"none\" font-size=\"13\" text-anchor=\"middle\">E</text></g></svg>",
    },
    question: "The graph shows the temperature of a sample of water as heat is added at a steady rate, starting with ice. What is happening to the sample during segment D?",
    choices: ["It is boiling, changing from a liquid to a gas", "It is melting, changing from a solid to a liquid", "It is liquid water that is getting warmer", "It is steam that is getting hotter"],
    answer: 0,
    explanation:
      "During a change of state the added heat goes into separating the particles instead of raising the temperature, so the graph is flat. Segment D is the flat part at 100 °C, the boiling point of water, so the liquid is turning into steam; the flat part at 0 °C is melting.",
  },
  {
    id: "gs-070",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 1,
    figure: {
      alt: "A cross-section of Earth drawn as four nested circles: a thin outermost layer, a thick layer beneath it, a shaded ring marked X beneath that, and a small central sphere.",
      svg: "<svg viewBox=\"0 0 360 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"150\" cy=\"110\" r=\"95\" fill=\"var(--surface)\"/><circle cx=\"150\" cy=\"110\" r=\"87\" stroke-width=\"1.5\"/><circle cx=\"150\" cy=\"110\" r=\"52\" fill=\"var(--sunken)\"/><circle cx=\"150\" cy=\"110\" r=\"24\" fill=\"var(--surface)\"/><circle cx=\"182.9\" cy=\"91\" r=\"3\" fill=\"var(--accent)\" stroke=\"none\"/><line x1=\"182.9\" y1=\"91\" x2=\"284\" y2=\"50\" stroke=\"var(--accent)\" stroke-width=\"1.5\"/><text x=\"296\" y=\"51\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">X</text></svg>",
    },
    question: "The figure shows a cross-section of Earth with its four main layers. Which layer is the shaded one marked X?",
    choices: ["Crust", "Mantle", "Outer core", "Inner core"],
    answer: 2,
    explanation:
      "From the surface inward, Earth's layers are the crust, mantle, outer core, and inner core. Layer X is the third layer down and surrounds the central inner core, so it is the outer core, which is made of liquid iron and nickel.",
  },
  {
    id: "gs-071",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    figure: {
      alt: "A diagram, not to scale, with the Sun on the left, Earth in the middle, and the Moon on the right, all in a straight line. Sunlight travels from the Sun to Earth, and a shaded band extends from Earth, on the side away from the Sun, and covers the Moon.",
      svg: "<svg viewBox=\"0 0 400 170\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M230 62 L388 73 L388 87 L230 98 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><g stroke=\"var(--muted)\" stroke-width=\"1.25\" stroke-dasharray=\"4 5\"><line x1=\"58\" y1=\"42\" x2=\"230\" y2=\"62\"/><line x1=\"58\" y1=\"118\" x2=\"230\" y2=\"98\"/></g><circle cx=\"55\" cy=\"80\" r=\"38\" fill=\"var(--surface)\"/><circle cx=\"230\" cy=\"80\" r=\"18\" fill=\"var(--surface)\"/><circle cx=\"335\" cy=\"80\" r=\"7\" fill=\"var(--sunken)\"/><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"108\" y1=\"80\" x2=\"196\" y2=\"80\"/><path d=\"M187 74 L197 80 L187 86\"/></g><text x=\"152\" y=\"72\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">sunlight</text><text x=\"55\" y=\"142\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Sun</text><text x=\"230\" y=\"124\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Earth</text><text x=\"335\" y=\"114\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Moon</text><text x=\"392\" y=\"20\" text-anchor=\"end\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"11\">not to scale</text></svg>",
    },
    question: "The figure shows the positions of the Sun, Earth, and Moon at one moment. Which event is taking place?",
    choices: ["A solar eclipse", "A lunar eclipse", "A new moon", "A first quarter moon"],
    answer: 1,
    explanation:
      "Earth is directly between the Sun and the Moon, so Earth's shadow falls on the Moon and darkens it. That is a lunar eclipse; a solar eclipse and a new moon both need the Moon to be between the Sun and Earth.",
  },
  {
    id: "gs-072",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 2,
    figure: {
      alt: "The Sun on the left sends sunlight toward Earth on the right. Earth's axis is tilted so that the north end, marked N, leans away from the Sun and the south end, marked S, leans toward the Sun. The equator is drawn across Earth and the half of Earth facing away from the Sun is shaded.",
      svg: "<svg viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"58\" cy=\"100\" r=\"36\" fill=\"var(--surface)\"/><text x=\"58\" y=\"160\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Sun</text><g stroke=\"var(--muted)\" stroke-width=\"1.5\"><line x1=\"108\" y1=\"72\" x2=\"236\" y2=\"72\"/><path d=\"M227 66 L237 72 L227 78\"/><line x1=\"108\" y1=\"100\" x2=\"236\" y2=\"100\"/><path d=\"M227 94 L237 100 L227 106\"/><line x1=\"108\" y1=\"128\" x2=\"236\" y2=\"128\"/><path d=\"M227 122 L237 128 L227 134\"/></g><text x=\"170\" y=\"56\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">sunlight</text><path d=\"M290 58 A42 42 0 0 1 290 142 Z\" fill=\"var(--sunken)\" stroke=\"none\"/><circle cx=\"290\" cy=\"100\" r=\"42\"/><line x1=\"251.5\" y1=\"83.3\" x2=\"328.5\" y2=\"116.7\" stroke=\"var(--muted)\" stroke-width=\"1.5\"/><line x1=\"316.3\" y1=\"39.5\" x2=\"263.7\" y2=\"160.5\" stroke=\"var(--accent)\"/><text x=\"325\" y=\"34\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">N</text><text x=\"255\" y=\"178\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">S</text><text x=\"338\" y=\"128\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">equator</text><text x=\"290\" y=\"194\" text-anchor=\"middle\" fill=\"currentColor\" stroke=\"none\">Earth</text></svg>",
    },
    question: "The figure (not to scale) shows Earth at one point in its yearly orbit around the Sun. N marks the north end of Earth's axis. What season is it in the Northern Hemisphere?",
    choices: ["Spring", "Summer", "Fall", "Winter"],
    answer: 3,
    explanation:
      "The north end of Earth's axis is tilted away from the Sun, so the Northern Hemisphere receives less direct sunlight and has shorter days. That makes it winter in the north and summer in the Southern Hemisphere.",
  },
  {
    id: "gs-073",
    subject: "gs",
    topic: "Earth & Space Science",
    difficulty: 3,
    figure: {
      alt: "A cliff face with four flat rock layers stacked from top to bottom: A at the ground surface, then B, C, and D at the bottom. A slanted band of rock marked X cuts across all four layers from the bottom of the cliff up to the ground surface.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"40\" y=\"45\" width=\"280\" height=\"150\" fill=\"var(--sunken)\" stroke=\"none\"/><g stroke-width=\"1.5\"><line x1=\"40\" y1=\"82\" x2=\"320\" y2=\"82\"/><line x1=\"40\" y1=\"120\" x2=\"320\" y2=\"120\"/><line x1=\"40\" y1=\"158\" x2=\"320\" y2=\"158\"/></g><path d=\"M195 195 L222 195 L262 45 L235 45 Z\" fill=\"var(--surface)\" stroke=\"var(--accent)\"/><rect x=\"40\" y=\"45\" width=\"280\" height=\"150\"/><g fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\"><text x=\"80\" y=\"69\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">A</text><text x=\"80\" y=\"106\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">B</text><text x=\"80\" y=\"144\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">C</text><text x=\"80\" y=\"182\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">D</text></g><text x=\"228.5\" y=\"125\" text-anchor=\"middle\" fill=\"var(--accent)\" stroke=\"none\" font-size=\"14\">X</text><text x=\"110\" y=\"33\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">ground surface</text></svg>",
    },
    question: "The figure shows a cliff face with four sedimentary rock layers, A through D, that have not been overturned. X is a band of igneous rock that formed when magma forced its way through the layers and hardened. Which rock is the youngest?",
    choices: ["Layer A", "Layer C", "Intrusion X", "Layer D"],
    answer: 2,
    explanation:
      "In undisturbed sedimentary rock the bottom layer is the oldest and the top layer is the youngest of the layers. But anything that cuts across layers must be younger than the layers it cuts, and X cuts through all four, including layer A, so X is the youngest rock.",
  },
  {
    id: "gs-074",
    subject: "gs",
    topic: "Life Science",
    difficulty: 3,
    figure: {
      alt: "An energy pyramid with four levels. From bottom to top the levels are Plants, Caterpillars, Songbirds, and Hawks. The Plants level is labeled 10,000 kcal and the Songbirds level is labeled with a question mark.",
      svg: "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"120\" y=\"28\" width=\"60\" height=\"42\" fill=\"var(--sunken)\"/><rect x=\"60\" y=\"112\" width=\"180\" height=\"42\" fill=\"var(--sunken)\"/><rect x=\"30\" y=\"154\" width=\"240\" height=\"42\" fill=\"var(--sunken)\"/><rect x=\"90\" y=\"70\" width=\"120\" height=\"42\" fill=\"var(--sunken)\" stroke=\"var(--accent)\" stroke-width=\"2.5\"/><g fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\"><text x=\"150\" y=\"54\" fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\">Hawks</text><text x=\"150\" y=\"96\" fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\">Songbirds</text><text x=\"150\" y=\"138\" fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\">Caterpillars</text><text x=\"150\" y=\"180\" fill=\"currentColor\" stroke=\"none\" text-anchor=\"middle\">Plants</text></g><text x=\"284\" y=\"180\" fill=\"currentColor\" stroke=\"none\">10,000 kcal</text><text x=\"224\" y=\"96\" fill=\"var(--accent)\" stroke=\"none\">? kcal</text></svg>",
    },
    question: "In the energy pyramid shown, the plants hold 10,000 kcal of energy. If about 10% of the energy at each level is passed on to the level above it, about how much energy reaches the songbirds?",
    choices: ["10 kcal", "100 kcal", "1,000 kcal", "5,000 kcal"],
    answer: 1,
    explanation:
      "The songbirds are two levels above the plants, so take 10% twice: the caterpillars get about 1,000 kcal and the songbirds get about 100 kcal. Most of the energy at each level is used by the organisms or lost as heat.",
  },
  {
    id: "gs-075",
    subject: "gs",
    topic: "Life Science",
    difficulty: 2,
    figure: {
      alt: "An empty Punnett square with four boxes. Parent 1 contributes the alleles B and b, written across the top. Parent 2 contributes the alleles b and b, written down the left side.",
      svg: "<svg viewBox=\"0 0 360 215\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"150\" y=\"75\" width=\"120\" height=\"120\" fill=\"var(--sunken)\"/><line x1=\"210\" y1=\"75\" x2=\"210\" y2=\"195\"/><line x1=\"150\" y1=\"135\" x2=\"270\" y2=\"135\"/><g fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\"><text x=\"180\" y=\"64\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"240\" y=\"64\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">b</text><text x=\"134\" y=\"110\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">b</text><text x=\"134\" y=\"170\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">b</text></g><text x=\"210\" y=\"32\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Parent 1</text><text x=\"72\" y=\"140\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">Parent 2</text></svg>",
    },
    question: "In guinea pigs, the allele for black fur (B) is dominant over the allele for white fur (b). The figure shows a Punnett square for a cross between two guinea pigs, with the boxes left empty. What percentage of the offspring is expected to have white fur?",
    choices: ["0%", "25%", "100%", "50%"],
    answer: 3,
    explanation:
      "Filling in the boxes gives Bb, bb, Bb, and bb. Only bb offspring have white fur, because a single B allele is enough to make the fur black, so 2 of the 4 boxes, or 50%, are white.",
  },
  {
    id: "gs-076",
    subject: "gs",
    topic: "Life Science",
    difficulty: 1,
    figure: {
      alt: "A box-shaped plant cell with four labeled parts. A points to one of several small ovals scattered in the cell. B points to a round body containing a dark dot. C points to a very large sac filling the middle of the cell. D points to the thick outer boundary of the cell.",
      svg: "<svg viewBox=\"0 0 360 235\" xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"60\" y=\"22\" width=\"200\" height=\"186\" rx=\"14\" stroke-width=\"4.5\" fill=\"var(--surface)\"/><rect x=\"68\" y=\"30\" width=\"184\" height=\"170\" rx=\"9\" stroke-width=\"1.25\"/><rect x=\"118\" y=\"82\" width=\"118\" height=\"86\" rx=\"30\" fill=\"var(--sunken)\" stroke-width=\"1.5\"/><circle cx=\"100\" cy=\"64\" r=\"17\" fill=\"var(--sunken)\"/><circle cx=\"104\" cy=\"68\" r=\"4.5\" fill=\"currentColor\" stroke=\"none\"/><g stroke-width=\"1.5\" fill=\"var(--sunken)\"><ellipse cx=\"168\" cy=\"54\" rx=\"14\" ry=\"7\"/><ellipse cx=\"220\" cy=\"58\" rx=\"14\" ry=\"7\"/><ellipse cx=\"92\" cy=\"128\" rx=\"7\" ry=\"14\"/><ellipse cx=\"150\" cy=\"184\" rx=\"14\" ry=\"7\"/><ellipse cx=\"208\" cy=\"184\" rx=\"14\" ry=\"7\"/></g><g stroke-width=\"1\"><line x1=\"160\" y1=\"54\" x2=\"176\" y2=\"54\"/><line x1=\"212\" y1=\"58\" x2=\"222\" y2=\"58\"/><line x1=\"92\" y1=\"120\" x2=\"92\" y2=\"136\"/><line x1=\"142\" y1=\"184\" x2=\"158\" y2=\"184\"/><line x1=\"200\" y1=\"184\" x2=\"216\" y2=\"184\"/></g><g stroke-width=\"1.25\"><line x1=\"228\" y1=\"57\" x2=\"292\" y2=\"42\"/><line x1=\"92\" y1=\"58\" x2=\"42\" y2=\"42\"/><line x1=\"205\" y1=\"126\" x2=\"292\" y2=\"126\"/><line x1=\"60\" y1=\"160\" x2=\"42\" y2=\"172\"/></g><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"228\" cy=\"57\" r=\"2.5\"/><circle cx=\"92\" cy=\"58\" r=\"2.5\"/><circle cx=\"205\" cy=\"126\" r=\"2.5\"/><circle cx=\"60\" cy=\"160\" r=\"2.5\"/></g><g fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\"><text x=\"303\" y=\"45\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">A</text><text x=\"31\" y=\"44\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">B</text><text x=\"303\" y=\"131\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">C</text><text x=\"31\" y=\"181\" fill=\"currentColor\" stroke=\"none\" font-size=\"14\" text-anchor=\"middle\">D</text></g><text x=\"160\" y=\"228\" text-anchor=\"middle\" fill=\"var(--muted)\" stroke=\"none\" font-size=\"12\">plant cell</text></svg>",
    },
    question: "The figure shows a simplified plant cell. Which labeled part is a chloroplast, the structure where photosynthesis takes place?",
    choices: ["Part A", "Part B", "Part C", "Part D"],
    answer: 0,
    explanation:
      "Chloroplasts are the small oval structures scattered through a plant cell, and they hold the chlorophyll that captures light for photosynthesis. Part B is the nucleus, part C is the large central vacuole that stores water, and part D is the cell wall.",
  },
];
