import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import ChipList from "@/shared/ChipList";
import type { Project } from "@/features/projects/data";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

const labels = {
  en: { all: "All projects", demo: "Live demo", repo: "Source code" },
  pl: { all: "Wszystkie projekty", demo: "Wersja demo", repo: "Kod źródłowy" },
};

export default function ProjectHeader({ project, locale }: { project: Project; locale: Locale }) {
  const { all, demo, repo } = labels[locale];

  return (
    <header>
      <Link href={getLocalePath(locale, "/projects")} className="inline-flex self-start items-center gap-2 text-sm text-muted-foreground hover:underline">
        <LuArrowLeft size={16} aria-hidden /> {all}
      </Link>
      <h1>{project.title[locale]}</h1>
      <p className="text-base text-muted-foreground">{project.summary[locale]}</p>
      <ChipList items={project.stack} />
      {(project.demo || project.repo) && (
        <div className="flex gap-4 text-sm font-medium">
          {project.demo && <a href={project.demo} className="underline">{demo}</a>}
          {project.repo && <a href={project.repo} className="underline">{repo}</a>}
        </div>
      )}
    </header>
  );
}
