"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { afqtQuestions, allQuestions, questionsBySubject } from "@/data/questions";
import { getSubject } from "@/data/subjects";
import { recordAnswer, resetQuestionStats, useProgress } from "@/lib/progress";
import {
  type Focus,
  type QuizItem,
  missedQuestions,
  percent,
  pickPracticeQuestions,
  toQuizItem,
} from "@/lib/quiz";
import type { SubjectId } from "@/lib/types";
import { Explanation, QuestionView } from "./QuestionView";
import { PageHeader, ProgressBar, Segmented } from "./ui";

export type PracticeScope = SubjectId | "afqt" | "all";

type Result = { item: QuizItem; picked: number; correct: boolean };

const ALL_TOPICS = "__all__";
const LENGTHS = [10, 20, 30];

function scopeInfo(scope: PracticeScope) {
  if (scope === "afqt") {
    return {
      label: "Mixed practice",
      title: "AFQT mix",
      pool: afqtQuestions,
      topics: [] as string[],
    };
  }
  if (scope === "all") {
    return {
      label: "Mixed practice",
      title: "All subjects",
      pool: allQuestions,
      topics: [] as string[],
    };
  }
  const subject = getSubject(scope)!;
  return {
    label: `Practice · ${subject.code}`,
    title: subject.name,
    pool: questionsBySubject[scope],
    topics: subject.topics,
  };
}

