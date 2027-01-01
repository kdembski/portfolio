import Link from "next/link";
import Chip from "@/shared/Chip";
import type { Project } from "@/features/projects/data";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

export default function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <Link
      href={getLocalePath(locale, `/projects/${project.slug}`)}
      className="group relative block border border-border p-6 hover:bg-accent hover:text-accent-foreground"
    >
      {/* Hover corner markers, mascot green. */}
      <span aria-hidden className="absolute -right-1.5 -top-1.5 hidden size-4 border-r-3 border-t-3 border-primary group-hover:block [--drift:4px_-4px] motion-safe:animate-drift" />
      <span aria-hidden className="absolute -bottom-1.5 -left-1.5 hidden size-4 border-b-3 border-l-3 border-primary group-hover:block [--drift:-4px_4px] motion-safe:animate-drift" />
      <h3 className="font-semibold">{project.title[locale]}</h3>
      <p className="mt-1 text-muted-foreground">{project.summary[locale]}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </ul>
    </Link>
  );
}
