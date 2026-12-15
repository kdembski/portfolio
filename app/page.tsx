import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { projects } from "./projects/data";
import ProjectCard from "./projects/components/ProjectCard";
import { recommendations } from "./recommendations";
import { experience, primarySkills } from "./about/data";

// Figures from the Design System project page.
const stats = [
  ["5+", "years building web apps"],
  ["50+", "components in the design system"],
  ["165", "library releases since 2024"],
];

export default function Home() {
  return (
    <>
      <section className="pb-12">
        <h1 className="text-4xl font-semibold tracking-tight">Hi, I&apos;m Karol.</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Software Engineer with 5+ years of building web applications, design systems and the tooling around them.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
          <span className="size-2 rounded-full bg-green-500" aria-hidden />
          Open to work · Wrocław / Remote
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
          <a href="#contact" className="bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
            Get in touch
          </a>
          <Link href="/about" className="border border-zinc-300 px-4 py-2 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
            About me
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-4">
          {stats.map(([value, label]) => (
            <div key={label}>
              <p className="text-3xl font-semibold tracking-tight">{value}</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 font-mono text-sm text-zinc-700 dark:text-zinc-300">{primarySkills.join(" · ")}</p>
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
        <h2 className="text-2xl font-semibold">Experience</h2>
        <ul className="mt-6 grid gap-3">
          {experience.map((job) => (
            <li key={job.company} className="flex flex-wrap justify-between gap-x-4">
              <span className="font-semibold">
                {job.role} · <span className="font-normal">{job.company}</span>
              </span>
              <span className="text-sm text-zinc-500">{job.period}</span>
            </li>
          ))}
        </ul>
        <Link href="/about" className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline">
          Full experience <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
      <section className="mt-16">
        <h2 className="text-2xl font-semibold">From people I&apos;ve worked with</h2>
        <div className="mt-6 grid gap-4">
          {recommendations.filter((r) => r.quote).map((r) => (
            <figure key={r.name} className="border border-zinc-200 p-5 dark:border-zinc-800">
              <blockquote className="leading-7 text-zinc-700 dark:text-zinc-300">“{r.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{r.name}</span>
                <span className="text-zinc-500"> · {r.headline}</span>
                <span className="block text-zinc-500">{r.context} · translated from Polish</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link href="/about#recommendations" className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline">
          All recommendations <LuArrowRight size={16} aria-hidden />
        </Link>
      </section>
    </>
  );
}
