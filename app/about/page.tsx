import type { Metadata } from "next";
import Recommendation from "../components/Recommendation";
import { recommendations } from "../recommendations";
import { experience, primarySkills, secondarySkills } from "./data";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-6 text-base leading-7 text-zinc-700 dark:text-zinc-300">
        I&apos;m a Software Engineer from Wrocław with over 5 years of experience building web
        applications in TypeScript. I built a design system
        that keeps frontend and design in sync, and introduced AI into
        development and release processes. I have experience building business applications and
        e-commerce stores. I want to keep deepening my frontend and design skills while growing toward
        backend development and AI.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Experience</h2>
      {experience.map((job) => (
        <div key={job.company} className="mt-5">
          <div className="flex flex-wrap justify-between gap-x-4">
            <h3 className="font-semibold">
              {job.role} · <span className="font-normal">{job.company}</span>
            </h3>
            <span className="text-sm text-zinc-500">{job.period}</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
            {job.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="mt-10 text-xl font-semibold">Main skills</h2>
      <p className="mt-2 font-mono text-zinc-700 dark:text-zinc-300">{primarySkills.join(" · ")}</p>
      <h2 className="mt-6 text-xl font-semibold">Also worked with</h2>
      <p className="mt-2 font-mono text-zinc-700 dark:text-zinc-300">{secondarySkills.join(" · ")}</p>

      <h2 className="mt-10 text-xl font-semibold">Education</h2>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Automation and Robotics, Wrocław University of Science and Technology (2015 - 2020)
      </p>

      <h2 id="recommendations" className="mt-10 scroll-mt-8 text-xl font-semibold">Recommendations</h2>
      <div className="mt-4 grid gap-4">
        {recommendations.map((r) => (
          <Recommendation key={r.name} r={r} />
        ))}
      </div>

      <h2 className="mt-10 text-xl font-semibold">Outside work</h2>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Hiking and nature walks; strategy, logic and card games.
      </p>
    </>
  );
}
