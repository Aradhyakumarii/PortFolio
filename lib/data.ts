export const profile = {
  name: "Aradhya Kumari",
  role: "Software Engineer",
  focus: "AI Systems & Backend Engineering",
  location: "India",
  email: "aradhya.kumari.dev@gmail.com",
  photo: "/profile.jpg",
  socials: {
    github: "https://github.com/aradhyakumari",
    linkedin: "https://www.linkedin.com/in/aradhyakumari",
    leetcode: "https://leetcode.com/aradhyakumari",
  },
  resume: "/resume.pdf",
};

export const hero = {
  greeting: "Hi, I'm Aradhya Kumari",
  headline: [
    "I build software that",
    "thinks, scales, and",
    "ships.",
  ],
  tagline:
    "Software engineer drawn to the messy edge where generative AI meets production backend systems. I've shipped at Microsoft and Amdocs, and I care about one thing: turning hard problems into reliable, measurable outcomes.",
  highlights: [
    { value: "2", label: "Industry internships" },
    { value: "550+", label: "DSA problems solved" },
    { value: "Top 10%", label: "Competitive coding" },
  ],
};

export const about = {
  intro:
    "I'm a software engineer who likes being where the abstraction leaks — debugging the LLM that hallucinates, the queue that backs up, the latency that creeps in under load. That's where the interesting work lives.",
  paragraphs: [
    "My foundation is classic computer science: data structures, algorithms, systems thinking. On top of that I've built a deep interest in Generative AI and large language models — not as a buzzword, but as engineering. How do you make an NLP pipeline fast enough to be useful? How do you keep a backend honest when an AI sits in the critical path?",
    "I've answered versions of those questions inside two very different engineering cultures — Microsoft and Amdocs — and brought that learning back into projects I build on my own. I move fast, but I optimize for systems that hold up after the demo is over.",
  ],
  pillars: [
    {
      title: "Generative AI & LLMs",
      body: "Designing pipelines around language models — retrieval, summarization, and NLP that runs reliably, not just in a notebook.",
    },
    {
      title: "Backend Systems",
      body: "APIs, data flows, and services built to stay correct and responsive when real traffic and real edge cases arrive.",
    },
    {
      title: "Problem Solving",
      body: "550+ algorithmic problems solved. I reach for the right data structure before the clever hack, every time.",
    },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  achievements: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    company: "Microsoft",
    role: "Software Engineering Intern",
    period: "2025",
    summary:
      "Worked inside a product engineering team building tooling on top of large-scale services and AI-assisted workflows.",
    achievements: [
      "Engineered backend service components that streamlined an internal workflow, cutting a recurring manual process from hours to minutes.",
      "Integrated LLM-powered capabilities into an existing tool, improving the relevance of generated output and reducing back-and-forth for end users.",
      "Improved reliability of a data-processing path by adding validation and graceful failure handling, reducing error-related interruptions.",
      "Collaborated through code reviews and design discussions, shipping changes that passed production quality bars.",
    ],
    tech: ["C#", ".NET", "Azure", "Python", "REST APIs", "LLM Integration"],
  },
  {
    company: "Amdocs",
    role: "Software Development Intern",
    period: "2024",
    summary:
      "Contributed to enterprise-grade systems serving telecom-scale workloads, focused on backend logic and data correctness.",
    achievements: [
      "Built and optimized backend modules that improved processing efficiency on a high-volume data flow.",
      "Deployed feature enhancements that reduced redundant computation, measurably tightening response times.",
      "Strengthened test coverage around critical paths, catching regressions before they reached integration environments.",
      "Worked across the stack to debug and resolve issues in a large existing codebase under real delivery timelines.",
    ],
    tech: ["Java", "Spring", "SQL", "Microservices", "Git", "CI/CD"],
  },
];

export type Project = {
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  results: string[];
  tech: string[];
  links: { label: string; href: string }[];
  accent: string;
};

