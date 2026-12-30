import Link from "next/link";
import Chip from "@/shared/Chip";
import type { Project } from "@/features/projects/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block border border-border p-6 hover:bg-accent hover:text-accent-foreground"
    >
      {/* Hover corner markers, mascot green. */}
      <span aria-hidden className="absolute -right-1.5 -top-1.5 hidden size-4 border-r-3 border-t-3 border-primary group-hover:block [--drift:4px_-4px] motion-safe:animate-drift" />
      <span aria-hidden className="absolute -bottom-1.5 -left-1.5 hidden size-4 border-b-3 border-l-3 border-primary group-hover:block [--drift:-4px_4px] motion-safe:animate-drift" />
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