export function PracticeSession({
  scope,
  initialTopic,
  initialFocus = "smart",
}: {
  scope: PracticeScope;
  initialTopic?: string;
  initialFocus?: Focus;
}) {
  const info = useMemo(() => scopeInfo(scope), [scope]);
  const progress = useProgress();

  const [phase, setPhase] = useState<"setup" | "active" | "done">("setup");
  const [topic, setTopic] = useState(
    initialTopic && info.topics.includes(initialTopic) ? initialTopic : ALL_TOPICS,
  );
  const [focus, setFocus] = useState<Focus>(initialFocus);
  const [length, setLength] = useState(10);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const [items, setItems] = useState<QuizItem[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<Result[]>([]);

  const pool = useMemo(
    () => (topic === ALL_TOPICS ? info.pool : info.pool.filter((q) => q.topic === topic)),
    [info.pool, topic],
  );
  const missedCount = useMemo(() => missedQuestions(pool, progress).length, [pool, progress]);
  const answeredInPool = useMemo(
    () => pool.filter((q) => progress.questions[q.id]).length,
    [pool, progress],
  );
  const available = focus === "missed" ? missedCount : pool.length;
  const roundSize = Math.min(length, available);

  const current = items[index];
  const answered = picked !== null;

  function start() {
    const chosen = pickPracticeQuestions(pool, length, progress, focus);
    if (chosen.length === 0) return;
    setItems(chosen.map(toQuizItem));
    setIndex(0);
    setPicked(null);
    setResults([]);
    setPhase("active");
    window.scrollTo({ top: 0 });
  }

  const choose = useCallback(
    (choiceIndex: number) => {
      if (!current || picked !== null) return;
      const correct = current.question.answer === choiceIndex;
      setPicked(choiceIndex);
      setResults((previous) => [...previous, { item: current, picked: choiceIndex, correct }]);
      recordAnswer(current.question.id, correct);
    },
    [current, picked],
  );

  const next = useCallback(() => {
    if (picked === null) return;
    if (index + 1 >= items.length) {
      setPhase("done");
    } else {
      setIndex(index + 1);
      setPicked(null);
    }
    window.scrollTo({ top: 0 });
  }, [index, items.length, picked]);

  // Keyboard: 1-4 or A-D to answer, Enter to continue.
  useEffect(() => {
    if (phase !== "active" || !current) return;
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Enter" && picked !== null) {
        event.preventDefault();
        next();
        return;
      }
      const position = "1234".indexOf(event.key);
      const letter = "abcd".indexOf(event.key.toLowerCase());
      const slot = position >= 0 ? position : letter;
      if (slot >= 0 && picked === null) choose(current.order[slot]);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, current, picked, choose, next]);

  if (phase === "setup") {
    const resetLabel = topic === ALL_TOPICS ? info.title : topic;
    return (
      <div className="mx-auto max-w-2xl">
        <PageHeader label={info.label} title={info.title}>
          You get the answer and an explanation after every question. Nothing is timed.
        </PageHeader>

        <div className="card space-y-6 p-5 sm:p-6">
          {info.topics.length > 0 ? (
            <Segmented
              legend="Topic"
              value={topic}
              onChange={setTopic}
              options={[
                { value: ALL_TOPICS, label: "All topics" },
                ...info.topics.map((t) => ({ value: t, label: t })),
              ]}
            />
          ) : null}

          <Segmented
            legend="Questions"
            value={focus}
            onChange={setFocus}
            options={[
              { value: "smart", label: "New and missed first" },
              { value: "missed", label: `Missed only (${missedCount})` },
            ]}
          />

          <Segmented
            legend="Round length"
            value={length}
            onChange={setLength}
            options={LENGTHS.map((n) => ({ value: n, label: String(n) }))}
          />

          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
            <button className="btn btn-primary" onClick={start} disabled={roundSize === 0}>
              {roundSize === 0 ? "Start" : `Start ${roundSize} questions`}
            </button>
            <p className="text-sm text-muted">
              {focus === "missed" && missedCount === 0
                ? "No missed questions here. Nice."
                : `${pool.length} questions in this set.`}
            </p>
          </div>
        </div>

        {answeredInPool > 0 ? (
          <div className="mt-5">
            {confirmingReset ? (
              <div
                role="alertdialog"
                aria-label="Reset stats"
                className="card flex flex-wrap items-center gap-3 p-4"
              >
                <p className="min-w-0 flex-1 basis-56 text-sm font-medium">
                  Clear your saved answers for the {answeredInPool}{" "}
                  {answeredInPool === 1 ? "question" : "questions"} you have answered in{" "}
                  {resetLabel}? This can&apos;t be undone.
                </p>
                <button
                  className="btn btn-sm bg-bad text-surface"
                  onClick={() => {
                    resetQuestionStats(pool.map((q) => q.id));
                    setConfirmingReset(false);
                  }}
                >
                  Yes, reset
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => setConfirmingReset(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <button
                className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
                onClick={() => setConfirmingReset(true)}
              >
                Reset stats for {resetLabel}
              </button>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  if (phase === "done") {
    const correctCount = results.filter((r) => r.correct).length;
    const missed = results.filter((r) => !r.correct);
    const score = percent(correctCount, results.length);
    return (
      <div className="mx-auto max-w-2xl">
        <PageHeader label={`${info.label} · Round complete`} title={`${score}% correct`}>
          You answered {correctCount} of {results.length} correctly.
          {missed.length > 0
            ? " Go through the ones you missed below, then try another round."
            : " Clean round."}
        </PageHeader>

        <div className="flex flex-wrap gap-3">
          <button className="btn btn-primary" onClick={() => setPhase("setup")}>
            Another round
          </button>
          {scope !== "afqt" && scope !== "all" ? (
            <Link className="btn btn-ghost" href={`/study#${scope}`}>
              Review the lessons
            </Link>
          ) : null}
          <Link className="btn btn-ghost" href="/practice">
            Change subject
          </Link>
        </div>

        {missed.length > 0 ? (
          <section className="mt-10">
            <h2 className="display text-2xl">Missed questions</h2>
            <div className="mt-4 space-y-6">
              {missed.map((result) => (
                <article key={result.item.question.id} className="card p-5">
                  <p className="label mb-3">{result.item.question.topic}</p>
                  <QuestionView item={result.item} selected={result.picked} reveal />
                  <Explanation text={result.item.question.explanation} correct={false} />
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    );
  }

  if (!current) return null;
  const correctSoFar = results.filter((r) => r.correct).length;
  const subject = getSubject(current.question.subject);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <p className="label">
            {subject?.code} · {current.question.topic}
          </p>
          <p className="label tabular-nums">
            {index + 1} / {items.length} · {correctSoFar} correct
          </p>
        </div>
        <ProgressBar
          value={index + (answered ? 1 : 0)}
          max={items.length}
          tone="accent"
          label="Round progress"
        />
      </div>

      <QuestionView item={current} selected={picked} reveal={answered} onSelect={choose} />

      <div aria-live="polite">
        {answered ? (
          <Explanation
            text={current.question.explanation}
            correct={current.question.answer === picked}
          />
        ) : null}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
          onClick={() => setPhase(results.length > 0 ? "done" : "setup")}
        >
          End round
        </button>
        <button className="btn btn-primary" onClick={next} disabled={!answered}>
          {index + 1 >= items.length ? "See results" : "Next question"}
        </button>
      </div>

      <p className="mt-6 hidden text-xs text-muted md:block">
        Keyboard: 1–4 or A–D to answer, Enter to continue.
      </p>
    </div>
  );
}
