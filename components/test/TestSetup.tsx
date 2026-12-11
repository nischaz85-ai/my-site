"use client";

import { afqtSubjects, getSubject, subjects } from "@/data/subjects";
import { useProgress } from "@/lib/progress";
import { percent } from "@/lib/quiz";
import { afqtComposite } from "@/lib/stats";
import type { SubjectId } from "@/lib/types";
import { AfqtBadge, CodeTag, PageHeader } from "../ui";
import type { TestPlan } from "./TestRunner";

/** Section order used on the real test. */
const FULL_ORDER: SubjectId[] = ["gs", "ar", "wk", "pc", "mk", "ei", "as", "mc", "ao"];
const AFQT_ORDER: SubjectId[] = ["ar", "wk", "pc", "mk"];

function totals(ids: SubjectId[]) {
  const list = ids.map((id) => getSubject(id)!);
  return {
    questions: list.reduce((sum, s) => sum + s.test.questions, 0),
    minutes: list.reduce((sum, s) => sum + s.test.minutes, 0),
  };
}

function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TestSetup({ onStart }: { onStart: (plan: TestPlan) => void }) {
  const progress = useProgress();
  const afqt = totals(AFQT_ORDER);
  const full = totals(FULL_ORDER);

  return (
    <div>
      <PageHeader label="Timed practice" title="Practice tests">
        Sections use the same question counts and time limits as the computer-based ASVAB. You see
        answers and explanations only after you finish.
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card flex flex-col p-5 sm:p-6">
          <p className="label">Recommended first</p>
          <h2 className="display mt-2 text-3xl">AFQT practice test</h2>
          <p className="mt-2 flex-1 leading-relaxed text-muted">
            The four sections that decide whether you qualify to enlist:{" "}
            {afqtSubjects.map((s) => s.name).join(", ")}.
          </p>
          <p className="mt-4 font-mono text-sm">
            {afqt.questions} questions · {afqt.minutes} min
          </p>
          <button
            className="btn btn-primary mt-4 self-start"
            onClick={() => onStart({ label: "AFQT practice test", subjects: AFQT_ORDER })}
          >
            Start AFQT test
          </button>
        </section>

        <section className="card flex flex-col p-5 sm:p-6">
          <p className="label">All nine sections</p>
          <h2 className="display mt-2 text-3xl">Full practice test</h2>
          <p className="mt-2 flex-1 leading-relaxed text-muted">
            Every section in test-day order, including the technical sections that decide which
            jobs you qualify for. Set aside a little over three hours.
          </p>
          <p className="mt-4 font-mono text-sm">
            {full.questions} questions · {full.minutes} min
          </p>
          <button
            className="btn btn-primary mt-4 self-start"
            onClick={() => onStart({ label: "Full practice test", subjects: FULL_ORDER })}
          >
            Start full test
          </button>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="display text-2xl">Single section</h2>
        <p className="mt-1 text-sm text-muted">Short on time? Run one section against the clock.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {subjects.map((subject) => (
            <li key={subject.id}>
              <button
                onClick={() => onStart({ label: `${subject.name} section`, subjects: [subject.id] })}
                className="card flex w-full items-center gap-3 p-3 text-left transition-colors hover:border-ink"
              >
                <CodeTag subject={subject} />
                <span className="flex-1">
                  <span className="flex items-center gap-2 font-medium">
                    {subject.name}
                    {subject.afqt ? <AfqtBadge /> : null}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {subject.test.questions} questions · {subject.test.minutes} min
                  </span>
                </span>
                <span aria-hidden className="text-muted">
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {progress.tests.length > 0 ? (
        <section className="mt-10">
          <h2 className="display text-2xl">Past attempts</h2>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="label px-4 py-2.5 font-normal">Date</th>
                  <th className="label px-4 py-2.5 font-normal">Test</th>
                  <th className="label px-4 py-2.5 text-right font-normal">Score</th>
                  <th className="label px-4 py-2.5 text-right font-normal">AFQT mix</th>
                </tr>
              </thead>
              <tbody>
                {progress.tests.map((test) => {
                  const correct = test.sections.reduce((sum, s) => sum + s.correct, 0);
                  const total = test.sections.reduce((sum, s) => sum + s.total, 0);
                  const composite = afqtComposite(
                    Object.fromEntries(test.sections.map((s) => [s.subject, s])),
                  );
                  return (
                    <tr key={test.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-2.5 whitespace-nowrap text-muted">
                        {formatDate(test.at)}
                      </td>
                      <td className="px-4 py-2.5">{test.label}</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                        {correct}/{total} · {percent(correct, total)}%
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums">
                        {composite === null ? "—" : `${composite}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
