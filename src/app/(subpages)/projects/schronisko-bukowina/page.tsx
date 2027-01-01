import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";

const project = getProject("schronisko-bukowina");

const STORE_URL = "https://schroniskobukowina.pl/";

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function SchroniskoBukowina() {
  return (
    <>
      <ProjectHeader project={project} />

      <Section title="About the store">
        <p>
          <a href={STORE_URL} className="underline">Schronisko Bukowina</a> is a Polish food company that runs a
          restaurant and an online store with its own preserves and ready meals, Italian products and gift sets.
          Today the store lists around 7,000 products and, according to the company, handles up to 3,000 parcels a
          day.
        </p>
      </Section>

      <Section title="My role">
        <p>
          It was a brand new store with a ready design. I built the entire frontend on my own, from the home page,
          through product lists and product pages, to the checkout, and maintained it after the launch. The team
          consisted of a project manager and two developers.
        </p>
      </Section>

      <Section title="Technology and performance">
        <p>
          The store runs on Magento with a custom theme based on Hyvä, which replaces Magento&apos;s default Luma
          frontend with Tailwind CSS and Alpine.js. We chose it because it is lighter and faster than Luma, which
          made it a great fit for a store of this size.
        </p>
        <p>
          On top of that, I used Lighthouse and Core Web Vitals to make the store even faster. Images are served
          mainly as WebP and loaded lazily, and each page loads only the scripts it needs.
        </p>
      </Section>
    </>
  );
}
