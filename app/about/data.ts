// Shared by the About page and the home page.
export const primarySkills = ["TypeScript", "React", "Vue 3", "Node.js"] as const;
export const secondarySkills = [
  "Redux", "Nuxt.js", "Pinia", "Vuetify", "Vite", "Angular", "Express", "Prisma", "MySQL",
  "SCSS", "Tailwind CSS", "Vitest", "Jest", "Playwright", "Storybook", "Figma",
  "Docker", "GitHub Actions",
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Currenda, Sopot",
    period: "10.2023 - present",
    summary: "Built the company's design system from scratch and automated development and release work with AI.",
    intro: "Built the company's design system from scratch:",
    points: [
      "A component library with documentation in Storybook.",
      "A set of components in Figma with a plugin for handling tokens.",
      "A playground application for testing and presenting use cases.",
      "An API connecting the system's elements, and a CLI for managing the system from the frontend app.",
      "Unit, integration, and visual regression tests.",
      "An MCP server providing tools and guidelines for applications that use the design system via AI agents.",
      "Automated development and release processes via MCP servers integrating Jira, Bitbucket and Figma.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Virtua, Wrocław",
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
