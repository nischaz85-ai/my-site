import type { Metadata } from "next";
import { PracticeIndex } from "@/components/PracticeIndex";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader label="Untimed" title="Practice questions">
        Every question comes with an explanation. Rounds start with questions you haven&apos;t seen
        or got wrong last time.
      </PageHeader>
      <PracticeIndex />
    </div>
  );
}
