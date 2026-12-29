import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Gallery, { type GalleryItem } from "@/features/projects/Gallery";
import tokensPalette from "@/app/(subpages)/projects/design-system/images/tokens-palette.png";
import tokensButton from "@/app/(subpages)/projects/design-system/images/tokens-button.png";
import tokensInput from "@/app/(subpages)/projects/design-system/images/tokens-input.png";
import figmaButton from "@/app/(subpages)/projects/design-system/images/figma-button.png";
import figmaButtonIcon from "@/app/(subpages)/projects/design-system/images/figma-button-icon.png";
import figmaPopup from "@/app/(subpages)/projects/design-system/images/figma-popup.png";
import figmaNotification from "@/app/(subpages)/projects/design-system/images/figma-notification.png";
import figmaChip from "@/app/(subpages)/projects/design-system/images/figma-chip.png";
import figmaPlugin from "@/app/(subpages)/projects/design-system/images/figma-plugin.png";
import figmaPluginTokens from "@/app/(subpages)/projects/design-system/images/figma-plugin-tokens.png";
import buttonProps from "@/app/(subpages)/projects/design-system/images/button-props.png";
import buttonAppearances from "@/app/(subpages)/projects/design-system/images/button-appearances.png";
import storybook from "@/app/(subpages)/projects/design-system/images/storybook.png";
import playground from "@/app/(subpages)/projects/design-system/images/playground.png";

const project = getProject("design-system");

export const metadata: Metadata = { title: project.title, description: project.summary };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-2 space-y-4">{children}</div>
    </section>
  );
}

