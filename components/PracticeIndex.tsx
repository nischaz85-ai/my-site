"use client";

import Link from "next/link";
import { allQuestions, afqtQuestions, questionsBySubject } from "@/data/questions";
import { subjects } from "@/data/subjects";
import { useProgress } from "@/lib/progress";
import { missedQuestions } from "@/lib/quiz";
import { accuracy, subjectTally, tally } from "@/lib/stats";
import { AfqtBadge, CodeTag, ProgressBar } from "./ui";

export function PracticeIndex() {
  const progress = useProgress();
  const missed = missedQuestions(allQuestions, progress).length;

  const mixes = [
    {
      href: "/practice/afqt",
      kicker: "Mixed",
      title: "AFQT mix",
      detail: `${afqtQuestions.length} questions from the four AFQT subjects`,
    },
    {
      href: "/practice/all",
      kicker: "Mixed",
      title: "All subjects",
      detail: `${allQuestions.length} questions from every section`,
    },
    {
      href: "/practice/all?focus=missed",
      kicker: "Review",
      title: "Missed questions",
      detail:
        missed === 0
          ? "Questions you get wrong collect here"
          : `${missed} ${missed === 1 ? "question" : "questions"} to get right`,
    },
  ];

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-3">
        {mixes.map((mix) => (
          <li key={mix.href}>
            <Link
              href={mix.href}
              className="card flex h-full flex-col p-4 transition-colors hover:border-ink"
            >
              <span className="label">{mix.kicker}</span>
              <span className="display mt-2 text-2xl">{mix.title}</span>
              <span className="mt-1 text-sm text-muted">{mix.detail}</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="display mt-10 text-2xl">By subject</h2>
      <ul className="mt-4 space-y-3">
        {subjects.map((subject) => {
          const pool = questionsBySubject[subject.id];
          const t = subjectTally(subject.id, progress);
          const acc = accuracy(t);
          return (
            <li key={subject.id} className="card p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <CodeTag subject={subject} />
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2 font-semibold">
                    {subject.name}
                    {subject.afqt ? <AfqtBadge /> : null}
                  </h3>
                  <p className="font-mono text-xs text-muted tabular-nums">
                    {pool.length} questions · {acc === null ? "not started" : `${acc}% accuracy`}
                  </p>
                </div>
                <Link href={`/practice/${subject.id}`} className="btn btn-primary btn-sm">
                  Practice
                </Link>
              </div>

              <div className="mt-3">
                <ProgressBar
                  value={t.mastered}
                  max={t.total}
                  label={`${subject.name} questions answered correctly`}
                />
              </div>

              <ul className="mt-3 flex flex-wrap gap-2">
                {subject.topics.map((topic) => {
                  const topicTally = tally(
                    pool.filter((q) => q.topic === topic),
                    progress,
                  );
                  return (
                    <li key={topic}>
                      <Link
                        href={`/practice/${subject.id}?topic=${encodeURIComponent(topic)}`}
                        className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-line px-2.5 text-sm transition-colors hover:border-ink"
                      >
                        {topic}
                        <span className="font-mono text-[0.6875rem] text-muted tabular-nums">
                          {topicTally.mastered}/{topicTally.total}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
