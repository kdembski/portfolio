import Link from "next/link";
import { projects } from "./projects/data";
import ProjectCard from "./projects/ProjectCard";

export default function Home() {
  return (
    <>
      <section className="py-12">
        {/* TODO: replace placeholders */}
        <h1 className="text-4xl font-semibold tracking-tight">Hi, I&apos;m Your Name.</h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Software developer building fast, reliable web apps. One sentence on what you do best.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full bg-foreground px-5 py-2.5 font-medium text-background"
        >
          Get in touch
        </a>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Selected projects</h2>
        <div className="mt-6 grid gap-4">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <Link href="/projects" className="mt-6 inline-block text-sm font-medium underline">
          All projects →
        </Link>
      </section>
    </>
  );
}