// Screenshot row with a caption; a click on a screenshot opens it full screen.
function Shots({ items, caption, filled }: { items: GalleryItem[]; caption: string; filled?: boolean }) {
  return (
    <figure className="mt-6">
      <Gallery items={items} filled={filled} />
      <figcaption className="mt-4 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

// One screenshot at full column width.
function Shot({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return <Shots items={[{ src, alt }]} caption={caption} />;
}

export default function DesignSystem() {
  return (
    <article>
      <ProjectHeader project={project} />

      <Section title="My role">
        <p>
          Built the whole system from scratch at Currenda (2023 - present): a set of design tokens, component library,
          Figma components and plugin, API, CLI and MCP server. Since the first release in March
          2024 the library has shipped 165 versions and grown to over 50 components used across the
          company&apos;s products.
        </p>
      </Section>

      <Section title="Problem">
        <p>
          Every project in the company had its own component library, built and maintained separately, so the
          same button or table was written again in each product. Design and frontend drifted apart. Components in Figma and in code had to be kept consistent by hand,
          and every product needed its own styling variant, so a single change to a button meant edits in many
          places and small differences crept in everywhere.
        </p>
      </Section>

      <Section title="Design tokens as the single source of truth">
        <p>
          Every visual decision lives in a design token, organized in three layers. The two global layers are
          the brand layer, with raw values such as the palette, spacing and typography (
          <code className="font-mono text-sm">global/color/primary/primary70</code>), and the semantic layer,
          which names their purpose (<code className="font-mono text-sm">global/color/onSurface/primaryOnSurface</code>).
          The component layer references semantic tokens per variant, type, size and state, for example{" "}
          <code className="font-mono text-sm">button / color / solid / primary / enabled / bgColor</code>.
        </p>
        <Shots
          items={[
            { src: tokensPalette, alt: "Brand layer: primary color palette with a different value in each mode" },
            { src: tokensButton, alt: "Component layer: Button color tokens referencing semantic tokens in each mode" },
            { src: tokensInput, alt: "Component layer: Text Field color tokens referencing semantic tokens in each mode" },
          ]}
          caption="Tokens in Figma Variables, one column per mode: the brand palette, then Button and Text Field component tokens. Click a screenshot to enlarge it."
        />
      </Section>

      <Section title="Figma components">
        <p>
          Every component in the code has a Figma counterpart, close to 40 in total. Each one is built from Figma
          component variants for size, type, variant and state, and every visual property is bound to its
          component tokens. Switching the mode restyles the whole design for another product, so designers work
          with exactly what the frontend ships.
        </p>
        <Shots
          filled
          items={[
            { src: figmaButton, alt: "Figma Button variants: solid, outlined and text in each type and state" },
            { src: figmaButtonIcon, alt: "Figma icon-only Button variants in each type and state" },
            { src: figmaPopup, alt: "Figma Popup variants, plain and with a danger accent" },
            { src: figmaNotification, alt: "Figma Notification variants for every status" },
            { src: figmaChip, alt: "Figma Chip variants in each state" },
          ]}
          caption="Button, icon-only Button, Notification, Popup and Chip in Figma: every type, variant and state, built from the same tokens as the code."
        />
      </Section>

      <Section title="Figma plugin">
        <p>
          A React Figma plugin exports tokens from Figma, validates them and publishes them as a new version.
          Before publishing it shows a diff against the last version, so designers see exactly which tokens
          change. It also imports tokens back into Figma and manages the icon set.
        </p>
        <Shots
          items={[
            { src: figmaPluginTokens, alt: "Figma plugin showing the exported Button tokens as a JSON tree" },
            { src: figmaPlugin, alt: "Figma plugin showing a side-by-side diff of changed button tokens" },
          ]}
          caption="The plugin's token view, with the exported tokens as a JSON tree, and its change view, with values before and after, ready to validate and publish."
        />
      </Section>

      <Section title="Token API and CLI">
        <p>
          An Express API stores every version of every component&apos;s tokens in object storage, validates them
          and serves them per mode. A CLI published to the company registry connects frontend apps to it:{" "}
          <code className="font-mono text-sm">cds init -m &lt;mode&gt;</code> picks the styling variant,{" "}
          <code className="font-mono text-sm">cds update [component]</code> moves one component or all of them
          to a newer token version, and <code className="font-mono text-sm">cds build</code> generates the
          styles. Apps pin token versions per component, so a design change rolls out on purpose, never by
          accident.
        </p>
      </Section>

      <Section title="Component library and Storybook">
        <p>
          The library is written in Vue 3 and TypeScript on top of Vuetify 3. Each component reads its styles
          only from the generated tokens. Storybook documents every component with a live playground, the full
          props API and an appearances page that renders all combinations of variant, type and size, which
          doubles as a visual check against Figma.
        </p>
        <Shots
          items={[
            { src: storybook, alt: "Storybook page for the Text Editor component with its props table" },
            { src: buttonProps, alt: "Storybook props table for the Button component" },
            { src: buttonAppearances, alt: "Storybook grid of all button variants, types and sizes" },
          ]}
          caption="Storybook: components grouped by category, each with a playground and a typed props table, plus an appearances page with every variant, type and size side by side, the code mirror of the Figma page."
        />
      </Section>

      <Section title="Playground">
        <p>
          A Vue 3 playground app lets anyone write a component in the browser against any released version of
          the library and any mode, and see it render live. The team uses it to test use cases and present
          layouts. The API can also compile a playground file into a single self-contained HTML prototype that
          opens without a server.
        </p>
        <Shot
          src={playground}
          alt="Playground app with Vue code on the left and a rendered dashboard on the right"
          caption="A full dashboard built only from design system components in the playground."
        />
      </Section>

      <Section title="AI and testing">
        <p>
          An MCP server gives AI agents the components, their APIs and usage guidelines, so they build
          prototypes with real components instead of guessing. Unit and integration tests in Vitest cover the
          library, the token pipeline is tested against recorded snapshots, and visual regression tests compare
          screenshots of every component state.
        </p>
      </Section>

      <Section title="Result">
        <p>
          Frontend and Figma stay synchronized through versioned design tokens. A new styling variant is a new
          Figma Mode rather than new code, design changes reach apps through one CLI command, and the team can
          prototype with AI on top of real components.
        </p>
      </Section>
    </article>
  );
}
