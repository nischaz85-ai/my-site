"use client";

import Link from "next/link";
import { setLessonComplete, useProgress } from "@/lib/progress";

/** Mark-complete toggle plus the links that follow a lesson. */
export function LessonActions({
  lessonId,
  practiceHref,
  topic,
  next,
}: {
  lessonId: string;
  practiceHref: string;
  topic: string;
  next: { href: string; title: string } | null;
}) {
  const progress = useProgress();
  const done = Boolean(progress.lessons[lessonId]);

  return (
    <div className="mt-8 border-t border-line pt-6">
      <div className="flex flex-wrap gap-3">
        <button
          className={done ? "btn btn-ghost" : "btn btn-primary"}
          aria-pressed={done}
          onClick={() => setLessonComplete(lessonId, !done)}
        >
          {done ? "✓ Completed" : "Mark lesson complete"}
        </button>
        <Link className={done ? "btn btn-primary" : "btn btn-ghost"} href={practiceHref}>
          Practice {topic}
        </Link>
      </div>
      {next ? (
        <Link
          href={next.href}
          className="group mt-6 flex items-center justify-between gap-4 rounded-md border border-line p-4 transition-colors hover:border-ink"
        >
          <span>
            <span className="label block">Next lesson</span>
            <span className="mt-1 block font-medium">{next.title}</span>
          </span>
          <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      ) : null}
    </div>
  );
}
