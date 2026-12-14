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
  lessons?: string;
};

export const projects: Project[] = [
  {
    slug: "design-system",
    title: "Design System",
    summary:
      "A company-wide design system built from scratch that keeps frontend and design in sync.",
    stack: ["Vue 3", "React", "Express", "Storybook", "Figma", "MCP"],
    role: "Built the whole system from scratch at Currenda: component library, Figma plugin, playground, API, CLI, tests and MCP server.",
    problem:
      "Design and frontend drifted apart: components in Figma and in code had to be kept consistent by hand, across multiple styling variants.",
    approach:
      "A component library in Vue 3 documented in Storybook, mirrored by a set of Figma components. A design token system maps to Figma Variables, and Figma Modes provide multiple styling variants. A React Figma plugin handles the tokens, an Express API connects the system's elements, and a CLI manages the system from the frontend app. A Vue 3 playground app tests and presents use cases. An MCP server gives AI agents the tools and guidelines to build with the design system. Unit, integration and visual regression tests cover it.",
    result:
      "Frontend and Figma stay synchronized through design tokens, multiple styling variants are supported out of the box, and the team can prototype with AI on top of real components.",
  },
  {
    slug: "price-monitor",
    title: "Price Monitor",
    summary:
      "A fully containerized system that tracks product prices and detects price anomalies.",
    stack: ["TypeScript", "Express", "Prisma", "MySQL", "Angular", "Docker"],
    role: "Private project (2024 – present), designed and built end to end. Repositories: scraper, admin, server.",
    problem: "Spotting unusual price drops means collecting prices from many sources continuously and reliably.",
    approach:
      "Distributed, stateless scrapers in TypeScript collect product prices through rotating proxies. A modular REST API (Express, Prisma, MySQL) stores prices and detects anomalies. An Angular admin panel shows scraping statistics and scraper status. Everything runs in containers.",
    result: "A running system that collects prices and flags anomalies, with live visibility into scraper health.",
  },
];
