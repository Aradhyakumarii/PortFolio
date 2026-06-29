import { aiVision } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function AIVision() {
  return (
    <Section
      id="vision"
      eyebrow="AI Interests & Future Vision"
      title={aiVision.heading}
      intro={aiVision.intro}
    >
      <div className="grid gap-5 md:grid-cols-3">
        {aiVision.points.map((point, i) => (
          <Reveal key={point.title} delay={i * 90}>
            <div className="relative h-full rounded-2xl border border-[var(--color-border)] bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-bg)] p-6">
              <span className="text-sm font-bold text-[var(--color-accent)]">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[var(--color-fg)]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {point.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
