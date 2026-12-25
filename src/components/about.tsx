export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <h2 className="sr-only">About</h2>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[180px_1fr] md:gap-16">
          <div>
            <p className="font-mono text-xs text-[var(--color-fg-muted)]">
              /about
            </p>
            <dl className="mt-6 space-y-3 font-mono text-xs text-[var(--color-fg-muted)]">
              <div>
                <dt className="text-[var(--color-fg-muted)]">location</dt>
                <dd className="text-[var(--color-fg-dim)]">sandy, ut</dd>
              </div>
              <div>
                <dt className="text-[var(--color-fg-muted)]">languages</dt>
                <dd className="text-[var(--color-fg-dim)]">english · svenska</dd>
              </div>
              <div>
                <dt className="text-[var(--color-fg-muted)]">focus</dt>
                <dd className="text-[var(--color-fg-dim)]">ai-native fullstack</dd>
              </div>
            </dl>
          </div>

          <div className="max-w-2xl">
            <p className="text-xl leading-relaxed text-[var(--color-fg)] md:text-2xl">
              I build products end-to-end — mobile, web, data, and the AI
              in the middle — and I build the agent workflows that let one
              engineer cover that much ground. At Pique that means a
              cataloguing pipeline where models identify a piece of clothing,
              describe it, and clean up its photos. On my own time it means
              a couple dozen shipped products, from an iOS app with 20,000
              monthly users to a finance tool whose data never leaves the
              machine.
            </p>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-fg-dim)]">
              I've led distributed teams, owned a post-acquisition platform
              merger, and mentored engineers through real launches. Before
              software, I pitched professionally in the Los Angeles Angels
              organization; four seasons of pro sport taught me preparation
              and how to keep going after a bad outing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
