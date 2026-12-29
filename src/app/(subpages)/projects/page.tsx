import type { Metadata } from "next";
import { projects } from "@/features/projects/data";
import ProjectCard from "@/features/projects/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <h2 className="sr-only">All projects</h2>
      <div className="grid gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
