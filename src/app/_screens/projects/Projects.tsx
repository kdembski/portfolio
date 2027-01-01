import { projects } from "@/features/projects/data";
import ProjectCard from "@/features/projects/ProjectCard";
import type { Locale } from "@/shared/i18n/locale";

const labels = {
  en: { title: "Projects", all: "All projects" },
  pl: { title: "Projekty", all: "Wszystkie projekty" },
};

export default function Projects({ locale }: { locale: Locale }) {
  const { title, all } = labels[locale];

  return (
    <section>
      <h1>{title}</h1>
      <h2 className="sr-only">{all}</h2>
      <div className="grid gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} />
        ))}
      </div>
    </section>
  );
}
