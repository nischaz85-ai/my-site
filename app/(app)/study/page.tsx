import type { Metadata } from "next";
import { StudyIndex } from "@/components/StudyIndex";
import { PageHeader } from "@/components/ui";
import { allLessons } from "@/data/lessons";

export const metadata: Metadata = { title: "Study" };

export default function StudyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader label="Study guide" title="Lessons">
        {allLessons.length} short lessons covering what each section tests. Read one, then practice
        that topic while it&apos;s fresh.
      </PageHeader>
      <StudyIndex />
    </div>
  );
}
