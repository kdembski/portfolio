import type { ReactNode } from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { SiNodedotjs, SiReact, SiTypescript, SiVuedotjs } from "react-icons/si";
import Availability from "@/shared/Availability";
import { projects } from "@/features/projects/data";
import ProjectCard from "@/features/projects/ProjectCard";
import { recommendations } from "@/features/recommendations/data";
import LinkedinRecommendationsLink from "@/features/recommendations/LinkedinRecommendationsLink";
import RecommendationCard from "@/features/recommendations/RecommendationCard";
import RecommendationHighlight from "@/features/recommendations/RecommendationHighlight";
import Timeline from "@/features/about/Timeline";
import { experience, primarySkills } from "@/features/about/data";
import LanguageSwitch from "@/features/layout/LanguageSwitch";
import ThemeToggle from "@/features/layout/ThemeToggle";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

// Simple Icons (si) has the brand logos; keyed by primarySkills names, with brand colors.
const skillIcons = {
  TypeScript: [SiTypescript, "#3178C6"],
  React: [SiReact, "#3ABCE2"],
  "Vue 3": [SiVuedotjs, "#33A06F"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
} as const;

const contents = {
  en: {
    intro: (
      <>
        Software Engineer with <span className="text-primary-text">5+ years</span> of building web applications, design systems and the tooling around them.
      </>
    ),
    contact: "Get in touch",
    about: "About me",
    projects: { title: "Things I've built", linkLabel: "All projects" },
    experience: { title: "Where I've worked", linkLabel: "Full experience" },
    recommendations: { title: "From people I've worked with", linkLabel: "All recommendations" },
    quoteNote: "translated from Polish",
    quoteMarks: ["“", "”"],
  },
  pl: {
    intro: (
      <>
        Software Engineer z <span className="text-primary-text">ponad 5-letnim</span> doświadczeniem w tworzeniu aplikacji webowych, design systemów i narzędzi wokół nich.
      </>
    ),
    contact: "Skontaktuj się",
    about: "O mnie",
    projects: { title: "Co zbudowałem", linkLabel: "Wszystkie projekty" },
    experience: { title: "Gdzie pracowałem", linkLabel: "Całe doświadczenie" },
    recommendations: { title: "Co mówią współpracownicy", linkLabel: "Wszystkie rekomendacje" },
    quoteNote: undefined,
    quoteMarks: ["„", "”"],
  },
};

interface HomeSectionProps {
  title: string;
  href: string;
  linkLabel: string;
  children: ReactNode;
}

function HomeSection({ title, href, linkLabel, children }: HomeSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
        <h2 className="font-mono text-muted-foreground">{title}</h2>
        <Link href={href} className="inline-flex items-center gap-2 font-medium underline">
          {linkLabel} <LuArrowRight size={16} aria-hidden />
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function Home({ locale }: { locale: Locale }) {
  const content = contents[locale];
  const [openQuote, closeQuote] = content.quoteMarks;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-16 px-3 sm:px-6 py-16">
      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-6">
          <h1 className="text-4xl font-semibold">Karol Dembski</h1>
          <div className="flex items-center gap-4">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
        <p className="text-balance font-mono text-base text-muted-foreground">{content.intro}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {primarySkills.map((skill) => {
            const [Icon, color] = skillIcons[skill];
            return (
              <li key={skill} className="inline-flex items-center gap-2">
                <Icon size={16} color={color} aria-hidden />
                {skill}
              </li>
            );
          })}
        </ul>
        <Availability locale={locale} />
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <Link href={getLocalePath(locale, "/contact")} className="border border-foreground bg-foreground px-4 py-2 text-background hover:opacity-90">
            {content.contact}
          </Link>
          <Link href={getLocalePath(locale, "/about")} className="border border-border-strong px-4 py-2 hover:bg-accent hover:text-accent-foreground">
            {content.about}
          </Link>
        </div>
        <div className="pt-4">
          <RecommendationHighlight locale={locale} note={content.quoteNote} />
        </div>
      </section>
      <HomeSection {...content.projects} href={getLocalePath(locale, "/projects")}>
        <div className="grid gap-4">
          {projects.slice(0, 2).map((p) => (
            <ProjectCard key={p.slug} project={p} locale={locale} />
          ))}
        </div>
      </HomeSection>
      <HomeSection {...content.experience} href={getLocalePath(locale, "/about")}>
        <Timeline
          items={experience.map((job) => ({
            icon: job.icon,
            period: job.period[locale],
            title: job.role,
            subtitle: job.company,
            description: job.summary[locale],
          }))}
        />
      </HomeSection>
      <HomeSection {...content.recommendations} href={getLocalePath(locale, "/about#recommendations")}>
        <div className="grid gap-4">
          {recommendations.filter((r) => r.quotes).map((r) => (
            <RecommendationCard key={r.name} r={r} locale={locale} note={content.quoteNote}>
              <div className="space-y-3">
                {r.quotes?.[locale].map((q) => (
                  <blockquote key={q}>{openQuote}{q}{closeQuote}</blockquote>
                ))}
              </div>
            </RecommendationCard>
          ))}
        </div>
        <div>
          <LinkedinRecommendationsLink locale={locale} />
        </div>
      </HomeSection>
    </main>
  );
}
