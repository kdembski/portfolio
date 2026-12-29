// Card info for project lists. Each project's page is written by hand in app/projects/<slug>/page.tsx.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "design-system",
    title: "Design System",
    summary:
      "A company-wide design system built from scratch that keeps frontend and design in sync.",
    stack: ["Vue 3", "React", "Express", "Storybook", "Figma", "MCP"],
  },
  {
    slug: "price-monitor",
    title: "AI Price Monitor",
    summary:
      "A distributed system that tracks prices of millions of products, detects anomalies and uses AI to judge which are real deals.",
    stack: ["TypeScript", "Express", "Prisma", "MySQL", "Angular", "Docker", "Claude"],
  },
];

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}
