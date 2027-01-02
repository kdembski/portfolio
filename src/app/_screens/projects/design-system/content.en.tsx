import Token from "@/app/_screens/projects/design-system/Token";

export const en = {
  problem: {
    title: "Problem",
    body: (
      <p>
        Every project in the company had its own component library, built and maintained separately, so the
        same button or table was written again in each product. Design and frontend drifted apart. Components in Figma and in code had to be kept consistent by hand,
        and every product needed its own styling variant, so a single change to a button meant edits in many
        places and small differences crept in everywhere.
      </p>
    ),
  },

  role: {
    title: "My role",
    body: (
      <p>
        I built the design system at Currenda from scratch (2023 - present): design tokens, the component
        library, Figma components and plugin, API, CLI and MCP server. I worked closely with designers
        and frontend developers and made the key decisions, such as what became a new component, how features were
        implemented and when a new version shipped.
      </p>
    ),
  },

  tokens: {
    title: "Design tokens as the single source of truth",
    body: (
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
    ),
    alts: {
      tokensPalette: "Brand layer: primary color palette with different values in each mode",
      tokensButton: "Component layer: Button color tokens referencing semantic tokens in each mode",
      tokensInput: "Component layer: Text Field color tokens referencing semantic tokens in each mode",
      tokensNotification: "Component layer: Alert color tokens referencing semantic tokens in each mode",
    },
    caption:
      "Tokens in Figma Variables, one column per mode: the brand palette, then Button, Text Field and Alert component tokens. Click a screenshot to enlarge it.",
  },

  figma: {
    title: "Figma components",
    body: (
      <p>
        Every component in the code has a Figma counterpart. Each one is built from Figma
        component variants for size, type, variant and state, and every visual property is bound to its
        component tokens. Switching the mode restyles the whole design for another product, so designers work
        with exactly what the frontend ships.
      </p>
    ),
    alts: {
      figmaList: "Figma project with the published component files, one file per component",
      figmaButton: "Figma Button variants: solid, outlined and text in each type and state",
      figmaButtonIcon: "Figma icon-only Button variants in each type and state",
      figmaPopup: "Figma Popup variants, plain and with a danger accent",
      figmaNotification: "Figma Alert variants for every status",
      figmaChip: "Figma Chip variants in each state",
      figmaTextField: "Figma Text Field variants: focused, filled, disabled and with an error",
      figmaDatePicker: "Figma Date Picker with a selected day, today and disabled days",
    },
    caption:
      "The published component files in Figma, then Button, icon-only Button, Popup, Alert, Chip, Text Field and Date Picker, built from the same tokens as the code.",
  },

  plugin: {
    title: "Figma plugin",
    body: (
      <>
        <p>
          The plugin connects Figma with the rest of the design system. It converts Figma Variables to the
          custom JSON-based token format and lets designers browse the tokens in it, exactly as they will be
          published.
        </p>
        <p>
          Before publishing, the plugin compares the local version in Figma with the published one and lists
          the differences, so designers know exactly which changes they are pushing. The tokens are then
          validated and published as a new version. Icon sets are published from the same plugin, also with a
          list of changes to review first.
        </p>
        <p>
          The whole plugin is written in React and Tailwind CSS, on top of the{" "}
          <Token>create-figma-plugin</Token> library.
        </p>
      </>
    ),
  },

  api: {
    title: "API and CLI",
    body: (
      <p>
        The API and the CLI live in one monorepo, together with a core package they share. The Express API
        stores every version of every component&apos;s tokens in object storage, validates them and serves
        them per mode. The CLI provides commands to initialize the design system, update token versions and
        build component styles. Apps pin token versions per component, so a design change rolls out on
        purpose, never by accident.
      </p>
    ),
  },

  library: {
    title: "Component library and Storybook",
    body: (
      <p>
        The library is written in Vue 3 and TypeScript on top of Vuetify 3. Each component uses only styles
        generated from the tokens. Storybook documents every component with a live playground, the full
        props API and usage examples. The examples cover component appearances, such as every variant, type
        and size, as well as a wide range of ways the components are used in the final applications.
      </p>
    ),
    alts: {
      storybook: "Storybook page for the Text Editor component with its props table",
      exampleButton: "Button usage example: a grid of variants, types and sizes",
      exampleAsidePanel: "Aside Panel usage example: navigation with nested groups, icons and counters",
      exampleTabs: "Tabs usage example: vertical tabs next to a content panel",
      exampleSelect: "Select usage example: an open list of options with avatars and info icons",
      exampleTimeline: "Timeline usage example: dated entries marked with an avatar, a dot and an icon, one with a label and one with a button",
      exampleAlert: "Alert usage example: solid alerts in each color, with an icon and a close button",
    },
    caption:
      "Storybook: components grouped by category, each with a playground and a typed props table, plus usage examples: Button appearances, an Aside Panel with nested navigation, vertical Tabs, a Select with avatars, a Timeline and solid Alerts.",
  },

  playground: {
    title: "Playground",
    body: (
      <p>
        A Vue 3 playground app lets anyone write a component in the browser against any released version of
        the library and any mode, and see it render live. Developers use it to reproduce bugs found in
        their apps, designers check how a specific component variant looks on the frontend, and AI models test
        edge cases with it during development and before releases. There is also a non-UI version that compiles
        design system code into a single self-contained HTML file, designed for AI models to build prototypes.
      </p>
    ),
    alts: {
      playgroundButton: "Playground app with a few lines of Vue code on the left and a rendered button on the right",
      playground: "Playground app with Vue code on the left and a rendered dashboard on the right",
    },
    caption:
      "The playground in its simplest, basic use with a single Button, then a full dashboard built only from design system components.",
  },

  mcp: {
    title: "MCP server",
    body: (
      <>
        <p>
          The MCP server gives AI models the knowledge they need to build interfaces with the design system. For every
          component it provides full documentation: props, slots, emits and usage examples.
        </p>
        <p>
          It also serves guidelines on how to use the design system in general. The documented usage examples take
          priority over any custom use of a component, and styling follows a fixed order:
        </p>
        <ol className="flex list-decimal flex-col gap-2 pl-6">
          <li>
            Basic props, such as <Token>variant</Token>, <Token>size</Token> and <Token>type</Token>.
          </li>
          <li>
            Detailed props, such as <Token>color</Token> and <Token>bg-color</Token>.
          </li>
          <li>Custom styling as the last resort: utility classes first, then a style block.</li>
        </ol>
      </>
    ),
  },

  testing: {
    title: "Testing, validation and AI governance",
    body: (
      <p>
        The design system has a whole set of tools that enforce standards and validate changes, from token
        validation (naming, contrast and more), through ESLint rules and typed props, to unit, integration and
        visual regression tests. Combined with the guidelines served by the MCP server, they keep AI-generated
        frontend code within tight boundaries.
      </p>
    ),
  },

  result: {
    title: "Result",
    body: (
      <>
        <p>
          Since the first release in March 2024, the library has shipped 165 versions and grown to over 50 components in
          5 visual modes, used across 6 company applications.
        </p>
        <p>
          Frontend and Figma stay synchronized through versioned design tokens. A new styling variant is a new
          Figma Mode rather than new code, design changes reach apps through one CLI command, and the team can
          prototype with AI on top of real components.
        </p>
      </>
    ),
  },
};
