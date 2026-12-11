"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { questionsBySubject } from "@/data/questions";
import { getSubject } from "@/data/subjects";
import { type TestSectionResult, addTestRecord, recordAnswers } from "@/lib/progress";
import { type QuizItem, formatClock, shuffle, toQuizItem } from "@/lib/quiz";
import type { Subject, SubjectId } from "@/lib/types";
import { QuestionView } from "../QuestionView";
import { TestResults } from "./TestResults";
import { TestSetup } from "./TestSetup";

export type TestPlan = { label: string; subjects: SubjectId[] };

export type TestSection = { subject: Subject; items: QuizItem[] };

export type FinishedTest = {
  label: string;
  sections: TestSection[];
  results: TestSectionResult[];
  answers: Record<string, number>;
};

type Phase = "setup" | "intro" | "section" | "results";

function buildSections(plan: TestPlan): TestSection[] {
  return plan.subjects.map((id) => {
    const subject = getSubject(id)!;
    const items = shuffle(questionsBySubject[id]).slice(0, subject.test.questions).map(toQuizItem);
    return { subject, items };
  });
}

export function TestRunner() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [label, setLabel] = useState("");
  const [sections, setSections] = useState<TestSection[]>([]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<TestSectionResult[]>([]);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [confirmingFinish, setConfirmingFinish] = useState(false);
  /** Index of the last section that was closed, so a section can't be closed twice. */
  const closedSection = useRef(-1);

  const section = sections[sectionIndex];
  const limitSeconds = section ? section.subject.test.minutes * 60 : 0;
  const remaining = Math.max(0, limitSeconds - (now - startedAt) / 1000);

  function startTest(plan: TestPlan) {
    closedSection.current = -1;
    setLabel(plan.label);
    setSections(buildSections(plan));
    setSectionIndex(0);
    setAnswers({});
    setFlags({});
    setResults([]);
    setPhase("intro");
    window.scrollTo({ top: 0 });
  }

  function beginSection() {
    const time = Date.now();
    setStartedAt(time);
    setNow(time);
    setQuestionIndex(0);
    setConfirmingFinish(false);
    setPhase("section");
    window.scrollTo({ top: 0 });
  }

  const finishSection = useCallback(() => {
    if (!section || closedSection.current === sectionIndex) return;
    closedSection.current = sectionIndex;

    const seconds = Math.min(limitSeconds, Math.round((Date.now() - startedAt) / 1000));
    const correct = section.items.filter(
      (item) => answers[item.question.id] === item.question.answer,
    ).length;
    const nextResults = [
      ...results,
      { subject: section.subject.id, correct, total: section.items.length, seconds },
    ];
    setResults(nextResults);
    setConfirmingFinish(false);
    window.scrollTo({ top: 0 });

    if (sectionIndex + 1 < sections.length) {
      setSectionIndex(sectionIndex + 1);
      setPhase("intro");
      return;
    }

    // Last section: save the attempt and every answered question.
    recordAnswers(
      sections.flatMap((s) =>
        s.items
          .filter((item) => answers[item.question.id] !== undefined)
          .map((item) => ({
            id: item.question.id,
            correct: answers[item.question.id] === item.question.answer,
          })),
      ),
    );
    addTestRecord({ id: `t${Date.now()}`, label, at: Date.now(), sections: nextResults });
    setPhase("results");
  }, [answers, label, limitSeconds, results, section, sectionIndex, sections, startedAt]);

  // Section clock. Uses wall time so it stays right if the tab is backgrounded.
  useEffect(() => {
    if (phase !== "section") return;
    const timer = window.setInterval(() => {
      const time = Date.now();
      if ((time - startedAt) / 1000 >= limitSeconds) finishSection();
      else setNow(time);
    }, 250);
    return () => window.clearInterval(timer);
  }, [phase, startedAt, limitSeconds, finishSection]);

  // Warn before leaving mid-test.
  useEffect(() => {
    if (phase !== "intro" && phase !== "section") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  if (phase === "setup") return <TestSetup onStart={startTest} />;

  if (phase === "results") {
    return (
      <TestResults
        test={{ label, sections, results, answers }}
        onRestart={() => setPhase("setup")}
      />
    );
  }

  if (!section) return null;

  if (phase === "intro") {
    const { subject } = section;
    return (
      <div className="mx-auto max-w-xl py-6 text-center">
        <p className="label">
          {label} · Section {sectionIndex + 1} of {sections.length}
        </p>
        <h1 className="display mt-3 text-5xl">{subject.name}</h1>
        <p className="mt-3 text-muted">{subject.blurb}</p>

        <dl className="mx-auto mt-8 grid max-w-xs grid-cols-2 divide-x divide-line border-y border-line">
          <div className="py-4">
            <dt className="label">Questions</dt>
            <dd className="display mt-1 text-4xl">{section.items.length}</dd>
          </div>
          <div className="py-4">
            <dt className="label">Minutes</dt>
            <dd className="display mt-1 text-4xl">{subject.test.minutes}</dd>
          </div>
        </dl>

        <p className="mx-auto mt-6 max-w-sm text-sm leading-relaxed text-muted">
          The clock starts when you begin and the section ends when time runs out. Answers and
          explanations are shown after the last section.
        </p>
        <button className="btn btn-primary mt-6" onClick={beginSection}>
          Begin section
        </button>
      </div>
    );
  }

  const item = section.items[questionIndex];
  const questionId = item.question.id;
  const answeredCount = section.items.filter((i) => answers[i.question.id] !== undefined).length;
  const unanswered = section.items.length - answeredCount;
  const isLastSection = sectionIndex + 1 >= sections.length;
  const lowTime = remaining <= 60;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="sticky top-14 z-10 -mx-4 mb-6 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="label">
            {section.subject.code} · Question {questionIndex + 1} of {section.items.length}
          </p>
          <p
            role="timer"
            aria-label="Time remaining"
            className={`font-mono text-lg font-medium tabular-nums ${lowTime ? "text-bad" : ""}`}
          >
            {formatClock(remaining)}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Question navigator">
          {section.items.map((navItem, i) => {
            const id = navItem.question.id;
            const isCurrent = i === questionIndex;
            const isAnswered = answers[id] !== undefined;
            return (
              <button
                key={id}
                onClick={() => setQuestionIndex(i)}
                aria-label={`Question ${i + 1}${isAnswered ? ", answered" : ""}${flags[id] ? ", flagged" : ""}`}
                aria-current={isCurrent ? "step" : undefined}
                className={`relative h-7 w-7 rounded-sm border font-mono text-[0.6875rem] tabular-nums transition-colors ${
                  isCurrent
                    ? "border-accent text-ink ring-1 ring-accent"
                    : isAnswered
                      ? "border-brand bg-brand text-brand-ink"
                      : "border-line text-muted hover:border-ink"
                }`}
              >
                {i + 1}
                {flags[id] ? (
                  <span
                    aria-hidden
                    className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-accent"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <QuestionView
        item={item}
        selected={answers[questionId] ?? null}
        reveal={false}
        onSelect={(choice) => setAnswers((previous) => ({ ...previous, [questionId]: choice }))}
      />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          className="btn btn-ghost"
          onClick={() => setQuestionIndex(questionIndex - 1)}
          disabled={questionIndex === 0}
        >
          Previous
        </button>
        <button
          className="btn btn-ghost"
          aria-pressed={Boolean(flags[questionId])}
          onClick={() => setFlags((previous) => ({ ...previous, [questionId]: !previous[questionId] }))}
        >
          {flags[questionId] ? "Unflag" : "Flag for review"}
        </button>
        {questionIndex + 1 < section.items.length ? (
          <button
            className="btn btn-primary ml-auto"
            onClick={() => setQuestionIndex(questionIndex + 1)}
          >
            Next
          </button>
        ) : (
          <button className="btn btn-primary ml-auto" onClick={() => setConfirmingFinish(true)}>
            {isLastSection ? "Finish test" : "Finish section"}
          </button>
        )}
      </div>

      {confirmingFinish ? (
        <div role="alertdialog" aria-label="Finish section" className="card mt-5 p-4">
          <p className="font-medium">
            {unanswered > 0
              ? `You have ${unanswered} unanswered ${unanswered === 1 ? "question" : "questions"} in this section.`
              : "All questions answered."}{" "}
            You can&apos;t come back to this section once you finish it.
          </p>
          <div className="mt-3 flex gap-3">
            <button className="btn btn-primary btn-sm" onClick={finishSection}>
              {isLastSection ? "Finish and see results" : "Finish section"}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmingFinish(false)}>
              Keep working
            </button>
          </div>
        </div>
      ) : questionIndex + 1 < section.items.length ? (
        <button
          className="mt-5 text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
          onClick={() => setConfirmingFinish(true)}
        >
          Finish this section early
        </button>
      ) : null}
    </div>
  );
}
