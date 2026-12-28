import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import Chip from "@/app/components/Chip";
import type { Project } from "../data";

export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <header>
      <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:underline">
        <LuArrowLeft size={16} aria-hidden /> All projects
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">{project.title}</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </ul>
      <div className="mt-4 flex gap-4 text-sm font-medium">
        {project.demo && <a href={project.demo} className="underline">Live demo</a>}
        {project.repo && <a href={project.repo} className="underline">Source code</a>}
      </div>
    </header>
  );
}
