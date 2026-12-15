import type { Metadata } from "next";
import { projects } from "./data";
import ProjectCard from "./components/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <div className="mt-8 grid gap-4">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
