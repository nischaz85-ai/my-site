import type { Lesson, LessonBlock } from "@/lib/types";
import { FigureView } from "./QuestionView";

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "p":
      return <p className="leading-relaxed">{block.text}</p>;

    case "list":
      return (
        <ul className="space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span aria-hidden className="mt-[0.7em] h-1 w-3 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-[0.9375rem]">
            <thead>
              <tr className="border-b border-line bg-sunken/60">
                {block.headers.map((header, i) => (
                  <th key={i} className="label px-3.5 py-2.5 font-normal whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line last:border-0">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`px-3.5 py-2.5 align-top leading-snug ${c === 0 ? "font-medium" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "formula":
      return (
        <div className="rounded-md border border-line bg-sunken/60 px-4 py-3.5">
          <p className="label">{block.label}</p>
          <p className="mt-1.5 font-mono text-lg font-medium">{block.formula}</p>
          {block.note ? <p className="mt-1.5 text-sm text-muted">{block.note}</p> : null}
        </div>
      );

    case "example":
      return (
        <div className="card p-4 sm:p-5">
          <p className="label text-accent">{block.title ?? "Worked example"}</p>
          <p className="mt-2 leading-relaxed font-medium">{block.problem}</p>
          <ol className="mt-3 space-y-2">
            {block.steps.map((step, i) => (
              <li key={i} className="flex gap-3 leading-relaxed">
                <span className="mt-0.5 font-mono text-xs text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 border-t border-line pt-3">
            <span className="label mr-2">Answer</span>
            <span className="font-semibold">{block.answer}</span>
          </p>
        </div>
      );

    case "figure":
      return (
        <figure className="card p-3 sm:p-4">
          <FigureView figure={block.figure} />
          {block.caption ? (
            <figcaption className="mt-2 text-center text-sm text-muted">{block.caption}</figcaption>
          ) : null}
        </figure>
      );

    case "tip":
      return (
        <aside className="border-l-2 border-accent py-1 pl-4">
          <p className="label text-accent">Test tip</p>
          <p className="mt-1 leading-relaxed">{block.text}</p>
        </aside>
      );
  }
}

export function LessonContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="text-[1.0625rem]">
      {lesson.sections.map((section, i) => (
        <section key={i} className="mt-10 first:mt-0">
          <h2 className="display text-2xl sm:text-[1.75rem]">{section.heading}</h2>
          <div className="mt-4 space-y-4">
            {section.blocks.map((block, b) => (
              <Block key={b} block={block} />
            ))}
          </div>
        </section>
      ))}

      <section className="mt-10 rounded-md bg-brand p-5 text-brand-ink sm:p-6">
        <h2 className="display text-2xl">Key points</h2>
        <ul className="mt-3 space-y-2">
          {lesson.keyPoints.map((point, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span aria-hidden className="font-mono text-sm opacity-70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
