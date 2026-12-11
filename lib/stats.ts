import { allQuestions, questionsBySubject } from "@/data/questions";
import { subjects } from "@/data/subjects";
import type { Progress } from "@/lib/progress";
import type { Question, SubjectId } from "@/lib/types";

export type Tally = {
  /** Questions in the bank. */
  total: number;
  /** Distinct questions answered at least once. */
  seen: number;
  /** Distinct questions whose latest answer was correct. */
  mastered: number;
  /** All answers given, counting repeats. */
  attempts: number;
  /** All correct answers given, counting repeats. */
  correct: number;
};

export function tally(pool: readonly Question[], progress: Progress): Tally {
  const result: Tally = { total: pool.length, seen: 0, mastered: 0, attempts: 0, correct: 0 };
  for (const question of pool) {
    const stat = progress.questions[question.id];
    if (!stat) continue;
    result.seen += 1;
    if (stat.last) result.mastered += 1;
    result.attempts += stat.seen;
    result.correct += stat.correct;
  }
  return result;
}

export function accuracy(t: Tally): number | null {
  return t.attempts > 0 ? Math.round((t.correct / t.attempts) * 100) : null;
}

export function subjectTally(subject: SubjectId, progress: Progress): Tally {
  return tally(questionsBySubject[subject], progress);
}

export function overallTally(progress: Progress): Tally {
  return tally(allQuestions, progress);
}

export type TopicTally = { subject: SubjectId; topic: string; tally: Tally };

export function topicTallies(progress: Progress): TopicTally[] {
  return subjects.flatMap((subject) =>
    subject.topics.map((topic) => ({
      subject: subject.id,
      topic,
      tally: tally(
        questionsBySubject[subject.id].filter((q) => q.topic === topic),
        progress,
      ),
    })),
  );
}

/** Topics with enough answers to judge, lowest accuracy first. */
export function weakestTopics(progress: Progress, limit = 3, minAttempts = 4): TopicTally[] {
  return topicTallies(progress)
    .filter((t) => t.tally.attempts >= minAttempts && (accuracy(t.tally) ?? 100) < 80)
    .sort((a, b) => (accuracy(a.tally) ?? 0) - (accuracy(b.tally) ?? 0))
    .slice(0, limit);
}

/**
 * The AFQT is built from four subtests, with the two verbal ones (WK + PC)
 * counted double. This applies the same weighting to raw accuracy. It is a
 * study signal, not the official percentile score.
 */
export function afqtComposite(
  parts: Partial<Record<SubjectId, { correct: number; total: number }>>,
): number | null {
  const { ar, mk, wk, pc } = parts;
  if (!ar?.total || !mk?.total || !wk?.total || !pc?.total) return null;
  const verbal = (wk.correct + pc.correct) / (wk.total + pc.total);
  const score = (2 * verbal + ar.correct / ar.total + mk.correct / mk.total) / 4;
  return Math.round(score * 100);
}

export const AFQT_MIN_ANSWERS = 5;

/** AFQT-weighted accuracy from practice so far, once each AFQT subject has a few answers. */
export function afqtFromPractice(progress: Progress): number | null {
  const parts: Partial<Record<SubjectId, { correct: number; total: number }>> = {};
  for (const id of ["ar", "mk", "wk", "pc"] as const) {
    const t = subjectTally(id, progress);
    if (t.attempts < AFQT_MIN_ANSWERS) return null;
    parts[id] = { correct: t.correct, total: t.attempts };
  }
  return afqtComposite(parts);
}
