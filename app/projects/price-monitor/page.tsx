import type { Metadata } from "next";
import { getProject } from "../data";
import ProjectHeader from "../components/ProjectHeader";

const project = getProject("price-monitor");

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function PriceMonitor() {
  return (
    <article>
      <ProjectHeader project={project} />

      <section className="mt-8">
        <h2 className="text-xl font-semibold">My role</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Private project (2024 – present), designed and built end to end. Repositories: scraper, admin, server.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Problem</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Spotting unusual price drops means collecting prices from many sources continuously and reliably.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Approach</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          Distributed, stateless scrapers in TypeScript collect product prices through rotating proxies. A
          modular REST API (Express, Prisma, MySQL) stores prices and detects anomalies. An Angular admin panel
          shows scraping statistics and scraper status. Everything runs in containers.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Result</h2>
        <p className="mt-2 leading-7 text-zinc-700 dark:text-zinc-300">
          A running system that collects prices and flags anomalies, with live visibility into scraper health.
        </p>
      </section>
    </article>
  );
}
