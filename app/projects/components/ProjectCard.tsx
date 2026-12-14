import Link from "next/link";
import type { Project } from "../data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block rounded-lg border border-zinc-200 p-5 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
    >
      <h3 className="font-semibold">{project.title}</h3>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{project.summary}</p>
      <p className="mt-3 font-mono text-sm text-zinc-500">{project.stack.join(" · ")}</p>
    </Link>
  );
}
