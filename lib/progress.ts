"use client";

import { useSyncExternalStore } from "react";
import type { SubjectId } from "@/lib/types";

/**
 * All study progress lives in this browser's localStorage. There are no user
 * accounts, so nothing is sent to a server.
 */

const STORAGE_KEY = "asvab-prep:progress:v1";
const MAX_TESTS = 50;

export type QuestionStat = {
  /** Times answered. */
  seen: number;
  /** Times answered correctly. */
  correct: number;
  /** Whether the most recent answer was correct. */
  last: boolean;
  /** Timestamp of the most recent answer. */
  at: number;
};

export type TestSectionResult = {
  subject: SubjectId;
  correct: number;
  total: number;
  seconds: number;
};

export type TestRecord = {
  id: string;
  label: string;
  at: number;
  sections: TestSectionResult[];
};

export type CardStatus = "known" | "learning";

export type Progress = {
  questions: Record<string, QuestionStat>;
  /** Lesson id → timestamp completed. */
  lessons: Record<string, number>;
  /** Vocabulary word → status. */
  cards: Record<string, CardStatus>;
  /** Most recent first. */
  tests: TestRecord[];
};

const EMPTY: Progress = { questions: {}, lessons: {}, cards: {}, tests: [] };

let cache: Progress | null = null;
const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function load(): Progress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const data: unknown = JSON.parse(raw);
    if (!isRecord(data)) return EMPTY;
    return {
      questions: isRecord(data.questions) ? (data.questions as Progress["questions"]) : {},
      lessons: isRecord(data.lessons) ? (data.lessons as Progress["lessons"]) : {},
      cards: isRecord(data.cards) ? (data.cards as Progress["cards"]) : {},
      tests: Array.isArray(data.tests) ? (data.tests as TestRecord[]) : [],
    };
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): Progress {
  cache ??= load();
  return cache;
}

function getServerSnapshot(): Progress {
  return EMPTY;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function update(change: (current: Progress) => Progress) {
  const next = change(getSnapshot());
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): keep working from memory.
  }
  listeners.forEach((listener) => listener());
}

/** Live view of saved progress. Empty during server render and hydration. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const noopSubscribe = () => () => {};

/** False on the server and during hydration, true afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export function recordAnswers(answers: { id: string; correct: boolean }[]) {
  if (answers.length === 0) return;
  update((current) => {
    const questions = { ...current.questions };
    const at = Date.now();
    for (const { id, correct } of answers) {
      const previous = questions[id];
      questions[id] = {
        seen: (previous?.seen ?? 0) + 1,
        correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
        last: correct,
        at,
      };
    }
    return { ...current, questions };
  });
}

export function recordAnswer(id: string, correct: boolean) {
  recordAnswers([{ id, correct }]);
}

export function setLessonComplete(lessonId: string, complete: boolean) {
  update((current) => {
    const lessons = { ...current.lessons };
    if (complete) lessons[lessonId] = Date.now();
    else delete lessons[lessonId];
    return { ...current, lessons };
  });
}

export function setCardStatus(word: string, status: CardStatus | null) {
  update((current) => {
    const cards = { ...current.cards };
    if (status) cards[word] = status;
    else delete cards[word];
    return { ...current, cards };
  });
}

export function addTestRecord(record: TestRecord) {
  update((current) => ({
    ...current,
    tests: [record, ...current.tests].slice(0, MAX_TESTS),
  }));
}

export function resetProgress() {
  update(() => EMPTY);
}

/** Forget answers for the given questions, or for every question if no ids are given. */
export function resetQuestionStats(ids?: readonly string[]) {
  update((current) => {
    if (!ids) return { ...current, questions: {} };
    const questions = { ...current.questions };
    for (const id of ids) delete questions[id];
    return { ...current, questions };
  });
}

export function resetTests() {
  update((current) => ({ ...current, tests: [] }));
}

export function resetCards() {
  update((current) => ({ ...current, cards: {} }));
}

export function resetLessons() {
  update((current) => ({ ...current, lessons: {} }));
}
