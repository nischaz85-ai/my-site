import type { Metadata } from "next";
import { Flashcards } from "@/components/Flashcards";

export const metadata: Metadata = { title: "Flashcards" };

export default function FlashcardsPage() {
  return <Flashcards />;
}
