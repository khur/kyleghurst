import { sideProjects } from "@/data/side-projects";

export default function SideProjects() {
  return (
    <section className="py-16 md:py-20 hairline-t">
      <h2 className="sr-only">Side projects</h2>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex items-baseline justify-between">
          <p className="font-mono text-xs text-[var(--color-fg-muted)]">
            // side projects
          </p>
          <p className="hidden font-mono text-xs text-[var(--color-fg-muted)] sm:block">
            small · fun · mostly live
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {sideProjects.map((p) => {
            const body = (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[var(--color-fg)]">
                    {p.name}
                  </span>
                  {p.url && (
                    <span
                      aria-hidden
                      className="font-mono text-[10px] text-[var(--color-fg-muted)] transition-colors group-hover:text-[var(--color-accent)]"
                    >
                      ↗
                    </span>
                  )}
                </div>
                <span className="text-xs leading-relaxed text-[var(--color-fg-muted)]">
                  {p.tagline}
                </span>
              </>
            );
            const base = "group flex flex-col gap-2 rounded-sm hairline px-4 py-4";
            return p.url ? (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${base} transition-colors hover:border-[var(--color-accent)]`}
              >
                {body}
              </a>
            ) : (
              <div key={p.name} className={base}>
                {body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
