export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  demo?: string;
  repo?: string;
  role: string;
  problem: string;
  approach: string;
  result: string;
  lessons: string;
};

// TODO: replace placeholders with real projects (3–5 strongest).
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    summary: "One-sentence description of what it does and for whom.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    demo: "https://example.com",
    repo: "https://github.com/kdembski",
    role: "What you personally built and decided.",
    problem: "What problem existed and why it mattered.",
    approach: "How you solved it: key architecture decisions and trade-offs.",
    result: "What changed: numbers, users, performance, or qualitative outcome.",
    lessons: "What you learned or would do differently.",
  },
  {
    slug: "project-two",
    title: "Project Two",
    summary: "One-sentence description of what it does and for whom.",
    stack: ["Node.js", "MySQL"],
    repo: "https://github.com/kdembski",
    role: "What you personally built and decided.",
    problem: "What problem existed and why it mattered.",
    approach: "How you solved it: key architecture decisions and trade-offs.",
    result: "What changed: numbers, users, performance, or qualitative outcome.",
    lessons: "What you learned or would do differently.",
  },
];
