import type { Metadata } from "next";
import { getProject } from "../data";
import ProjectHeader from "../ProjectHeader";

const project = getProject("design-system");

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function DesignSystem() {
  return (
    <article>
      <ProjectHeader project={project} />

      <section className="mt-8">
        <h2 className="text-xl font-semibold">My role</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Built the whole system from scratch at Currenda: component library, Figma plugin, playground, API,
          CLI, tests and MCP server.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Problem</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Design and frontend drifted apart: components in Figma and in code had to be kept consistent by hand,
          across multiple styling variants.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Approach</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          A component library in Vue 3 documented in Storybook, mirrored by a set of Figma components. A design
          token system maps to Figma Variables, and Figma Modes provide multiple styling variants. A React Figma
          plugin handles the tokens, an Express API connects the system&apos;s elements, and a CLI manages the
          system from the frontend app. A Vue 3 playground app tests and presents use cases. An MCP server gives
          AI agents the tools and guidelines to build with the design system. Unit, integration and visual
          regression tests cover it.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Result</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Frontend and Figma stay synchronized through design tokens, multiple styling variants are supported out
          of the box, and the team can prototype with AI on top of real components.
        </p>
      </section>
    </article>
  );
}
