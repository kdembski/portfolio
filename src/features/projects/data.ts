import type { Localized } from "@/shared/i18n/locale";

// Card info for project lists. Each project's page is written by hand in app/_screens/projects/<slug>/.
export type Project = {
  slug: string;
  title: Localized;
  summary: Localized;
  stack: string[];
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "design-system",
    title: { en: "Design System", pl: "Design System" },
    summary: {
      en: "A company-wide design system built from scratch and used in 6 applications: tokens, over 50 components in code and Figma, and custom tooling.",
      pl: "Firmowy design system zbudowany od podstaw i używany w 6 aplikacjach: tokeny, ponad 50 komponentów w kodzie i Figmie oraz własne narzędzia.",
    },
    stack: ["Vue 3", "React", "Express", "Storybook", "Figma", "MCP"],
  },
  {
    slug: "price-monitor",
    title: { en: "AI Price Monitor", pl: "AI Price Monitor" },
    summary: {
      en: "A distributed system that tracks prices of about 45 million products in 10 Amazon stores, detects anomalies and uses AI to pick out the genuine deals.",
      pl: "Rozproszony system, który śledzi ceny około 45 milionów produktów w 10 sklepach Amazon, wykrywa anomalie i z pomocą AI wybiera prawdziwe okazje.",
    },
    stack: ["TypeScript", "Express", "Prisma", "MySQL", "Angular", "Docker", "Claude"],
  },
  {
    slug: "lamy",
    title: { en: "Lamy Online Store", pl: "Sklep internetowy Lamy" },
    summary: {
      en: "Lamy's international Magento stores, which I maintained and developed for five countries.",
      pl: "Międzynarodowy sklep producenta piór Lamy na Magento, który utrzymywałem i rozwijałem dla pięciu krajów.",
    },
    stack: ["Magento", "PHP", "Less", "Knockout", "jQuery"],
  },
  {
    slug: "schronisko-bukowina",
    title: { en: "Schronisko Bukowina Online Store", pl: "Sklep internetowy Schronisko Bukowina" },
    summary: {
      en: "A Magento grocery store with thousands of products. I built the entire frontend from scratch on Hyvä.",
      pl: "Sklep spożywczy na Magento z tysiącami produktów, którego cały frontend zbudowałem od podstaw na Hyvä.",
    },
    stack: ["Magento", "Hyvä", "Tailwind CSS", "Alpine.js"],
  },
];

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
}
