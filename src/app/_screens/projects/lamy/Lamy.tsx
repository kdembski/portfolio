import { en } from "@/app/_screens/projects/lamy/content.en";
import { pl } from "@/app/_screens/projects/lamy/content.pl";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import type { Locale } from "@/shared/i18n/locale";
import christmasCard from "@/app/_screens/projects/lamy/images/christmas-card.webp";

const contents = { en, pl };

export default function Lamy({ locale }: { locale: Locale }) {
  const content = contents[locale];

  return (
    <>
      <ProjectHeader project={getProject("lamy")} locale={locale} />

      <Section title={content.store.title}>{content.store.body}</Section>

      <Section title={content.role.title}>
        {content.role.body}
        <Shots
          items={[
            { src: christmasCard, alt: content.role.alts.christmasCard },
          ]}
          caption={content.role.caption}
        />
      </Section>

      <Section title={content.technology.title}>{content.technology.body}</Section>
    </>
  );
}
