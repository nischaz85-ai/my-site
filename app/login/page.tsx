import type { Metadata } from "next";
import { subjects } from "@/data/subjects";
import { safeNextPath } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl items-center gap-10 px-5 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
      <section>
        <p className="label">Armed Services Vocational Aptitude Battery</p>
        <h1 className="display mt-3 text-6xl sm:text-7xl">
          ASVAB
          <span className="text-accent"> Prep</span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          Study guides, practice questions with explanations, vocabulary flashcards, and timed
          practice tests for every section.
        </p>

        <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-6 border-t border-line">
          {subjects.map((subject) => (
            <li
              key={subject.id}
              className="flex items-baseline gap-3 border-b border-line py-2.5 text-sm"
            >
              <span className="font-mono text-xs font-medium text-accent">{subject.code}</span>
              <span>{subject.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-6 sm:p-8">
        <p className="label">Sign in</p>
        <h2 className="display mt-2 text-3xl">Shared login</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Everyone uses the same username and password. Your progress is saved on this device.
        </p>
        <LoginForm next={safeNextPath(next)} />
      </section>
    </main>
  );
}