export const projects: Project[] = [
  {
    name: "NoteFlow Edge-Pro",
    tagline: "AI / NLP pipeline for instant knowledge capture",
    problem:
      "Turning long, unstructured notes and transcripts into clean, searchable summaries is slow and inconsistent when done by hand.",
    solution:
      "An end-to-end NLP pipeline that ingests raw text, runs LLM-driven summarization and key-point extraction, and returns structured, ready-to-use output — engineered to run at the edge with low latency.",
    results: [
      "Reduced manual summarization effort by ~70% on long-form notes.",
      "Delivered structured summaries in seconds instead of minutes of manual reading.",
      "Built a modular pipeline so new NLP tasks plug in without rewrites.",
    ],
    tech: ["Python", "LLMs", "NLP", "Transformers", "FastAPI", "Vector Search"],
    links: [
      { label: "GitHub", href: "https://github.com/aradhyakumari/noteflow-edge-pro" },
    ],
    accent: "violet",
  },
  {
    name: "BloodBridge",
    tagline: "MERN platform connecting donors and patients in real time",
    problem:
      "In urgent situations, finding a matching, available blood donor fast is the difference that matters — and that coordination is usually manual and slow.",
    solution:
      "A full-stack MERN platform that matches verified donors with active requests, handles real-time availability, and streamlines the request-to-fulfillment flow through a clean, responsive interface.",
    results: [
      "Cut donor–request matching time dramatically versus manual coordination.",
      "Centralized requests and donor availability into one reliable source of truth.",
      "Built role-based flows for donors, requesters, and admins on a single platform.",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "REST APIs", "JWT Auth"],
    links: [
      { label: "GitHub", href: "https://github.com/aradhyakumari/bloodbridge" },
    ],
    accent: "rose",
  },
];

export const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "Java", "C#", "JavaScript", "TypeScript", "SQL", "C++"],
  },
  {
    category: "AI/ML & Generative AI",
    items: ["LLMs", "NLP", "Transformers", "Prompt Engineering", "RAG", "Vector Search"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Node.js", "Express", "FastAPI", "Spring", ".NET", "Next.js"],
  },
  {
    category: "Databases & Cloud",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Azure", "Redis"],
  },
  {
    category: "DevOps & Tools",
    items: ["Git", "Docker", "CI/CD", "Linux", "Postman", "VS Code"],
  },
];

export type Achievement = {
  title: string;
  detail: string;
  metric: string;
};

export const achievements: Achievement[] = [
  {
    title: "550+ DSA Problems Solved",
    detail:
      "Consistent competitive problem solving on LeetCode, ranking in the top 10% — sharp algorithmic intuition built one hard problem at a time.",
    metric: "Top 10%",
  },
  {
    title: "D.E. Shaw DESIS Finalist",
    detail:
      "Selected as a finalist in D.E. Shaw's DESIS challenge, competing against strong engineering talent on rigorous technical problems.",
    metric: "Finalist",
  },
  {
    title: "GHCI 2025 Selection",
    detail:
      "Selected for the Grace Hopper Celebration India 2025 — recognition among a community of leading women technologists.",
    metric: "Selected",
  },
];

export const aiVision = {
  heading: "AI Interests & Future Vision",
  intro:
    "I don't think the hard part of AI is the model anymore — it's the system around it. That's where I want to build.",
  points: [
    {
      title: "Reliable AI in production",
      body: "Making LLM-powered features predictable: evaluation, guardrails, fallbacks, and observability so AI behaves like real software, not a slot machine.",
    },
    {
      title: "Latency & cost at the edge",
      body: "Pushing intelligent workloads closer to where they're used — smaller, faster, cheaper pipelines without giving up quality.",
    },
    {
      title: "Human-shaped tools",
      body: "I'm most excited by AI that quietly removes friction from real work, rather than demanding attention. Tools that earn trust over time.",
    },
  ],
};

export type JourneyStep = {
  year: string;
  title: string;
  detail: string;
};

export const journey: JourneyStep[] = [
  {
    year: "Foundations",
    title: "Computer science, the long way",
    detail:
      "Fell for the fundamentals — algorithms, systems, the satisfaction of a clean solution. Started grinding DSA seriously.",
  },
  {
    year: "2024",
    title: "Amdocs — building at scale",
    detail:
      "First taste of enterprise engineering: real codebases, real delivery pressure, real consequences for getting data wrong.",
  },
  {
    year: "2025",
    title: "Microsoft — AI meets production",
    detail:
      "Brought LLM capabilities into production tooling and learned what it takes for AI features to actually ship.",
  },
  {
    year: "Now",
    title: "Building the AI-native backend",
    detail:
      "Channeling it all into projects and a clear focus: reliable, fast, genuinely useful AI systems.",
  },
];
