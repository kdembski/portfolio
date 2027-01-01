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
      "A distributed system that tracks prices of millions of products, detects anomalies and uses AI to pick out the genuine deals.",
    stack: ["TypeScript", "Express", "Prisma", "MySQL", "Angular", "Docker", "Claude"],
  },
  {
    slug: "lamy",
    title: "Lamy Online Store",
    summary:
      "An international Magento store of the pen maker Lamy, which I maintained and developed for five countries.",
    stack: ["Magento", "PHP", "Less", "Knockout", "jQuery"],
  },
  {
    slug: "schronisko-bukowina",
    title: "Schronisko Bukowina Online Store",
    summary:
      "A Magento grocery store with thousands of products, whose whole frontend I built from scratch on Hyvä.",
    stack: ["Magento", "Hyvä", "Tailwind CSS", "Alpine.js"],
  },
];

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}
