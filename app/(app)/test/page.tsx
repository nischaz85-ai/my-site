import type { Metadata } from "next";
import { TestRunner } from "@/components/test/TestRunner";

export const metadata: Metadata = { title: "Practice tests" };

export default function TestPage() {
  return <TestRunner />;
}
