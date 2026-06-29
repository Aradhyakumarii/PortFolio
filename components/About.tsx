import { about, journey } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Where the abstraction leaks">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal>
            <p className="text-xl font-medium leading-relaxed text-[var(--color-fg)]">
              {about.intro}
            </p>
          </Reveal>
          <div className="mt-6 space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="leading-relaxed text-[var(--color-muted)]">{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-accent)]/40">
                  <h3 className="text-sm font-semibold text-[var(--color-fg)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Journey timeline */}
        <Reveal delay={120}>
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              The journey
            </h3>
            <ol className="mt-6 space-y-6">
              {journey.map((step, i) => (
                <li key={step.title} className="relative pl-7">
                  <span className="absolute left-0 top-1.5 flex h-3 w-3 items-center justify-center">
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)]" />
                  </span>
                  {i < journey.length - 1 && (
                    <span className="absolute left-[5px] top-5 h-[calc(100%+0.5rem)] w-px bg-[var(--color-border)]" />
                  )}
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                    {step.year}
                  </span>
                  <h4 className="mt-0.5 text-sm font-semibold text-[var(--color-fg)]">
                    {step.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
