import { achievements } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title="Proof, not promises"
      intro="A few markers along the way that I'm genuinely proud of."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 90}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-accent)]/40">
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--color-accent)]/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <span className="inline-flex items-center rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
                {a.metric}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--color-fg)]">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {a.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
