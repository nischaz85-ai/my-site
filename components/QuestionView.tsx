import type { QuizItem } from "@/lib/quiz";
import type { Figure } from "@/lib/types";

const LETTERS = ["A", "B", "C", "D"];

/**
 * A question diagram. The SVG comes from the repository's own data files
 * (validated by `npm run check:data`), never from user input.
 */
export function FigureView({ figure, className = "" }: { figure: Figure; className?: string }) {
  return (
    <div
      role="img"
      aria-label={figure.alt}
      className={`figure ${className}`}
      dangerouslySetInnerHTML={{ __html: figure.svg }}
    />
  );
}

type ChoiceState = "idle" | "selected" | "correct" | "wrong" | "dimmed";

function choiceState(reveal: boolean, isSelected: boolean, isCorrect: boolean): ChoiceState {
  if (reveal && isCorrect) return "correct";
  if (reveal && isSelected) return "wrong";
  if (reveal) return "dimmed";
  return isSelected ? "selected" : "idle";
}

const TONE: Record<ChoiceState, string> = {
  idle: "border-line bg-surface hover:border-ink",
  selected: "border-brand bg-brand/8",
  correct: "border-good bg-good-bg",
  wrong: "border-bad bg-bad-bg",
  dimmed: "border-line bg-surface opacity-60",
};

const MARKER: Record<ChoiceState, string> = {
  idle: "border-line text-muted",
  selected: "border-brand bg-brand text-brand-ink",
  correct: "border-good bg-good text-surface",
  wrong: "border-bad bg-bad text-surface",
  dimmed: "border-line text-muted",
};

/**
 * One multiple-choice question.
 *
 * `selected` is the chosen index into the question's original `choices`.
 * With `reveal`, the right answer is marked and a wrong pick is flagged.
 */
export function QuestionView({
  item,
  selected,
  reveal,
  onSelect,
}: {
  item: QuizItem;
  selected: number | null;
  reveal: boolean;
  onSelect?: (choiceIndex: number) => void;
}) {
  const { question, order } = item;
  const pictures = question.choiceFigures;

  return (
    <div>
      {question.passage ? (
        <blockquote className="mb-5 border-l-2 border-accent bg-sunken/60 px-4 py-3 text-[1.0625rem] leading-relaxed">
          {question.passage}
        </blockquote>
      ) : null}

      {question.figure ? (
        <FigureView
          figure={question.figure}
          className="mb-5 rounded-md border border-line bg-surface p-3 sm:p-4"
        />
      ) : null}

      <h2 className="text-xl leading-snug font-semibold sm:text-[1.375rem]">{question.question}</h2>

      <ol className={pictures ? "mt-5 grid grid-cols-2 gap-2.5" : "mt-5 space-y-2.5"}>
        {order.map((choiceIndex, position) => {
          const isSelected = selected === choiceIndex;
          const isCorrect = question.answer === choiceIndex;
          const state = choiceState(reveal, isSelected, isCorrect);
          const status = state === "correct" ? "Correct answer" : state === "wrong" ? "Your answer" : "";
          const marker = (
            <span
              aria-hidden
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border font-mono text-xs font-medium ${MARKER[state]}`}
            >
              {LETTERS[position]}
            </span>
          );
          const statusLabel = status ? (
            <span
              className={`shrink-0 font-mono text-[0.625rem] tracking-widest uppercase ${
                isCorrect ? "text-good" : "text-bad"
              }`}
            >
              {status}
            </span>
          ) : null;

          return (
            <li key={choiceIndex}>
              <button
                type="button"
                disabled={reveal || !onSelect}
                aria-pressed={isSelected}
                aria-label={pictures ? `Choice ${LETTERS[position]}` : undefined}
                onClick={() => onSelect?.(choiceIndex)}
                className={`w-full rounded-md border text-left transition-colors disabled:cursor-default ${TONE[state]} ${
                  pictures ? "flex h-full flex-col p-2.5" : "flex items-center gap-3 px-3 py-3"
                }`}
              >
                {pictures ? (
                  <>
                    <span className="flex min-h-7 items-center justify-between gap-2">
                      {marker}
                      {statusLabel}
                    </span>
                    <FigureView figure={pictures[choiceIndex]} className="mt-1" />
                  </>
                ) : (
                  <>
                    {marker}
                    <span className="flex-1 leading-snug">{question.choices[choiceIndex]}</span>
                    {statusLabel}
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Explanation({ text, correct }: { text: string; correct: boolean | null }) {
  return (
    <div className="mt-5 rounded-md border border-line bg-surface p-4">
      <p className={`label ${correct === null ? "" : correct ? "text-good" : "text-bad"}`}>
        {correct === null ? "Not answered" : correct ? "Correct" : "Not quite"}
      </p>
      <p className="mt-1.5 leading-relaxed">{text}</p>
    </div>
  );
}
