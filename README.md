# Aradhya Kumari — Portfolio

A modern, minimalist personal portfolio for **Aradhya Kumari**, Software Engineer specializing in AI systems and backend engineering. Built from scratch with Next.js (App Router) and Tailwind CSS.

## Tech stack

- **Next.js 15** (App Router, React 19)
- **Tailwind CSS v4**
- **TypeScript**
- Custom scroll-reveal animations (IntersectionObserver, no heavy animation deps)

## Sections

- Hero with call-to-action
- About Me + a journey timeline
- Experience (Microsoft, Amdocs) — achievement-driven
- Projects (NoteFlow Edge-Pro, BloodBridge)
- Skills (categorized)
- Achievements
- AI Interests & Future Vision
- Contact

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Customizing content

All content lives in one place: [`lib/data.ts`](lib/data.ts). Update text, links,
projects, skills, and achievements there — the UI updates automatically.

> Update the email and social links in `lib/data.ts` (`profile.email`,
> `profile.socials`) and drop a `resume.pdf` into `public/` before deploying.
