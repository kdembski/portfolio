import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { projects } from "./projects/data";
import ProjectCard from "./projects/components/ProjectCard";
import { recommendations } from "./recommendations";
import Recommendation from "./components/Recommendation";

export default function Home() {
  return (
    <>
      <section className="pb-12">
        <h1 className="text-4xl font-semibold tracking-tight">Hi, I&apos;m Karol.</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Software Engineer with 5+ years of building web applications, design systems and the tooling around them.
        </p>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Things I&apos;ve built</h2>
        <div className="mt-6 grid gap-4">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <Link href="/projects" className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline">
          All projects <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-semibold">From people I&apos;ve worked with</h2>
        <div className="mt-6 grid gap-4">
          {recommendations.map((r) => (
            <Recommendation key={r.name} r={r} />
          ))}
        </div>
      </section>
    </>
  );
}
