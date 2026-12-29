import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";

const project = getProject("price-monitor");

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function PriceMonitor() {
  return (
    <>
      <ProjectHeader project={project} />

      <section>
        <h2>My role</h2>
        <p>
          Private project (2024 - present), designed and built end to end. Repositories: scraper, admin, server.
        </p>
      </section>

      <section>
        <h2>Problem</h2>
        <p>
          Spotting unusual price drops means collecting prices from many sources continuously and reliably.
        </p>
      </section>

      <section>
        <h2>Approach</h2>
        <p>
          Distributed, stateless scrapers in TypeScript collect product prices through rotating proxies. A
          modular REST API (Express, Prisma, MySQL) stores prices and detects anomalies. An Angular admin panel
          shows scraping statistics and scraper status. Everything runs in containers.
        </p>
      </section>

      <section>
        <h2>Result</h2>
        <p>
          A running system that collects prices and flags anomalies, with live visibility into scraper health.
        </p>
      </section>
    </>
  );
}
