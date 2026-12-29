import Link from "next/link";
import Chip from "@/shared/Chip";
import type { Project } from "@/features/projects/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block border border-border p-6 hover:bg-accent hover:text-accent-foreground"
    >
      <span aria-hidden className="border-beam" />
      <h3 className="font-semibold">{project.title}</h3>
      <p className="mt-1 text-muted-foreground">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </ul>
    </Link>
  );
}
