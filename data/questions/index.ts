import type { Question, SubjectId } from "@/lib/types";
import { questions as ao } from "./ao";
import { questions as ar } from "./ar";
import { questions as as_ } from "./as";
import { questions as ei } from "./ei";
import { questions as gs } from "./gs";
import { questions as mc } from "./mc";
import { questions as mk } from "./mk";
import { questions as pc } from "./pc";
import { questions as wk } from "./wk";

export const questionsBySubject: Record<SubjectId, Question[]> = {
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

export const allQuestions: Question[] = Object.values(questionsBySubject).flat();

export const afqtQuestions: Question[] = [...ar, ...wk, ...pc, ...mk];
