import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonActions } from "@/components/LessonActions";
import { LessonContent } from "@/components/LessonContent";
import { allLessons, getLesson } from "@/data/lessons";
import { getSubject } from "@/data/subjects";

type Props = { params: Promise<{ lesson: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allLessons.map((lesson) => ({ lesson: lesson.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson((await params).lesson);
  return { title: lesson?.title ?? "Lesson" };
}

export default async function LessonPage({ params }: Props) {
  const lesson = getLesson((await params).lesson);
  if (!lesson) notFound();

  const subject = getSubject(lesson.subject)!;
  const next = allLessons[allLessons.indexOf(lesson) + 1];

  return (
    <article className="mx-auto max-w-2xl">
      <nav aria-label="Breadcrumb" className="label mb-6">
        <Link href={`/study#${subject.id}`} className="underline-offset-4 hover:text-ink hover:underline">
          ← {subject.name}
        </Link>
      </nav>

      <header className="mb-8 border-b border-line pb-6">
        <p className="label">
          {subject.code} · {lesson.topic} · {lesson.minutes} min read
        </p>
        <h1 className="display mt-2 text-4xl sm:text-5xl">{lesson.title}</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">{lesson.summary}</p>
      </header>

      <LessonContent lesson={lesson} />

      <LessonActions
        lessonId={lesson.id}
        topic={lesson.topic}
        practiceHref={`/practice/${subject.id}?topic=${encodeURIComponent(lesson.topic)}`}
        next={next ? { href: `/study/${next.id}`, title: next.title } : null}
      />
    </article>
  );
}
