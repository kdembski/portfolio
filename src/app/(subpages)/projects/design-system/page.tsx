import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import tokensPalette from "@/app/(subpages)/projects/design-system/images/tokens-palette.webp";
import tokensButton from "@/app/(subpages)/projects/design-system/images/tokens-button.webp";
import tokensInput from "@/app/(subpages)/projects/design-system/images/tokens-input.webp";
import tokensNotification from "@/app/(subpages)/projects/design-system/images/tokens-notification.webp";
import figmaList from "@/app/(subpages)/projects/design-system/images/figma-list.webp";
import figmaButton from "@/app/(subpages)/projects/design-system/images/figma-button.webp";
import figmaButtonIcon from "@/app/(subpages)/projects/design-system/images/figma-button-icon.webp";
import figmaPopup from "@/app/(subpages)/projects/design-system/images/figma-popup.webp";
import figmaNotification from "@/app/(subpages)/projects/design-system/images/figma-notification.webp";
import figmaChip from "@/app/(subpages)/projects/design-system/images/figma-chip.webp";
import figmaTextField from "@/app/(subpages)/projects/design-system/images/figma-text-field.webp";
import figmaDatePicker from "@/app/(subpages)/projects/design-system/images/figma-date-picker.webp";
import figmaPlugin from "@/app/(subpages)/projects/design-system/images/figma-plugin.webp";
import figmaPluginTokens from "@/app/(subpages)/projects/design-system/images/figma-plugin-tokens.webp";
import storybook from "@/app/(subpages)/projects/design-system/images/storybook.webp";
import exampleButton from "@/app/(subpages)/projects/design-system/images/example-button.webp";
import exampleAsidePanel from "@/app/(subpages)/projects/design-system/images/example-aside-panel.webp";
import exampleTabs from "@/app/(subpages)/projects/design-system/images/example-tabs.webp";
import exampleSelect from "@/app/(subpages)/projects/design-system/images/example-select.webp";
import exampleTimeline from "@/app/(subpages)/projects/design-system/images/example-timeline.webp";
import exampleAlert from "@/app/(subpages)/projects/design-system/images/example-alert.webp";
import playgroundButton from "@/app/(subpages)/projects/design-system/images/playground-button.webp";
import playground from "@/app/(subpages)/projects/design-system/images/playground.webp";

const project = getProject("design-system");

export const metadata: Metadata = { title: project.title, description: project.summary };

// Token path shown as inline code.
function Token({ children }: { children: string }) {
  return (
    <code className="rounded-md bg-muted box-decoration-clone px-1 py-0.5 font-mono text-sm wrap-anywhere">
      {children}
    </code>
  );
}

