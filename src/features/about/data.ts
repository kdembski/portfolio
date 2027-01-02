import type { IconType } from "react-icons";
import { LuAppWindow, LuComponent } from "react-icons/lu";
import type { Localized } from "@/shared/i18n/locale";

// Shared by the About page and the home page.
export const primarySkills = ["TypeScript", "React", "Vue 3", "Node.js"] as const;
export const secondarySkills = [
  "Angular", "Nuxt.js", "Next.js", "Pinia", "Redux", "Vuetify", "Vite", "Express", "Prisma", "MySQL",
  "SCSS", "Tailwind CSS", "Vitest", "Jest", "Playwright", "Storybook", "Figma",
  "Docker", "GitHub Actions", "MCP", "Claude", "Magento",
];

export type Job = {
  role: string;
  company: string;
  icon: IconType;
  period: Localized;
  summary: Localized;
  parts?: Localized<string[]>;
  points: Localized<string[]>;
};

export const experience: Job[] = [
  {
    role: "Frontend Developer",
    company: "Currenda, Sopot",
    icon: LuComponent,
    period: { en: "10.2023 - present", pl: "10.2023 - obecnie" },
    summary: {
      en: "Built the company's design system from scratch.",
      pl: "Zbudowałem od podstaw firmowy design system.",
    },
    parts: {
      en: ["design tokens", "component library", "Figma components and plugin", "API", "CLI", "MCP server"],
      pl: ["tokeny", "bibliotekę komponentów", "komponenty i plugin do Figmy", "API", "CLI", "serwer MCP"],
    },
    points: {
      en: ["Automated development and release processes by integrating AI with Jira, Bitbucket and Figma through MCP servers."],
      pl: ["Zautomatyzowałem procesy developerskie i wydaniowe poprzez integrację AI z Jirą, Bitbucketem i Figmą za pomocą serwerów MCP."],
    },
  },
  {
    role: "Frontend Developer",
    company: "Virtua, Wrocław",
    icon: LuAppWindow,
    period: { en: "05.2021 - 10.2023", pl: "05.2021 - 10.2023" },
    summary: {
      en: "Developed a business application for a US client and online stores on Magento and Shopify.",
      pl: "Rozwijałem aplikację biznesową dla klienta z USA oraz sklepy internetowe na Magento i Shopify.",
    },
    points: {
      en: [
        "Developed a business application: new features, component library, unit and e2e tests.",
        "Worked directly with a US-based client.",
        "Optimized frontend performance using Lighthouse and Core Web Vitals.",
        "Developed online stores on Magento and Shopify.",
      ],
      pl: [
        "Rozwijałem aplikację biznesową: nowe funkcje, biblioteka komponentów, testy jednostkowe i e2e.",
        "Współpracowałem bezpośrednio z klientem z USA.",
        "Optymalizowałem wydajność frontendu z użyciem Lighthouse i Core Web Vitals.",
        "Rozwijałem sklepy internetowe na Magento i Shopify.",
      ],
    },
  },
];
