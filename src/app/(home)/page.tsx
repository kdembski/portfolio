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

// Simple Icons (si) has the brand logos; keyed by primarySkills names, with brand colors.
const skillIcons = {
  TypeScript: [SiTypescript, "#3178C6"],
  React: [SiReact, "#3ABCE2"],
  "Vue 3": [SiVuedotjs, "#33A06F"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
} as const;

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

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold">Karol Dembski</h1>
        <p className="max-w-xl font-mono text-base text-muted-foreground">
          Software Engineer with <span className="text-primary-700 dark:text-primary">5+ years</span> of building web applications, design systems and the tooling around them.
        </p>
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
        <Availability />
        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <Link href="/contact" className="border border-foreground bg-foreground px-4 py-2 text-background hover:opacity-90">
            Get in touch
          </Link>
          <Link href="/about" className="border border-border-strong px-4 py-2 hover:bg-accent hover:text-accent-foreground">
            About me
          </Link>
        </div>
        <div className="pt-4">
          <RecommendationHighlight />
        </div>
      </section>
      <HomeSection title="Things I've built" href="/projects" linkLabel="All projects">
        <div className="grid gap-4">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </HomeSection>
      <HomeSection title="Where I've worked" href="/about" linkLabel="Full experience">
        <Timeline
          items={experience.map((job) => ({
            icon: job.icon,
            period: job.period,
            title: job.role,
            subtitle: job.company,
            description: job.summary,
          }))}
        />
      </HomeSection>
      <HomeSection title="From people I've worked with" href="/about#recommendations" linkLabel="All recommendations">
        <div className="grid gap-4">
          {recommendations.filter((r) => r.quotes).map((r) => (
            <RecommendationCard key={r.name} r={r} note="translated from Polish">
              <div className="space-y-3">
                {r.quotes?.map((q) => (
                  <blockquote key={q}>“{q}”</blockquote>
                ))}
              </div>
            </RecommendationCard>
          ))}
        </div>
        <div>
          <LinkedinRecommendationsLink />
        </div>
      </HomeSection>
    </div>
  );
}
