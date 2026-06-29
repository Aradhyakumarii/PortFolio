import { projects } from "@/lib/data";
import { ExternalIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const accentMap: Record<string, string> = {
  violet: "from-violet-500/20 to-transparent text-violet-300",
  rose: "from-rose-500/20 to-transparent text-rose-300",
};

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built and shipped"
      intro="Each of these started from a real problem. The interesting part is always the same: making it fast, reliable, and actually useful."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all hover:border-[var(--color-accent)]/40 hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.4)]">
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${
                  project.accent === "rose"
                    ? "from-rose-500 to-rose-400"
                    : "from-violet-500 to-cyan-400"
                }`}
              />
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--color-fg)]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-accent)]">
                      {project.tagline}
                    </p>
                  </div>
                  <span
                    className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br ${
                      accentMap[project.accent] ?? accentMap.violet
                    }`}
                  >
                    <CodeGlyph />
                  </span>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                      The problem
                    </p>
                    <p className="mt-1 text-[var(--color-fg)]/85">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-muted)]">
                      What I built
                    </p>
                    <p className="mt-1 text-[var(--color-fg)]/85">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {project.results.map((r) => (
                    <li
                      key={r}
                      className="flex gap-2.5 text-sm text-[var(--color-fg)]/90"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                      {r}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 py-1 text-xs text-[var(--color-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-5">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-fg)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      {link.label === "GitHub" ? (
                        <GitHubIcon className="h-4 w-4" />
                      ) : (
                        <ExternalIcon className="h-4 w-4" />
                      )}
                      {link.label}
                    </a>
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

function CodeGlyph() {
  return (
    <svg
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </svg>
  );
}
