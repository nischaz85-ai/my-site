import type { Lesson, SubjectId } from "@/lib/types";
import { lessons as ao } from "./ao";
import { lessons as ar } from "./ar";
import { lessons as as_ } from "./as";
import { lessons as ei } from "./ei";
import { lessons as gs } from "./gs";
import { lessons as mc } from "./mc";
import { lessons as mk } from "./mk";
import { lessons as pc } from "./pc";
import { lessons as wk } from "./wk";

export const lessonsBySubject: Record<SubjectId, Lesson[]> = {
  ar,
  wk,
  pc,
  mk,
  gs,
  ei,
  as: as_,
  mc,
  ao,
};

/** Every lesson, in study order. */
export const allLessons: Lesson[] = Object.values(lessonsBySubject).flat();

export function getLesson(id: string): Lesson | undefined {
  return allLessons.find((lesson) => lesson.id === id);
}
