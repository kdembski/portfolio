import { en } from "@/app/_screens/projects/price-monitor/content.en";
import { pl } from "@/app/_screens/projects/price-monitor/content.pl";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import type { Locale } from "@/shared/i18n/locale";
import dealAlert from "@/app/_screens/projects/price-monitor/images/deal-alert.webp";
import allegroOffer from "@/app/_screens/projects/price-monitor/images/allegro-offer.webp";

const contents = { en, pl };

export default function PriceMonitor({ locale }: { locale: Locale }) {
  const content = contents[locale];

  return (
    <>
      <ProjectHeader project={getProject("price-monitor")} locale={locale} />

      <Section title={content.idea.title}>{content.idea.body}</Section>

      <Section title={content.role.title}>{content.role.body}</Section>

      <Section title={content.architecture.title}>{content.architecture.body}</Section>

      <Section title={content.scraping.title}>{content.scraping.body}</Section>

      <Section title={content.storage.title}>{content.storage.body}</Section>

      <Section title={content.anomalies.title}>{content.anomalies.body}</Section>

      <Section title={content.dealCheck.title}>
        {content.dealCheck.body}
        <Shots
          items={[
            { src: dealAlert, alt: content.dealCheck.alts.dealAlert },
            { src: allegroOffer, alt: content.dealCheck.alts.allegroOffer },
          ]}
          caption={content.dealCheck.caption}
        />
      </Section>

      <Section title={content.adminPanel.title}>{content.adminPanel.body}</Section>

      <Section title={content.operations.title}>{content.operations.body}</Section>

      <Section title={content.result.title}>{content.result.body}</Section>
    </>
  );
}
