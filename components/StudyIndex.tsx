"use client";

import Link from "next/link";
import { lessonsBySubject } from "@/data/lessons";
import { subjects } from "@/data/subjects";
import { useProgress } from "@/lib/progress";
import { AfqtBadge, CodeTag } from "./ui";

export function StudyIndex() {
  const progress = useProgress();

  return (
    <div className="space-y-10">
      {subjects.map((subject) => {
        const lessons = lessonsBySubject[subject.id];
        const done = lessons.filter((lesson) => progress.lessons[lesson.id]).length;
        return (
          <section key={subject.id} id={subject.id} className="scroll-mt-20">
            <div className="flex items-center gap-3">
              <CodeTag subject={subject} />
              <div className="min-w-0 flex-1">
                <h2 className="display flex items-center gap-2.5 text-2xl">
                  {subject.name}
                  {subject.afqt ? <AfqtBadge /> : null}
                </h2>
                <p className="text-sm text-muted">{subject.blurb}</p>
              </div>
              <p className="label shrink-0 tabular-nums">
                {done}/{lessons.length} done
              </p>
            </div>

            <ol className="card mt-4 divide-y divide-line">
              {lessons.map((lesson, i) => {
                const complete = Boolean(progress.lessons[lesson.id]);
                return (
                  <li key={lesson.id}>
                    <Link
                      href={`/study/${lesson.id}`}
                      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-sunken/50"
                    >
                      <span
                        aria-hidden
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[0.6875rem] ${
                          complete
                            ? "border-good bg-good text-surface"
                            : "border-line text-muted"
                        }`}
                      >
                        {complete ? "✓" : i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">
                          {lesson.title}
                          {complete ? <span className="sr-only"> (completed)</span> : null}
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted">
                          {lesson.summary}
                        </span>
                      </span>
                      <span className="hidden shrink-0 font-mono text-xs text-muted sm:block">
                        {lesson.minutes} min
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>

            <Link
              href={`/practice/${subject.id}`}
              className="mt-3 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Practice {subject.name} questions →
            </Link>
          </section>
        );
      })}
    </div>
  );
}
