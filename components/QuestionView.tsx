import type { QuizItem } from "@/lib/quiz";

const LETTERS = ["A", "B", "C", "D"];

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

  return (
    <div>
      {question.passage ? (
        <blockquote className="mb-5 border-l-2 border-accent bg-sunken/60 px-4 py-3 text-[1.0625rem] leading-relaxed">
          {question.passage}
        </blockquote>
      ) : null}

      <h2 className="text-xl leading-snug font-semibold sm:text-[1.375rem]">{question.question}</h2>

      <ol className="mt-5 space-y-2.5">
        {order.map((choiceIndex, position) => {
          const isSelected = selected === choiceIndex;
          const isCorrect = question.answer === choiceIndex;

          let tone = "border-line bg-surface hover:border-ink";
          let marker = "border-line text-muted";
          let status = "";
          if (reveal && isCorrect) {
            tone = "border-good bg-good-bg";
            marker = "border-good bg-good text-surface";
            status = "Correct answer";
          } else if (reveal && isSelected) {
            tone = "border-bad bg-bad-bg";
            marker = "border-bad bg-bad text-surface";
            status = "Your answer";
          } else if (reveal) {
            tone = "border-line bg-surface opacity-60";
          } else if (isSelected) {
            tone = "border-brand bg-brand/8";
            marker = "border-brand bg-brand text-brand-ink";
          }

          return (
            <li key={choiceIndex}>
              <button
                type="button"
                disabled={reveal || !onSelect}
                aria-pressed={isSelected}
                onClick={() => onSelect?.(choiceIndex)}
                className={`flex w-full items-center gap-3 rounded-md border px-3 py-3 text-left transition-colors disabled:cursor-default ${tone}`}
              >
                <span
                  aria-hidden
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border font-mono text-xs font-medium ${marker}`}
                >
                  {LETTERS[position]}
                </span>
                <span className="flex-1 leading-snug">{question.choices[choiceIndex]}</span>
                {status ? (
                  <span
                    className={`shrink-0 font-mono text-[0.625rem] tracking-widest uppercase ${
                      isCorrect ? "text-good" : "text-bad"
                    }`}
                  >
                    {status}
                  </span>
                ) : null}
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
