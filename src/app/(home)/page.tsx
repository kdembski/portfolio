import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { SiNodedotjs, SiReact, SiTypescript, SiVuedotjs } from "react-icons/si";
import { projects } from "@/features/projects/data";
import ProjectCard from "@/features/projects/ProjectCard";
import { recommendations } from "@/features/recommendations/data";
import LinkedinRecommendationsLink from "@/features/recommendations/LinkedinRecommendationsLink";
import RecommendationCard from "@/features/recommendations/RecommendationCard";
import Timeline from "@/features/about/Timeline";
import { experience, primarySkills } from "@/features/about/data";

// Simple Icons (si) has the brand logos; keyed by primarySkills names, with brand colors.
const skillIcons = {
  TypeScript: [SiTypescript, "#3178C6"],
  React: [SiReact, "#3ABCE2"],
  "Vue 3": [SiVuedotjs, "#33A06F"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
} as const;

export default function Home() {
  return (
    <>
      <section className="pb-16">
        <h1 className="text-4xl font-semibold">Karol Dembski</h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Software Engineer with 5+ years of building web applications, design systems and the tooling around them.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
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
        <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-2 rounded-full bg-green-500" aria-hidden />
          Open to work · Wrocław / Remote
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
          <Link href="/contact" className="border border-foreground bg-foreground px-4 py-2 text-background hover:opacity-90">
            Get in touch
          </Link>
          <Link href="/about" className="border border-border-strong px-4 py-2 hover:bg-accent hover:text-accent-foreground">
            About me
          </Link>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Things I&apos;ve built</h2>
        <div className="mt-6 grid gap-4">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <Link href="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline">
          All projects <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-semibold">Where I&apos;ve worked</h2>
        <div className="mt-6">
          <Timeline
            items={experience.map((job) => ({
              icon: job.icon,
              period: job.period,
              title: job.role,
              subtitle: job.company,
              description: job.summary,
            }))}
          />
        </div>
        <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline">
          Full experience <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
      <section className="mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="text-2xl font-semibold">From people I&apos;ve worked with</h2>
          <LinkedinRecommendationsLink />
        </div>
        <div className="mt-6 grid gap-4">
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
        <Link href="/about#recommendations" className="mt-6 inline-flex items-center gap-2 text-sm font-medium underline">
          All recommendations <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
    </>
  );
}
