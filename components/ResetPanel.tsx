"use client";

import { useState } from "react";
import {
  type Progress,
  resetCards,
  resetLessons,
  resetProgress,
  resetQuestionStats,
  resetTests,
} from "@/lib/progress";

type ResetKey = "questions" | "tests" | "cards" | "lessons" | "all";

function plural(count: number, one: string, many: string) {
  return `${count} ${count === 1 ? one : many}`;
}

/** Lets the user clear saved progress, one kind at a time or all of it. */
export function ResetPanel({ progress }: { progress: Progress }) {
  const [confirming, setConfirming] = useState<ResetKey | null>(null);

  const answered = Object.keys(progress.questions).length;
  const tests = progress.tests.length;
  const cards = Object.keys(progress.cards).length;
  const lessons = Object.keys(progress.lessons).length;

  const rows: {
    key: ResetKey;
    title: string;
    detail: string;
    empty: boolean;
    confirm: string;
    run: () => void;
  }[] = [
    {
      key: "questions",
      title: "Question stats",
      detail:
        answered === 0
          ? "No answers saved"
          : `Accuracy and answers for ${plural(answered, "question", "questions")}`,
      empty: answered === 0,
      confirm: "Clear accuracy, questions seen, and missed questions for every subject?",
      run: () => resetQuestionStats(),
    },
    {
      key: "tests",
      title: "Practice test history",
      detail: tests === 0 ? "No attempts saved" : plural(tests, "attempt", "attempts"),
      empty: tests === 0,
      confirm: "Delete every saved practice test attempt?",
      run: resetTests,
    },
    {
      key: "cards",
      title: "Flashcards",
      detail: cards === 0 ? "No words marked" : `${plural(cards, "word", "words")} marked`,
      empty: cards === 0,
      confirm: "Clear which flashcards are marked known or still learning?",
      run: resetCards,
    },
    {
      key: "lessons",
      title: "Lessons",
      detail: lessons === 0 ? "None completed" : `${lessons} completed`,
      empty: lessons === 0,
      confirm: "Mark every lesson as not completed?",
      run: resetLessons,
    },
    {
      key: "all",
      title: "Everything",
      detail: "All of the above",
      empty: answered + tests + cards + lessons === 0,
      confirm: "Erase all saved progress on this device?",
      run: resetProgress,
    },
  ];

  return (
    <section className="mt-12">
      <h2 className="display text-2xl">Reset progress</h2>
      <p className="mt-1 text-sm text-muted">
        Progress is saved only in this browser. A reset can&apos;t be undone.
      </p>

      <ul className="card mt-4 divide-y divide-line">
        {rows.map((row) => (
          <li key={row.key} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
            {confirming === row.key ? (
              <div
                role="alertdialog"
                aria-label={`Reset ${row.title.toLowerCase()}`}
                className="flex flex-1 flex-wrap items-center gap-3"
              >
                <p className="min-w-0 flex-1 basis-56 text-sm font-medium">{row.confirm}</p>
                <button
                  className="btn btn-sm bg-bad text-surface"
                  onClick={() => {
                    row.run();
                    setConfirming(null);
                  }}
                >
                  Yes, reset
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setConfirming(null)}>
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{row.title}</p>
                  <p className="text-sm text-muted tabular-nums">{row.detail}</p>
                </div>
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={row.empty}
                  onClick={() => setConfirming(row.key)}
                >
                  Reset
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
