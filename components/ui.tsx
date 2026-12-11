import type { Subject } from "@/lib/types";

/** Page title block: small label, big heading, optional intro line. */
export function PageHeader({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8">
      <p className="label">{label}</p>
      <h1 className="display mt-2 text-4xl sm:text-5xl">{title}</h1>
      {children ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{children}</p>
      ) : null}
    </header>
  );
}

/** The two-letter subtest code in a square tag, e.g. [AR]. */
export function CodeTag({ subject, size = "md" }: { subject: Subject; size?: "sm" | "md" }) {
  const box = size === "sm" ? "h-7 w-7 text-[0.6875rem]" : "h-10 w-10 text-sm";
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-sm border border-ink/70 font-mono font-medium ${box}`}
    >
      {subject.code}
    </span>
  );
}

export function AfqtBadge() {
  return (
    <span
      className="rounded-sm bg-accent/12 px-1.5 py-0.5 font-mono text-[0.625rem] font-medium tracking-widest text-accent"
      title="Counts toward the AFQT score"
    >
      AFQT
    </span>
  );
}

export function ProgressBar({
  value,
  max,
  tone = "brand",
  label,
}: {
  value: number;
  max: number;
  tone?: "brand" | "accent" | "good";
  label?: string;
}) {
  const width = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const fill = tone === "accent" ? "bg-accent" : tone === "good" ? "bg-good" : "bg-brand";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-1.5 w-full overflow-hidden rounded-full bg-sunken"
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${fill}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function Stat({
  label,
  value,
  detail,
}: {
  label: string;
  value: React.ReactNode;
  detail?: React.ReactNode;
}) {
  return (
    <div className="card p-4">
      <p className="label">{label}</p>
      <p className="display mt-2 text-4xl tabular-nums">{value}</p>
      {detail ? <p className="mt-1 text-sm text-muted">{detail}</p> : null}
    </div>
  );
}

/** Segmented choice control (radio group styled as buttons). */
export function Segmented<T extends string | number>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string; disabled?: boolean }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="label mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={String(option.value)}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={option.disabled}
              onClick={() => onChange(option.value)}
              className={`min-h-10 rounded-sm border px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                selected
                  ? "border-brand bg-brand text-brand-ink"
                  : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
