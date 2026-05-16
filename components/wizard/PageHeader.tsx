"use client";

interface Props {
  step: string;
  eyebrow: string;
  title: string;
  description?: string;
  summary?: React.ReactNode;
}

export function PageHeader({ step, eyebrow, title, description, summary }: Props) {
  return (
    <header className="mb-12">
      <div className="flex items-baseline justify-between gap-6 flex-wrap">
        <div>
          <div className="font-mono text-[10px] tracking-mono text-accent-primary uppercase">
            Step {step} · {eyebrow}
          </div>
          <h1
            className="mt-3 font-serif font-bold text-ink-primary leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(36px, 5vw, 60px)" }}
          >
            {title}
          </h1>
        </div>
        {summary}
      </div>
      {description && (
        <p className="mt-4 text-ink-secondary text-base leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </header>
  );
}
