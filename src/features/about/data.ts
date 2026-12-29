import { LuAppWindow, LuComponent } from "react-icons/lu";

// Shared by the About page and the home page.
export const primarySkills = ["TypeScript", "React", "Vue 3", "Node.js"] as const;
export const secondarySkills = [
  "Angular", "Nuxt.js", "Next.js", "Pinia", "Redux", "Vuetify", "Vite", "Express", "Prisma", "MySQL",
  "SCSS", "Tailwind CSS", "Vitest", "Jest", "Playwright", "Storybook", "Figma",
  "Docker", "GitHub Actions",
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Currenda, Sopot",
    icon: LuComponent,
    period: "10.2023 - present",
    summary: "Built the company's design system from scratch.",
    parts: ["design tokens", "component library", "Figma components", "API", "CLI", "MCP server"],
    points: [
      "Automated development and release processes via MCP servers integrating Jira, Bitbucket, and Figma.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Virtua, Wrocław",
    icon: LuAppWindow,
    period: "05.2021 - 10.2023",
    summary: "Built a business application for a US client and online stores on Magento and Shopify.",
    points: [
      "Developed a business application: new features, component library, unit and e2e tests.",
      "Worked directly with a US-based client.",
      "Optimized frontend performance using Lighthouse and Core Web Vitals.",
      "Developed online stores on Magento and Shopify.",
    ],
  },
];
