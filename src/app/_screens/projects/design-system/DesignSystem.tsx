import { en } from "@/app/_screens/projects/design-system/content.en";
import { pl } from "@/app/_screens/projects/design-system/content.pl";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import type { Locale } from "@/shared/i18n/locale";
import tokensPalette from "@/app/_screens/projects/design-system/images/tokens-palette.webp";
import tokensButton from "@/app/_screens/projects/design-system/images/tokens-button.webp";
import tokensInput from "@/app/_screens/projects/design-system/images/tokens-input.webp";
import tokensNotification from "@/app/_screens/projects/design-system/images/tokens-notification.webp";
import figmaList from "@/app/_screens/projects/design-system/images/figma-list.webp";
import figmaButton from "@/app/_screens/projects/design-system/images/figma-button.webp";
import figmaButtonIcon from "@/app/_screens/projects/design-system/images/figma-button-icon.webp";
import figmaPopup from "@/app/_screens/projects/design-system/images/figma-popup.webp";
import figmaNotification from "@/app/_screens/projects/design-system/images/figma-notification.webp";
import figmaChip from "@/app/_screens/projects/design-system/images/figma-chip.webp";
import figmaTextField from "@/app/_screens/projects/design-system/images/figma-text-field.webp";
import figmaDatePicker from "@/app/_screens/projects/design-system/images/figma-date-picker.webp";
import storybook from "@/app/_screens/projects/design-system/images/storybook.webp";
import exampleButton from "@/app/_screens/projects/design-system/images/example-button.webp";
import exampleAsidePanel from "@/app/_screens/projects/design-system/images/example-aside-panel.webp";
import exampleTabs from "@/app/_screens/projects/design-system/images/example-tabs.webp";
import exampleSelect from "@/app/_screens/projects/design-system/images/example-select.webp";
import exampleTimeline from "@/app/_screens/projects/design-system/images/example-timeline.webp";
import exampleAlert from "@/app/_screens/projects/design-system/images/example-alert.webp";
import playgroundButton from "@/app/_screens/projects/design-system/images/playground-button.webp";
import playground from "@/app/_screens/projects/design-system/images/playground.webp";

const contents = { en, pl };

export default function DesignSystem({ locale }: { locale: Locale }) {
  const content = contents[locale];

  return (
    <>
      <ProjectHeader project={getProject("design-system")} locale={locale} />

      <Section title={content.problem.title}>{content.problem.body}</Section>

      <Section title={content.role.title}>{content.role.body}</Section>

      <Section title={content.result.title}>{content.result.body}</Section>

      <Section title={content.tokens.title}>
        {content.tokens.body}
        <Shots
          items={[
            { src: tokensPalette, alt: content.tokens.alts.tokensPalette },
            { src: tokensButton, alt: content.tokens.alts.tokensButton },
            { src: tokensInput, alt: content.tokens.alts.tokensInput },
            { src: tokensNotification, alt: content.tokens.alts.tokensNotification },
          ]}
          caption={content.tokens.caption}
        />
      </Section>

      <Section title={content.figma.title}>
        {content.figma.body}
        <Shots
          filled
          items={[
            { src: figmaList, alt: content.figma.alts.figmaList },
            { src: figmaButton, alt: content.figma.alts.figmaButton },
            { src: figmaButtonIcon, alt: content.figma.alts.figmaButtonIcon },
            { src: figmaPopup, alt: content.figma.alts.figmaPopup },
            { src: figmaNotification, alt: content.figma.alts.figmaNotification },
            { src: figmaChip, alt: content.figma.alts.figmaChip },
            { src: figmaTextField, alt: content.figma.alts.figmaTextField },
            { src: figmaDatePicker, alt: content.figma.alts.figmaDatePicker },
          ]}
          caption={content.figma.caption}
        />
      </Section>

      <Section title={content.plugin.title}>{content.plugin.body}</Section>

      <Section title={content.api.title}>{content.api.body}</Section>

      <Section title={content.library.title}>
        {content.library.body}
        <Shots
          items={[
            { src: storybook, alt: content.library.alts.storybook },
            { src: exampleButton, alt: content.library.alts.exampleButton },
            { src: exampleAsidePanel, alt: content.library.alts.exampleAsidePanel },
            { src: exampleTabs, alt: content.library.alts.exampleTabs },
            { src: exampleSelect, alt: content.library.alts.exampleSelect },
            { src: exampleTimeline, alt: content.library.alts.exampleTimeline },
            { src: exampleAlert, alt: content.library.alts.exampleAlert },
          ]}
          caption={content.library.caption}
        />
      </Section>

      <Section title={content.playground.title}>
        {content.playground.body}
        <Shots
          items={[
            { src: playgroundButton, alt: content.playground.alts.playgroundButton },
            { src: playground, alt: content.playground.alts.playground },
          ]}
          caption={content.playground.caption}
        />
      </Section>

      <Section title={content.mcp.title}>{content.mcp.body}</Section>

      <Section title={content.testing.title}>{content.testing.body}</Section>
    </>
  );
}
