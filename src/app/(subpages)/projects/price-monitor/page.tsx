import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import ProjectHeader from "@/features/projects/ProjectHeader";
import Section from "@/features/projects/Section";
import Shots from "@/features/projects/Shots";
import dealAlert from "@/app/(subpages)/projects/price-monitor/images/deal-alert.png";
import allegroOffer from "@/app/(subpages)/projects/price-monitor/images/allegro-offer.png";

const project = getProject("price-monitor");

const SCRAPER_REPO_URL = "https://github.com/kdembski/amazon-scraper";
const SERVER_REPO_URL = "https://github.com/kdembski/amazon-server";
const ADMIN_REPO_URL = "https://github.com/kdembski/amazon-admin";

export const metadata: Metadata = { title: project.title, description: project.summary };

export default function PriceMonitor() {
  return (
    <>
      <ProjectHeader project={project} />

      <Section title="Idea">
        <p>
          The same product can cost far less in one Amazon store than in the others, or drop well below its usual
          price for a short time. The idea is to catch those moments automatically: watch tens of millions of
          products in many countries around the clock and pick out the prices that stand out. Since most low prices
          are still not worth buying, AI then compares each promising one with offers from Polish shops, so only
          deals with a real chance of profit reach me while they still last.
        </p>
      </Section>

      <Section title="My role">
        <p>
          Private project (2024 - present), designed, built and run end to end: the scrapers, the backend, the
          admin panel, the AI analysis and the servers they run on. Today it monitors about 45 million products in 10
          Amazon stores and makes over 100 million requests a day.
        </p>
      </Section>

      <Section title="Architecture">
        <p>
          The system is split into three applications: a <a href={SCRAPER_REPO_URL} className="underline">scraper</a>,
          a <a href={SERVER_REPO_URL} className="underline">server</a> and
          an <a href={ADMIN_REPO_URL} className="underline">admin panel</a>. Scrapers are
          stateless. They pull work from the server, send results back and keep nothing locally, so adding capacity
          means starting another container. The server is a modular Express API with Prisma and MySQL, and a separate
          worker process runs the scheduled jobs, so reports, cleanups and backups stay out of the process that
          receives prices.
        </p>
      </Section>

      <Section title="Scraping">
        <p>
          <a href={SCRAPER_REPO_URL} className="underline">One TypeScript codebase</a> covers four sites and several modes. Two run continuously: one crawls category
          listings to discover new products, the other checks the price of every known product in every country. The
          rest work on demand and fetch product details or search Polish shops when the server asks for it.
        </p>
        <p>
          At this volume every byte and connection counts. Requests go over reused HTTP/2 connections, directly or
          through rotating proxies, and a download stops as soon as the needed part of the page has arrived. Each
          country has its own prioritized routes with a fallback, and a route that starts failing is paused
          automatically. Request rate, concurrency and batch size are set on the server and picked up by running
          scrapers within a minute, without a restart.
        </p>
      </Section>

      <Section title="Storing billions of prices">
        <p>
          The database holds around 2 billion prices. A new row is written only when a price changes, otherwise the
          last one is just marked as seen again. Results arrive in batches with an idempotency key, so a batch
          repeated after a network error is not stored twice, and one invalid price does not reject the rest. Old
          data is removed on a schedule.
        </p>
        <p>
          Exclusion rules keep accessories, spare parts and other low-value items out of the queue. They have their
          own small syntax with alternatives, wildcards and exceptions, and a changed rule is matched again only
          against the products it can affect.
        </p>
      </Section>

      <Section title="Anomaly detection">
        <p>
          Every stored price is checked in the background by two detectors. The country outlier detector converts
          prices to one currency and compares the cheapest country with a weighted median of the others. The price
          drop detector compares a new price with the lowest earlier one. Thresholds, price ranges and target
          channels are rules kept in the database, so they can be tuned without a deploy. A match is sent to Discord
          straight away or passed to the AI deal check first, and a country outlier is reported again only after the
          price falls further.
        </p>
      </Section>

      <Section title="AI deal check">
        <p>
          The deal check estimates what a product is really worth in Poland and whether it can be resold at a profit.
          It runs as a pipeline of three Claude models, each chosen for its task:
        </p>
        <ul className="flex list-disc flex-col gap-2 pl-6">
          <li>
            Sonnet reads the product details and writes search queries, which the scrapers run on Ceneo, Skąpiec and
            Allegro.
          </li>
          <li>Haiku compares product photos and drops offers that show something else.</li>
          <li>
            Opus picks the offers of the same product, works out pack sizes, rates each match and gives its own price
            estimate.
          </li>
        </ul>
        <p>
          The models never make the final decision. Their answers follow a strict JSON schema, and plain, tested code
          turns them into a sale price, profit, return and a verdict: buy, maybe or no. Only the first two reach
          Discord, which filters out about 80% of the checked alerts. The models run without any tools or access to
          server secrets, so instructions hidden on a scraped page cannot run anything or leak data. Every check is logged with its
          sources and reasoning, which makes wrong verdicts easy to trace and the prompts possible to improve.
        </p>
        <Shots
          items={[
            { src: dealAlert, alt: "Discord alert with a maybe verdict for a marker set: Amazon prices in five countries, the estimated value in Poland and two matched Allegro offers" },
            { src: allegroOffer, alt: "Allegro offer for the same marker set at 119 PLN" },
          ]}
          caption="A Discord alert for a marker set at 44.89 PLN, valued at 125.20 PLN, and one of the Allegro offers behind the valuation."
        />
      </Section>

      <Section title="Admin panel">
        <p>
          An <a href={ADMIN_REPO_URL} className="underline">Angular panel</a> built with signals, NgRx SignalStore and Angular Material shows what the system is doing.
          The overview covers scraped products, new and deleted ones and sent anomalies. The scrapers view shows the
          status and load of each scraper, along with attempts per item, captcha and error rates, wasted requests and
          transfer.
        </p>
      </Section>

      <Section title="Testing, deployment and AI-assisted operations">
        <p>
          Over 2,000 automated tests cover the three repositories, from unit tests to integration tests on a real
          MySQL in a container and end-to-end scraper runs against a fake shop. Every push to the main branch goes
          through CI and is then deployed automatically with Docker Compose. On shutdown, scrapers send the
          results they still hold before they exit.
        </p>
        <p>
          The repositories also contain skills for AI agents. With read-only access to production data, an agent can
          run a full health check, explain a drop in throughput or review past verdicts. It can also draft exclusion
          rules and test them with the production matcher, but nothing is applied without my approval.
        </p>
      </Section>

      <Section title="Result">
        <p>
          A system that runs around the clock and checks tens of millions of prices a day. The AI deal check narrows
          its alerts down to a few dozen deals a day, each with a valuation and the offers behind it. Capacity, detection rules
          and scraping limits can all be changed while it runs.
        </p>
      </Section>
    </>
  );
}
