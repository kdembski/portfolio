import { en } from "@/app/_screens/projects/schronisko-bukowina/content.en";
import { pl } from "@/app/_screens/projects/schronisko-bukowina/content.pl";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import type { Locale } from "@/shared/i18n/locale";

const contents = { en, pl };

export default function SchroniskoBukowina({ locale }: { locale: Locale }) {
  const content = contents[locale];

  return (
    <>
      <ProjectHeader project={getProject("schronisko-bukowina")} locale={locale} />

      <Section title={content.store.title}>{content.store.body}</Section>

      <Section title={content.role.title}>{content.role.body}</Section>

      <Section title={content.technology.title}>{content.technology.body}</Section>
    </>
  );
}
