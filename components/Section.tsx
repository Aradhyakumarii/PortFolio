import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-32 ${className}`}
    >
      <Reveal>
        <div className="mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
            <span className="h-px w-8 bg-[var(--color-accent)]/60" />
            {eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--color-fg)] sm:text-4xl md:text-5xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
              {intro}
            </p>
          )}
        </div>
      </Reveal>
      {children}
    </section>
  );
}
