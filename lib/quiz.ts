import type { Progress } from "@/lib/progress";
import type { Question } from "@/lib/types";

/** Fisher–Yates shuffle; returns a new array. */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** A question plus the order its choices are shown in (indices into `choices`). */
export type QuizItem = {
  question: Question;
  order: number[];
};

export function toQuizItem(question: Question): QuizItem {
  return { question, order: shuffle([0, 1, 2, 3]) };
}

export type Focus = "smart" | "missed";

/** Questions whose most recent answer was wrong. */
export function missedQuestions(pool: readonly Question[], progress: Progress): Question[] {
  return pool.filter((q) => progress.questions[q.id]?.last === false);
}

/**
 * Chooses questions for a practice round.
 *
 * "smart" puts questions you have not seen or last got wrong first, then
 * fills with ones you got right, least recently answered first.
 * "missed" only uses questions you last got wrong.
 */
export function pickPracticeQuestions(
  pool: readonly Question[],
  count: number,
  progress: Progress,
  focus: Focus,
): Question[] {
  if (focus === "missed") {
    return shuffle(missedQuestions(pool, progress)).slice(0, count);
  }
  const fresh: Question[] = [];
  const known: Question[] = [];
  for (const question of shuffle(pool)) {
    const stat = progress.questions[question.id];
    if (!stat || !stat.last) fresh.push(question);
    else known.push(question);
  }
  known.sort((a, b) => progress.questions[a.id].at - progress.questions[b.id].at);
  // Shuffle again so the review questions are not always at the end.
  return shuffle(balanceBySubject([...fresh, ...known]).slice(0, count));
}

/**
 * Reorders questions so subjects take turns, keeping each subject's own
 * order. Without this, a mixed round would mostly come from whichever
 * subject has the biggest question bank.
 */
function balanceBySubject(ordered: Question[]): Question[] {
  const queues = new Map<string, Question[]>();
  for (const question of ordered) {
    const queue = queues.get(question.subject);
    if (queue) queue.push(question);
    else queues.set(question.subject, [question]);
  }
  if (queues.size <= 1) return ordered;

  const lanes = shuffle([...queues.values()]);
  const result: Question[] = [];
  for (let turn = 0; result.length < ordered.length; turn++) {
    for (const lane of lanes) {
      if (turn < lane.length) result.push(lane[turn]);
    }
  }
  return result;
}

export function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

export function percent(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}
