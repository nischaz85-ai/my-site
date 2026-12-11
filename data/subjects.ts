import type { Subject, SubjectId } from "@/lib/types";

/**
 * The ASVAB subtests covered by this site. Section lengths and time
 * limits follow the computer-adaptive test (CAT-ASVAB); Auto and Shop are
 * given as two short sections on the real test and are combined here.
 */
export const subjects: Subject[] = [
  {
    id: "ar",
    code: "AR",
    name: "Arithmetic Reasoning",
    blurb: "Word problems: percentages, ratios, rates, and everyday arithmetic.",
    afqt: true,
    topics: [
      "Fractions & Decimals",
      "Percent & Interest",
      "Ratios & Proportions",
      "Rates, Distance & Work",
      "Averages & Number Sense",
    ],
    test: { questions: 15, minutes: 55 },
  },
  {
    id: "wk",
    code: "WK",
    name: "Word Knowledge",
    blurb: "Vocabulary: picking the closest meaning of a word, alone or in a sentence.",
    afqt: true,
    topics: ["Synonyms", "Words in Context", "Word Parts"],
    test: { questions: 15, minutes: 9 },
  },
  {
    id: "pc",
    code: "PC",
    name: "Paragraph Comprehension",
    blurb: "Reading short passages and answering questions about what they say and imply.",
    afqt: true,
    topics: [
      "Main Idea",
      "Detail & Fact",
      "Inference",
      "Vocabulary in Context",
      "Author's Purpose & Tone",
    ],
    test: { questions: 10, minutes: 27 },
  },
  {
    id: "mk",
    code: "MK",
    name: "Mathematics Knowledge",
    blurb: "High-school math: algebra, geometry, exponents, and number rules.",
    afqt: true,
    topics: [
      "Number Properties",
      "Algebra",
      "Exponents & Roots",
      "Quadratics & Factoring",
      "Geometry",
    ],
    test: { questions: 15, minutes: 31 },
  },
  {
    id: "gs",
    code: "GS",
    name: "General Science",
    blurb: "Life, earth, space, and physical science at a high-school level.",
    afqt: false,
    topics: [
      "Life Science",
      "Human Body",
      "Earth & Space Science",
      "Chemistry",
      "Physics",
    ],
    test: { questions: 15, minutes: 12 },
  },
  {
    id: "ei",
    code: "EI",
    name: "Electronics Information",
    blurb: "Electrical current, circuits, components, and how devices use them.",
    afqt: false,
    topics: [
      "Electricity Fundamentals",
      "Ohm's Law & Power",
      "Series & Parallel Circuits",
      "Components",
      "AC, DC & Magnetism",
    ],
    test: { questions: 15, minutes: 10 },
  },
  {
    id: "as",
    code: "AS",
    name: "Auto & Shop Information",
    blurb: "How vehicles work, plus tools, fasteners, and shop practice.",
    afqt: false,
    topics: [
      "Engines & Fuel Systems",
      "Drivetrain, Brakes & Chassis",
      "Electrical & Cooling Systems",
      "Hand & Power Tools",
      "Fasteners, Materials & Measuring",
    ],
    test: { questions: 20, minutes: 13 },
  },
  {
    id: "mc",
    code: "MC",
    name: "Mechanical Comprehension",
    blurb: "Forces, simple machines, gears, pulleys, fluids, and energy.",
    afqt: false,
    topics: [
      "Forces & Motion",
      "Simple Machines",
      "Gears, Pulleys & Belts",
      "Fluids & Pressure",
      "Work, Energy & Power",
    ],
    test: { questions: 15, minutes: 22 },
  },
  {
    id: "ao",
    code: "AO",
    name: "Assembling Objects",
    blurb: "Spatial puzzles: picturing how pieces fit together and how marked points connect.",
    afqt: false,
    topics: ["Puzzle Assembly", "Connecting Points"],
    test: { questions: 15, minutes: 18 },
  },
];

export const subjectIds = subjects.map((s) => s.id);

export function getSubject(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function isSubjectId(id: string): id is SubjectId {
  return subjects.some((s) => s.id === id);
}

export const afqtSubjects = subjects.filter((s) => s.afqt);
