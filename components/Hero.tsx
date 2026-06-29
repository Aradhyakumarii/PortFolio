import { hero, profile } from "@/lib/data";
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import ProfilePhoto from "./ProfilePhoto";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 pt-32 pb-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        {/* Left: content */}
        <div>
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-sm text-[var(--color-muted)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to software & AI engineering roles
            </span>
          </div>

          <p
            className="mt-8 text-lg font-medium text-[var(--color-muted)] animate-fade-up sm:text-xl"
            style={{ animationDelay: "60ms" }}
          >
            Hi, I&apos;m{" "}
            <span className="font-semibold text-[var(--color-fg)]">Aradhya</span>{" "}
            <span aria-hidden>👋</span>
          </p>

          <h1
            className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            {hero.headline.map((line, i) => (
              <span key={i} className="block">
                {i === 1 ? <span className="text-gradient">{line}</span> : line}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] animate-fade-up md:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            {hero.tagline}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
        >
          View Projects
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 text-sm font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)]/60"
        >
          Contact Me
        </a>

        <div className="ml-1 flex items-center gap-1">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-fg)]"
          >
            <GitHubIcon />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-fg)]"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/60 hover:text-[var(--color-fg)]"
          >
            <MailIcon />
          </a>
        </div>
      </div>

          <dl
            className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-[var(--color-border)] pt-8 animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            {hero.highlights.map((h) => (
              <div key={h.label}>
                <dt className="text-3xl font-bold text-[var(--color-fg)] sm:text-4xl">
                  {h.value}
                </dt>
                <dd className="mt-1 text-sm text-[var(--color-muted)]">
                  {h.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: photo */}
        <div
          className="animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <ProfilePhoto />
        </div>
      </div>
    </section>
  );
}