export default function DesignSystem() {
  return (
    <>
      <ProjectHeader project={project} />

      <Section title="Problem">
        <p>
          Every project in the company had its own component library, built and maintained separately, so the
          same button or table was written again in each product. Design and frontend drifted apart. Components in Figma and in code had to be kept consistent by hand,
          and every product needed its own styling variant, so a single change to a button meant edits in many
          places and small differences crept in everywhere.
        </p>
      </Section>

      <Section title="My role">
        <p>
          I built the design system at Currenda from scratch (2023 - present): design tokens, the component
          library, Figma components and plugin, API, CLI and MCP server. I work closely with designers and
          frontend developers and make the key decisions, such as what becomes a new component, how features are
          implemented and when a new version ships.
        </p>
        <p>
          Since the first release in March 2024, the library has shipped 165 versions and grown to over 50
          components in 5 visual modes, used across 7 company applications.
        </p>
      </Section>

      <Section title="Design tokens as the single source of truth">
        <p>
          Every visual decision lives in a design token, organized in three layers. The two global layers are
          the brand layer, with raw values such as the palette, spacing and typography (
          <Token>global/color/primary/primary70</Token>), and the semantic layer,
          which names their purpose (<Token>global/color/onSurface/primaryOnSurface</Token>).
          The component layer references semantic tokens per variant, type, size and state, for example{" "}
          <Token>button/color/solid/primary/enabled/bgColor</Token>. Tokens are
          stored in object storage in a custom JSON-based format and versioned independently of the component
          library, so styles and component logic can change separately.
        </p>
        <Shots
          items={[
            { src: tokensPalette, alt: "Brand layer: primary color palette with different values in each mode" },
            { src: tokensButton, alt: "Component layer: Button color tokens referencing semantic tokens in each mode" },
            { src: tokensInput, alt: "Component layer: Text Field color tokens referencing semantic tokens in each mode" },
            { src: tokensNotification, alt: "Component layer: Alert color tokens referencing semantic tokens in each mode" },
          ]}
          caption="Tokens in Figma Variables, one column per mode: the brand palette, then Button, Text Field and Alert component tokens. Click a screenshot to enlarge it."
        />
      </Section>

      <Section title="Figma components">
        <p>
          Every component in the code has a Figma counterpart. Each one is built from Figma
          component variants for size, type, variant and state, and every visual property is bound to its
          component tokens. Switching the mode restyles the whole design for another product, so designers work
          with exactly what the frontend ships.
        </p>
        <Shots
          filled
          items={[
            { src: figmaList, alt: "Figma project with the published component files, one file per component" },
            { src: figmaButton, alt: "Figma Button variants: solid, outlined and text in each type and state" },
            { src: figmaButtonIcon, alt: "Figma icon-only Button variants in each type and state" },
            { src: figmaPopup, alt: "Figma Popup variants, plain and with a danger accent" },
            { src: figmaNotification, alt: "Figma Notification variants for every status" },
            { src: figmaChip, alt: "Figma Chip variants in each state" },
            { src: figmaTextField, alt: "Figma Text Field variants: focused, filled, disabled and with an error" },
            { src: figmaDatePicker, alt: "Figma Date Picker with a selected day, today and disabled days" },
          ]}
          caption="The published component files in Figma, then Button, icon-only Button, Popup, Notification, Chip, Text Field and Date Picker, built from the same tokens as the code."
        />
      </Section>

      <Section title="Figma plugin">
        <p>
          A React Figma plugin exports tokens from Figma, validates them and publishes them as a new version.
          Before publishing it shows a diff against the last version, so designers see exactly which tokens
          change.
        </p>
        <Shots
          items={[
            { src: figmaPluginTokens, alt: "Figma plugin showing the exported Button tokens as a JSON tree" },
            { src: figmaPlugin, alt: "Figma plugin showing a side-by-side diff of changed button tokens" },
          ]}
          caption="The plugin's token view, with the exported tokens as a JSON tree, and its change view, with values before and after, ready to publish."
        />
      </Section>

      <Section title="API and CLI">
        <p>
          The API and the CLI live in one monorepo, together with a core package they share. The Express API
          stores every version of every component&apos;s tokens in object storage, validates them and serves
          them per mode. The CLI provides commands to initialize the design system, update token versions and
          build component styles. Apps pin token versions per component, so a design change rolls out on
          purpose, never by accident.
        </p>
      </Section>

      <Section title="Component library and Storybook">
        <p>
          The library is written in Vue 3 and TypeScript on top of Vuetify 3. Each component reads its styles
          only from the generated tokens. Storybook documents every component with a live playground, the full
          props API and usage examples. The examples cover component appearances, such as every variant, type
          and size, as well as a wide range of ways the components are used in the final applications.
        </p>
        <Shots
          items={[
            { src: storybook, alt: "Storybook page for the Text Editor component with its props table" },
            { src: exampleButton, alt: "Button usage example: a grid of variants, types and sizes" },
            { src: exampleAsidePanel, alt: "Aside Panel usage example: navigation with nested groups, icons and counters" },
            { src: exampleTabs, alt: "Tabs usage example: vertical tabs next to a content panel" },
            { src: exampleSelect, alt: "Select usage example: an open list of options with avatars and info icons" },
            { src: exampleTimeline, alt: "Timeline usage example: dated entries marked with an avatar, a dot and an icon, one with a label and one with a button" },
            { src: exampleAlert, alt: "Alert usage example: solid alerts in each color, with an icon and a close button" },
          ]}
          caption="Storybook: components grouped by category, each with a playground and a typed props table, plus usage examples: Button appearances, an Aside Panel with nested navigation, vertical Tabs, a Select with avatars, a Timeline and solid Alerts."
        />
      </Section>

      <Section title="Playground">
        <p>
          A Vue 3 playground app lets anyone write a component in the browser against any released version of
          the library and any mode, and see it render live. Developers use it to reproduce bugs found in
          their apps, designers check how a specific component variant looks on the frontend, and AI models test
          edge cases with it during development and before releases. There is also a non-UI version that compiles
          design system code into a single self-contained HTML file, designed for AI models to build prototypes.
        </p>
        <Shots
          items={[
            { src: playgroundButton, alt: "Playground app with a few lines of Vue code on the left and a rendered button on the right" },
            { src: playground, alt: "Playground app with Vue code on the left and a rendered dashboard on the right" },
          ]}
          caption="The playground in its simplest, basic use with a single Button, then a full dashboard built only from design system components."
        />
      </Section>

      <Section title="Testing, validation and AI governance">
        <p>
          The design system has a whole set of tools that enforce standards and validate changes, from token
          validation (naming, contrast and more), through ESLint rules and typed props, to unit, integration and
          visual regression tests. Combined with the guidelines served by the MCP server, they keep AI-generated
          frontend code within tight boundaries.
        </p>
      </Section>

      <Section title="Result">
        <p>
          Frontend and Figma stay synchronized through versioned design tokens. A new styling variant is a new
          Figma Mode rather than new code, design changes reach apps through one CLI command, and the team can
          prototype with AI on top of real components.
        </p>
      </Section>
    </>
  );
}
