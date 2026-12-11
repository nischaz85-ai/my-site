export type SubjectId = "gs" | "ar" | "wk" | "pc" | "mk" | "ei" | "as" | "mc" | "ao";

export type Subject = {
  id: SubjectId;
  /** Official two-letter subtest code, e.g. "AR". */
  code: string;
  name: string;
  /** One-sentence description of what the subtest measures. */
  blurb: string;
  /** True for the four subtests that make up the AFQT score. */
  afqt: boolean;
  /** Fixed topic list. Every question and lesson uses one of these strings exactly. */
  topics: string[];
  /** Length of this section in a practice test. */
  test: { questions: number; minutes: number };
};

/**
 * A diagram shown with a question, stored as inline SVG so it follows the
 * site theme.
 *
 * Rules for the markup (checked by `npm run check:data`):
 * - one <svg> element with a viewBox and no width or height attributes;
 * - colors only as currentColor, none, or the theme variables var(--accent),
 *   var(--muted), var(--line), var(--sunken) and var(--surface);
 * - no <style>, <script>, <image>, <foreignObject>, event handlers or links.
 */
export type Figure = {
  svg: string;
  /** What the figure shows, for screen readers. Must not give away the answer. */
  alt: string;
};

export type Question = {
  /** Unique, e.g. "gs-001". */
  id: string;
  subject: SubjectId;
  /** Must exactly match one of the subject's topics in data/subjects.ts. */
  topic: string;
  /** 1 = easy, 2 = medium, 3 = hard. */
  difficulty: 1 | 2 | 3;
  /** Reading passage shown above the question (Paragraph Comprehension only). */
  passage?: string;
  /** Diagram shown above the question. */
  figure?: Figure;
  question: string;
  /**
   * Picture choices, in the same order as `choices` (Assembling Objects). When
   * present the pictures are shown and the `choices` text is used only as a
   * label for screen readers.
   */
  choiceFigures?: [Figure, Figure, Figure, Figure];
  /** Exactly four choices. They are shuffled when shown, so never refer to a choice by letter or position. */
  choices: [string, string, string, string];
  /** Index (0-3) of the correct choice. */
  answer: 0 | 1 | 2 | 3;
  /** Why the correct answer is correct; shown after answering. */
  explanation: string;
};

export type LessonBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "formula"; label: string; formula: string; note?: string }
  | { type: "example"; title?: string; problem: string; steps: string[]; answer: string }
  | { type: "tip"; text: string }
  | { type: "figure"; figure: Figure; caption?: string };

export type LessonSection = {
  heading: string;
  blocks: LessonBlock[];
};

export type Lesson = {
  /** Unique URL slug, e.g. "gs-life-science". Lowercase letters, digits and hyphens only. */
  id: string;
  subject: SubjectId;
  /** Must exactly match one of the subject's topics in data/subjects.ts. */
  topic: string;
  title: string;
  /** One or two sentences shown on the lesson card. */
  summary: string;
  /** Estimated reading time in minutes. */
  minutes: number;
  sections: LessonSection[];
  /** Short recap bullets shown at the end of the lesson. */
  keyPoints: string[];
};

export type VocabWord = {
  word: string;
  /** "noun", "verb", "adjective" or "adverb". */
  pos: "noun" | "verb" | "adjective" | "adverb";
  definition: string;
  /** Two or three close synonyms. */
  synonyms: string[];
  /** A sentence that uses the word naturally. */
  sentence: string;
};
