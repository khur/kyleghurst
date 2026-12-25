import { aiPractices } from "@/data/ai-practices";

export default function Ai() {
  return (
    <section id="ai" className="py-20 md:py-28 hairline-t">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[var(--color-fg-muted)]">
              /ai
            </p>
            <h2 className="mt-2 text-2xl text-[var(--color-fg)] md:text-3xl">
              How I build with AI.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-fg-dim)]">
              Patterns I run in production, each one taken from a project
              below. The common thread: models do the drafting and the
              legwork, deterministic code holds the truth, and a person makes
              the call.
            </p>
          </div>
          <p className="hidden shrink-0 font-mono text-xs text-[var(--color-fg-muted)] sm:block">
            in production · daily
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-sm hairline bg-[var(--color-border)] md:grid-cols-2 lg:grid-cols-3">
          {aiPractices.map((p, i) => (
            <li
              key={p.title}
              className="flex flex-col gap-3 bg-[var(--color-bg)] p-6 md:p-8"
            >
              <span className="font-mono text-xs text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg text-[var(--color-fg)]">{p.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--color-fg-dim)]">
                {p.body}
              </p>
              <p className="mt-auto pt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                seen in · {p.seenIn}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
