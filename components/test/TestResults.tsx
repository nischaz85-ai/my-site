"use client";

import Link from "next/link";
import { useState } from "react";
import { formatClock, percent } from "@/lib/quiz";
import { afqtComposite } from "@/lib/stats";
import { Explanation, QuestionView } from "../QuestionView";
import { CodeTag, PageHeader, ProgressBar, Stat } from "../ui";
import type { FinishedTest } from "./TestRunner";

export function TestResults({ test, onRestart }: { test: FinishedTest; onRestart: () => void }) {
  const [missedOnly, setMissedOnly] = useState(true);

  const correct = test.results.reduce((sum, r) => sum + r.correct, 0);
  const total = test.results.reduce((sum, r) => sum + r.total, 0);
  const seconds = test.results.reduce((sum, r) => sum + r.seconds, 0);
  const composite = afqtComposite(Object.fromEntries(test.results.map((r) => [r.subject, r])));

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader label={`${test.label} · Results`} title={`${percent(correct, total)}% correct`}>
        {correct} of {total} questions right in {formatClock(seconds)}. Unanswered questions count
        as wrong, the same as on test day.
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Score" value={`${correct}/${total}`} detail="Questions correct" />
        <Stat label="Time used" value={formatClock(seconds)} detail="Across all sections" />
        {composite !== null ? (
          <Stat
            label="AFQT mix"
            value={`${composite}%`}
            detail="Verbal counted double, like the AFQT. Not an official percentile."
          />
        ) : (
          <Stat
            label="Sections"
            value={test.results.length}
            detail="Take the AFQT test for an AFQT-weighted score."
          />
        )}
      </div>

      <section className="mt-10">
        <h2 className="display text-2xl">By section</h2>
        <ul className="card mt-4 divide-y divide-line">
          {test.sections.map((section, i) => {
            const result = test.results[i];
            return (
              <li key={section.subject.id} className="flex items-center gap-4 p-4">
                <CodeTag subject={section.subject} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate font-medium">{section.subject.name}</p>
                    <p className="shrink-0 font-mono text-sm tabular-nums">
                      {result.correct}/{result.total} · {percent(result.correct, result.total)}%
                    </p>
                  </div>
                  <div className="mt-2">
                    <ProgressBar
                      value={result.correct}
                      max={result.total}
                      label={`${section.subject.name} score`}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {formatClock(result.seconds)} of {section.subject.test.minutes}:00 used
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn btn-primary" onClick={onRestart}>
          Take another test
        </button>
        <Link className="btn btn-ghost" href="/">
          Back to dashboard
        </Link>
      </div>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="display text-2xl">Review answers</h2>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 accent-(--brand)"
              checked={missedOnly}
              onChange={(e) => setMissedOnly(e.target.checked)}
            />
            Only missed and skipped
          </label>
        </div>

        {test.sections.map((section) => {
          const shown = section.items.filter(
            (item) => !missedOnly || test.answers[item.question.id] !== item.question.answer,
          );
          return (
            <div key={section.subject.id} className="mt-8">
              <h3 className="label border-b border-line pb-2">
                {section.subject.code} · {section.subject.name}
              </h3>
              {shown.length === 0 ? (
                <p className="mt-4 text-sm text-muted">Nothing missed in this section.</p>
              ) : (
                <div className="mt-4 space-y-5">
                  {shown.map((item) => {
                    const picked = test.answers[item.question.id];
                    return (
                      <article key={item.question.id} className="card p-5">
                        <p className="label mb-3">{item.question.topic}</p>
                        <QuestionView item={item} selected={picked ?? null} reveal />
                        <Explanation
                          text={item.question.explanation}
                          correct={picked === undefined ? null : picked === item.question.answer}
                        />
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
