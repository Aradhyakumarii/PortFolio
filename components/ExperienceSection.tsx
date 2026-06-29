import { experiences } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Engineering in the real world"
      intro="Two internships across very different engineering cultures — measured by what shipped and what changed, not by what was assigned."
    >
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 100}>
            <article className="group relative grid gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-accent)]/40 md:grid-cols-[220px_1fr] md:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface-2)] text-base font-bold text-[var(--color-fg)]">
                    {exp.company[0]}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-fg)]">
                      {exp.company}
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      {exp.period}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm font-medium text-[var(--color-accent)]">
                  {exp.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {exp.summary}
                </p>
              </div>

              <div>
                <ul className="space-y-3">
                  {exp.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--color-fg)]/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--color-accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1 text-xs text-[var(--color-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
