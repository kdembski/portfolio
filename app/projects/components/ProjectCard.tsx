import Link from "next/link";
import Chip from "@/app/components/Chip";
import type { Project } from "../data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="block border border-zinc-200 p-5 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
    >
      <h3 className="font-semibold">{project.title}</h3>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </ul>
    </Link>
  );
}
