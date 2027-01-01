import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import christmasCard from "@/app/(subpages)/projects/lamy/images/christmas-card.webp";

const project = getProject("lamy");

const COMPANY_URL = "https://www.lamy.com/en-de/company";

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function Lamy() {
  return (
    <>
      <ProjectHeader project={project} />

      <Section title="About the store">
        <p>
          Lamy is a German maker of fountain pens and other writing instruments, founded in 1930. During my time on
          the project its online store ran on Magento, with separate versions for many countries.
        </p>
        <p>
          Lamy <a href={COMPANY_URL} className="underline">is present</a> in more than 80 countries, with over 15,600
          points of sale and around 200 stores of its own brand. Its German online store today lists more than 200
          products in over 1,000 variants, such as colors and nib grades.
        </p>
      </Section>

      <Section title="My role">
        <p>
          For about a year and a half I maintained and developed the stores for five countries: Germany, France,
          Spain, Portugal and Australia. It was fullstack work with a focus on the frontend.
        </p>
        <p>
          There were three developers on our side, while product management was on Lamy&apos;s side. We worked with
          the client directly, in English.
        </p>
        <Shots
          items={[
            { src: christmasCard, alt: "Handwritten Christmas card: Dear Karol, Thank you for your great work for Lamy in 2022! Without your support on the UX/UI project we wouldn't have made it! We are looking forward to continuing next year with more exciting projects for Lamy! Have a merry Christmas and a happy new year, Miriam & Nadine" },
          ]}
          caption="A Christmas card from Lamy, 2022: “Without your support on the UX/UI project we wouldn't have made it!”"
        />
      </Section>

      <Section title="Technology and performance">
        <p>
          The stores used Magento&apos;s Luma theme. On the frontend I worked with Less, Knockout and jQuery, and on
          the backend with PHP.
        </p>
        <p>
          Part of the work was making the stores faster. Guided by Lighthouse and Core Web Vitals, I optimized
          images, mainly by converting them to WebP, added lazy loading and limited the JavaScript loaded on each
          page to the scripts it needs.
        </p>
      </Section>
    </>
  );
}
