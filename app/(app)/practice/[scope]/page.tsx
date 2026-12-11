import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeSession, type PracticeScope } from "@/components/PracticeSession";
import { getSubject, isSubjectId } from "@/data/subjects";

type Props = {
  params: Promise<{ scope: string }>;
  searchParams: Promise<{ topic?: string; focus?: string }>;
};

function parseScope(value: string): PracticeScope | null {
  if (value === "afqt" || value === "all") return value;
  return isSubjectId(value) ? value : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { scope } = await params;
  const name = scope === "afqt" ? "AFQT mix" : scope === "all" ? "All subjects" : getSubject(scope)?.name;
  return { title: name ? `Practice · ${name}` : "Practice" };
}

export default async function PracticeScopePage({ params, searchParams }: Props) {
  const scope = parseScope((await params).scope);
  if (!scope) notFound();
  const { topic, focus } = await searchParams;

  return (
    <PracticeSession
      // Remount when the link target changes so the setup form picks up the new topic.
      key={`${scope}:${topic ?? ""}:${focus ?? ""}`}
      scope={scope}
      initialTopic={topic}
      initialFocus={focus === "missed" ? "missed" : "smart"}
    />
  );
}
