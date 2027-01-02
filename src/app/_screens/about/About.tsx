import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Chip from "@/shared/Chip";
import LinkedinRecommendationsLink from "@/features/recommendations/LinkedinRecommendationsLink";
import Recommendation from "@/features/recommendations/Recommendation";
import Timeline from "@/features/about/Timeline";
import { recommendations } from "@/features/recommendations/data";
import { experience, primarySkills, secondarySkills } from "@/features/about/data";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";
import lava from "@/app/_screens/about/images/lava.webp";

const contents = {
  en: {
    title: "About",
    intro: (
      <>
        <p>
          I&apos;m a Software Engineer from Wrocław with over 5 years of experience building web
          applications in TypeScript.
        </p>
        <p>
          I built a design system that keeps frontend and design in sync, and introduced AI into
          development and release processes. I have experience building business applications and
          e-commerce stores.
        </p>
        <p>
          On the side, I built a system that monitors prices of 45 million products and evaluates deals
          with AI.
        </p>
        <p>
          I want to keep deepening my frontend and design skills while growing toward backend
          development and AI.
        </p>
      </>
    ),
    experience: "Experience",
    designSystem: (link: ReactNode, parts: string) => <>Built the company&apos;s {link} from scratch: {parts}.</>,
    mainSkills: "Main skills",
    otherSkills: "Also worked with",
    education: { title: "Education", field: "Automation and Robotics", school: "Wrocław University of Science and Technology" },
    recommendations: "Recommendations",
    outside: {
      title: "Outside work",
      body: (
        <>
          <p>
            Away from the screen, I like to be outdoors. Hiking and nature walks are how I slow down
            and clear my head.
          </p>
          <p>
            I also enjoy games that require thinking and planning ahead, like strategy, logic and card games.
          </p>
        </>
      ),
      dogAlt: "Six photos of Lava, a black dog with amber eyes",
      dogCaption: "Lava, my dog",
    },
  },
  pl: {
    title: "O mnie",
    intro: (
      <>
        <p>
          Jestem Software Engineerem z Wrocławia z ponad 5-letnim doświadczeniem w tworzeniu aplikacji
          webowych w TypeScripcie.
        </p>
        <p>
          Zbudowałem design system, który utrzymuje spójność frontendu i designu, oraz wprowadziłem AI do
          tworzenia i wydawania oprogramowania. Mam doświadczenie w tworzeniu aplikacji biznesowych i sklepów
          internetowych.
        </p>
        <p>
          Po godzinach zbudowałem system, który monitoruje ceny 45 milionów produktów i ocenia okazje z
          pomocą AI.
        </p>
        <p>
          Chcę dalej pogłębiać umiejętności z zakresu frontendu i designu, a jednocześnie rozwijać się w
          kierunku backendu i AI.
        </p>
      </>
    ),
    experience: "Doświadczenie",
    designSystem: (link: ReactNode, parts: string) => <>Zbudowałem od podstaw firmowy {link}: {parts}.</>,
    mainSkills: "Główne umiejętności",
    otherSkills: "Pracowałem też z",
    education: { title: "Wykształcenie", field: "Automatyka i Robotyka", school: "Politechnika Wrocławska" },
    recommendations: "Rekomendacje",
    outside: {
      title: "Po pracy",
      body: (
        <>
          <p>
            Z dala od ekranu lubię spędzać czas na świeżym powietrzu. Najlepiej resetuję głowę w górach
            albo na spacerze, gdzieś bliżej natury.
          </p>
          <p>
            Lubię też gry, które wymagają myślenia i planowania: strategiczne, logiczne i karciane.
          </p>
        </>
      ),
      dogAlt: "Sześć zdjęć Lavy, czarnego psa o bursztynowych oczach",
      dogCaption: "Lava, mój pies",
    },
  },
};

export default function About({ locale }: { locale: Locale }) {
  const content = contents[locale];

  return (
    <>
      <section>
        <h1>{content.title}</h1>
        {content.intro}
      </section>

      <section>
        <h2>{content.experience}</h2>
        <Timeline
          items={experience.map((job) => ({
            icon: job.icon,
            period: job.period[locale],
            title: job.role,
            subtitle: job.company,
            description: (
              <ul className="list-disc space-y-1 pl-6">
                {job.parts && (
                  <li>
                    {content.designSystem(
                      <Link href={getLocalePath(locale, "/projects/design-system")} className="underline">design system</Link>,
                      job.parts[locale].join(", "),
                    )}
                  </li>
                )}
                {job.points[locale].map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </section>

      <section>
        <h2>{content.mainSkills}</h2>
        <ul className="flex flex-wrap gap-2">
          {primarySkills.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm text-muted-foreground">{content.otherSkills}</h3>
          <ul className="flex flex-wrap gap-2">
            {secondarySkills.map((skill) => (
              <Chip key={skill}>{skill}</Chip>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2>{content.education.title}</h2>
        <div>
          <p className="text-xs text-muted-foreground">2015 - 2020</p>
          <p className="font-semibold">{content.education.field}</p>
          <p className="text-sm text-muted-foreground">{content.education.school}</p>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="recommendations" className="scroll-mt-8">{content.recommendations}</h2>
          <LinkedinRecommendationsLink locale={locale} />
        </div>
        <div className="grid gap-4">
          {recommendations.map((r) => (
            <Recommendation key={r.name} r={r} />
          ))}
        </div>
      </section>

      <section>
        <h2>{content.outside.title}</h2>
        {content.outside.body}
        <figure className="flex flex-col gap-4">
          {/* Wider than the text column; edge to edge on small screens. */}
          <div className="-mx-3 sm:-mx-6 lg:-mx-16">
            <Image src={lava} alt={content.outside.dogAlt} />
          </div>
          <figcaption className="text-sm text-muted-foreground">{content.outside.dogCaption}</figcaption>
        </figure>
      </section>
    </>
  );
}
