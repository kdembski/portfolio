import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import { notFound } from "next/navigation";
import { projects } from "../data";

// Static export: only slugs from data.ts exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject(params);
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  const sections = [
    ["My role", project.role],
    ["Problem", project.problem],
    ["Approach", project.approach],
    ["Result", project.result],
    ["Lessons", project.lessons],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <article>
      <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
        <LuArrowLeft size={16} aria-hidden /> All projects
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{project.title}</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{project.summary}</p>
      <p className="mt-3 font-mono text-sm text-zinc-500">{project.stack.join(" · ")}</p>
      <div className="mt-4 flex gap-4 text-sm font-medium">
        {project.demo && <a href={project.demo} className="underline">Live demo</a>}
        {project.repo && <a href={project.repo} className="underline">Source code</a>}
      </div>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-xl font-semibold">{heading}</h2>
          <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">{text}</p>
        </section>
      ))}
    </article>
  );
}
