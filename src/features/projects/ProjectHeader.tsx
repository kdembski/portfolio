import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import Chip from "@/shared/Chip";
import type { Project } from "@/features/projects/data";

export default function ProjectHeader({ project }: { project: Project }) {
  return (
    <header>
      <Link href="/projects" className="inline-flex self-start items-center gap-2 text-sm text-muted-foreground hover:underline">
        <LuArrowLeft size={16} aria-hidden /> All projects
      </Link>
      <h1>{project.title}</h1>
      <p className="text-base text-muted-foreground">{project.summary}</p>
      <ul className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </ul>
      {(project.demo || project.repo) && (
        <div className="flex gap-4 text-sm font-medium">
          {project.demo && <a href={project.demo} className="underline">Live demo</a>}
          {project.repo && <a href={project.repo} className="underline">Source code</a>}
        </div>
      )}
    </header>
  );
}
