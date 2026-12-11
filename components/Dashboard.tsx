"use client";

import Link from "next/link";
import { useState } from "react";
import { allLessons, lessonsBySubject } from "@/data/lessons";
import { afqtSubjects, getSubject, subjects } from "@/data/subjects";
import { resetProgress, useProgress } from "@/lib/progress";
import {
  AFQT_MIN_ANSWERS,
  accuracy,
  afqtFromPractice,
  overallTally,
  subjectTally,
  weakestTopics,
} from "@/lib/stats";
import { AfqtBadge, CodeTag, PageHeader, ProgressBar, Stat } from "./ui";

export function Dashboard() {
  const progress = useProgress();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const overall = overallTally(progress);
  const overallAccuracy = accuracy(overall);
  const lessonsDone = allLessons.filter((lesson) => progress.lessons[lesson.id]).length;
  const afqt = afqtFromPractice(progress);
  const weak = weakestTopics(progress);
  const nextLesson = allLessons.find((lesson) => !progress.lessons[lesson.id]);
  const isNew = overall.attempts === 0 && lessonsDone === 0;

  return (
    <div>
      <PageHeader label="Dashboard" title={isNew ? "Start here" : "Your progress"}>
        {isNew
          ? "Read a lesson, practice the topic, then check yourself with a timed test. The four AFQT subjects decide whether you can enlist, so start there."
          : "Progress is saved in this browser. Keep working the subjects with the lowest accuracy."}
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Questions seen"
          value={overall.seen}
          detail={`of ${overall.total} in the bank`}
        />
        <Stat
          label="Accuracy"
          value={overallAccuracy === null ? "—" : `${overallAccuracy}%`}
          detail={`${overall.attempts} answers so far`}
        />
        <Stat label="Lessons" value={lessonsDone} detail={`of ${allLessons.length} completed`} />
        <Stat
          label="Practice tests"
          value={progress.tests.length}
          detail={progress.tests.length === 1 ? "attempt saved" : "attempts saved"}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <section className="card min-w-0 p-5 sm:p-6">
          <p className="label">AFQT readiness</p>
          <div className="mt-2 flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="display text-6xl tabular-nums">{afqt === null ? "—" : `${afqt}%`}</p>
            <p className="max-w-xs pb-1.5 text-sm leading-snug text-muted">
              {afqt === null
                ? `Answer at least ${AFQT_MIN_ANSWERS} questions in each AFQT subject to see this.`
                : "Your practice accuracy with the verbal subjects counted double, the way the AFQT weights them. It is not an official percentile."}
            </p>
          </div>
          <ul className="mt-5 space-y-3.5">
            {afqtSubjects.map((subject) => {
              const t = subjectTally(subject.id, progress);
              const acc = accuracy(t);
              return (
                <li key={subject.id}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                    <span>
                      <span className="mr-2 font-mono text-xs text-accent">{subject.code}</span>
                      {subject.name}
                    </span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {acc === null ? "no answers yet" : `${acc}%`}
                    </span>
                  </div>
                  <ProgressBar
                    value={acc ?? 0}
                    max={100}
                    tone="accent"
                    label={`${subject.name} accuracy`}
                  />
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card flex min-w-0 flex-col p-5 sm:p-6">
          <p className="label">What to do next</p>
          <ul className="mt-3 flex-1 divide-y divide-line">
            {nextLesson ? (
              <NextStep
                href={`/study/${nextLesson.id}`}
                kicker={`Lesson · ${getSubject(nextLesson.subject)?.code}`}
                title={nextLesson.title}
              />
            ) : null}
            {weak.map((entry) => (
              <NextStep
                key={`${entry.subject}:${entry.topic}`}
                href={`/practice/${entry.subject}?topic=${encodeURIComponent(entry.topic)}`}
                kicker={`Weak spot · ${accuracy(entry.tally)}% · ${getSubject(entry.subject)?.code}`}
                title={`Practice ${entry.topic}`}
              />
            ))}
            {weak.length === 0 ? (
              <NextStep href="/practice/afqt" kicker="Practice" title="10 mixed AFQT questions" />
            ) : null}
            <NextStep href="/test" kicker="Timed" title="Take a practice test" />
          </ul>
        </section>
      </div>

      <section className="mt-10">
        <h2 className="display text-2xl">Subjects</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject) => {
            const t = subjectTally(subject.id, progress);
            const acc = accuracy(t);
            const lessons = lessonsBySubject[subject.id];
            const done = lessons.filter((lesson) => progress.lessons[lesson.id]).length;
            return (
              <li key={subject.id} className="card flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <CodeTag subject={subject} />
                  {subject.afqt ? <AfqtBadge /> : null}
                </div>
                <h3 className="mt-3 leading-snug font-semibold">{subject.name}</h3>
                <p className="mt-1 font-mono text-xs text-muted tabular-nums">
                  {acc === null ? "Not started" : `${acc}% accuracy`} · {done}/{lessons.length}{" "}
                  lessons
                </p>
                <div className="mt-3">
                  <ProgressBar
                    value={t.mastered}
                    max={t.total}
                    label={`${subject.name} questions answered correctly`}
                  />
                  <p className="mt-1.5 text-xs text-muted tabular-nums">
                    {t.mastered} of {t.total} questions right
                  </p>
                </div>
                <div className="mt-4 flex gap-2 border-t border-line pt-3">
                  <Link href={`/study#${subject.id}`} className="btn btn-ghost btn-sm flex-1">
                    Study
                  </Link>
                  <Link href={`/practice/${subject.id}`} className="btn btn-primary btn-sm flex-1">
                    Practice
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {!isNew ? (
        <section className="mt-12 border-t border-line pt-6">
          {confirmingReset ? (
            <div role="alertdialog" aria-label="Reset progress" className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-medium">
                Erase all saved answers, lessons, flashcards, and test attempts on this device?
              </p>
              <button
                className="btn btn-sm bg-bad text-surface"
                onClick={() => {
                  resetProgress();
                  setConfirmingReset(false);
                }}
              >
                Erase everything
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
              Reset progress on this device
            </button>
          )}
        </section>
      ) : null}
    </div>
  );
}

function NextStep({ href, kicker, title }: { href: string; kicker: string; title: string }) {
  return (
    <li>
      <Link href={href} className="group flex items-center justify-between gap-4 py-3">
        <span className="min-w-0">
          <span className="label block">{kicker}</span>
          <span className="mt-0.5 block truncate font-medium">{title}</span>
        </span>
        <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </li>
  );
}
