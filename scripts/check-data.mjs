// Validates the question bank, lessons, and vocabulary deck.
// Run with: npm run check:data   (needs Node 22.18+ / 24, which loads .ts files directly)
import { subjects } from "../data/subjects.ts";

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const isText = (value) => typeof value === "string" && value.trim().length > 0;
const MARKUP = /<\/?[a-z][^>]*>|\*\*|\$\$|\\\(|\\frac|^#{1,6}\s/im;
const POSITIONAL = /\b(all|none) of the above\b|\bboth [A-D] and [A-D]\b|\b(choice|option|answer) [A-D]\b/i;

const ALLOWED_PAINT = /^(none|currentColor|var\(--(accent|muted|line|sunken|surface|ink|good|bad|brand)\))$/;

/** Figures are injected as inline SVG, so keep them to plain, theme-colored drawing markup. */
function checkFigure(figure, where) {
  if (!figure || !isText(figure.alt)) return fail(`${where}: figure needs alt text`);
  const svg = figure.svg;
  if (typeof svg !== "string" || !/^<svg\s[^>]*viewBox="[\d.\s-]+"[^>]*>/.test(svg) || !svg.trimEnd().endsWith("</svg>")) {
    return fail(`${where}: figure must be one <svg viewBox="..."> element`);
  }
  const root = svg.slice(0, svg.indexOf(">") + 1);
  if (/\s(width|height)=/.test(root)) fail(`${where}: figure <svg> must not set width or height`);
  if ((svg.match(/<svg[\s>]/g) ?? []).length !== 1) fail(`${where}: nested <svg>`);
  if (/<(script|style|image|foreignObject|a|use|defs|iframe)[\s>]/i.test(svg)) fail(`${where}: figure uses a forbidden element`);
  if (/\s(on\w+|style|id|class|href|xlink:href)=/i.test(svg)) fail(`${where}: figure uses a forbidden attribute`);
  if (/url\(/i.test(svg)) fail(`${where}: figure must not use url()`);
  for (const [, , value] of svg.matchAll(/\s(fill|stroke|color|stop-color)="([^"]*)"/g)) {
    if (!ALLOWED_PAINT.test(value)) fail(`${where}: figure color "${value}" is not a theme color`);
  }
}

let figureCount = 0;
const seenQuestionIds = new Set();
const seenLessonIds = new Set();
const summary = [];

for (const subject of subjects) {
  const { questions } = await import(`../data/questions/${subject.id}.ts`);
  const { lessons } = await import(`../data/lessons/${subject.id}.ts`);
  const topicCounts = Object.fromEntries(subject.topics.map((topic) => [topic, 0]));
  const answerSpread = [0, 0, 0, 0];

  for (const q of questions) {
    const where = `question ${q.id}`;
    if (!isText(q.id) || !q.id.startsWith(`${subject.id}-`)) fail(`${where}: bad id`);
    if (seenQuestionIds.has(q.id)) fail(`${where}: duplicate id`);
    seenQuestionIds.add(q.id);
    if (q.subject !== subject.id) fail(`${where}: subject is "${q.subject}"`);
    if (!(q.topic in topicCounts)) fail(`${where}: unknown topic "${q.topic}"`);
    else topicCounts[q.topic] += 1;
    if (![1, 2, 3].includes(q.difficulty)) fail(`${where}: bad difficulty`);
    if (!isText(q.question)) fail(`${where}: empty question`);
    if (!isText(q.explanation)) fail(`${where}: empty explanation`);
    if (!Array.isArray(q.choices) || q.choices.length !== 4 || !q.choices.every(isText)) {
      fail(`${where}: needs exactly four non-empty choices`);
      continue;
    }
    if (new Set(q.choices.map((c) => c.trim().toLowerCase())).size !== 4) {
      fail(`${where}: duplicate choices`);
    }
    if (![0, 1, 2, 3].includes(q.answer)) fail(`${where}: bad answer index`);
    else answerSpread[q.answer] += 1;
    if (q.figure !== undefined) {
      figureCount += 1;
      checkFigure(q.figure, where);
    }
    if (q.choiceFigures !== undefined) {
      figureCount += 1;
      if (!Array.isArray(q.choiceFigures) || q.choiceFigures.length !== 4) fail(`${where}: needs four choice figures`);
      else {
        q.choiceFigures.forEach((figure, i) => checkFigure(figure, `${where} choice ${i + 1}`));
        if (new Set(q.choiceFigures.map((figure) => figure.svg)).size !== 4) fail(`${where}: duplicate choice figures`);
      }
    }
    if (subject.id === "pc" && !isText(q.passage)) fail(`${where}: missing passage`);
    if (subject.id !== "pc" && q.passage !== undefined) warn(`${where}: unexpected passage`);

    const text = [q.question, q.explanation, q.passage ?? "", ...q.choices].join("\n");
    if (MARKUP.test(text)) fail(`${where}: contains markup`);
    if (q.choices.some((c) => POSITIONAL.test(c))) fail(`${where}: choice refers to other choices`);
  }

  if (questions.length < subject.test.questions) {
    fail(`${subject.id}: only ${questions.length} questions, test section needs ${subject.test.questions}`);
  }
  for (const [topic, count] of Object.entries(topicCounts)) {
    if (count === 0) fail(`${subject.id}: no questions for topic "${topic}"`);
  }
  if (Math.max(...answerSpread) > questions.length * 0.4) {
    warn(`${subject.id}: answer positions are lopsided (${answerSpread.join("/")})`);
  }

  const lessonTopics = new Set();
  for (const lesson of lessons) {
    const where = `lesson ${lesson.id}`;
    if (!/^[a-z0-9-]+$/.test(lesson.id ?? "")) fail(`${where}: id must be a lowercase slug`);
    if (seenLessonIds.has(lesson.id)) fail(`${where}: duplicate id`);
    seenLessonIds.add(lesson.id);
    if (lesson.subject !== subject.id) fail(`${where}: subject is "${lesson.subject}"`);
    if (!subject.topics.includes(lesson.topic)) fail(`${where}: unknown topic "${lesson.topic}"`);
    lessonTopics.add(lesson.topic);
    if (!isText(lesson.title) || !isText(lesson.summary)) fail(`${where}: missing title or summary`);
    if (!Number.isFinite(lesson.minutes) || lesson.minutes <= 0) fail(`${where}: bad minutes`);
    if (!Array.isArray(lesson.keyPoints) || lesson.keyPoints.length === 0) fail(`${where}: no key points`);
    if (!Array.isArray(lesson.sections) || lesson.sections.length === 0) {
      fail(`${where}: no sections`);
      continue;
    }
    for (const section of lesson.sections) {
      if (!isText(section.heading)) fail(`${where}: section without heading`);
      for (const block of section.blocks ?? []) {
        const at = `${where} / ${section.heading}`;
        switch (block.type) {
          case "p":
          case "tip":
            if (!isText(block.text)) fail(`${at}: empty ${block.type}`);
            break;
          case "list":
            if (!Array.isArray(block.items) || !block.items.every(isText)) fail(`${at}: bad list`);
            break;
          case "table":
            if (!Array.isArray(block.headers) || !Array.isArray(block.rows)) fail(`${at}: bad table`);
            else if (block.rows.some((row) => row.length !== block.headers.length)) {
              fail(`${at}: table row width does not match headers`);
            }
            break;
          case "formula":
            if (!isText(block.label) || !isText(block.formula)) fail(`${at}: bad formula`);
            break;
          case "example":
            if (!isText(block.problem) || !isText(block.answer) || !Array.isArray(block.steps)) {
              fail(`${at}: bad example`);
            }
            break;
          case "figure":
            checkFigure(block.figure, at);
            break;
          default:
            fail(`${at}: unknown block type "${block.type}"`);
        }
        if (block.type !== "figure" && MARKUP.test(JSON.stringify(block))) fail(`${at}: contains markup`);
      }
    }
  }
  for (const topic of subject.topics) {
    if (!lessonTopics.has(topic)) fail(`${subject.id}: no lesson for topic "${topic}"`);
  }

  summary.push(
    `${subject.code}  ${String(questions.length).padStart(3)} questions  ${lessons.length} lessons  answers ${answerSpread.join("/")}`,
  );
}

const { vocab } = await import("../data/vocab.ts");
const words = new Set();
for (const card of vocab) {
  const where = `vocab "${card.word}"`;
  if (!isText(card.word) || !isText(card.definition) || !isText(card.sentence)) fail(`${where}: missing text`);
  if (words.has(card.word)) fail(`${where}: duplicate`);
  words.add(card.word);
  if (!["noun", "verb", "adjective", "adverb"].includes(card.pos)) fail(`${where}: bad part of speech`);
  if (!Array.isArray(card.synonyms) || card.synonyms.length < 2) fail(`${where}: needs two or more synonyms`);
}
summary.push(`Vocabulary  ${vocab.length} words`);

console.log(summary.join("\n"));
console.log(`Total  ${seenQuestionIds.size} questions (${figureCount} with figures)  ${seenLessonIds.size} lessons`);
for (const message of warnings) console.warn(`warning: ${message}`);
for (const message of errors) console.error(`error: ${message}`);
if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log("\nAll content checks passed.");
