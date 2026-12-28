import type { Metadata } from "next";
import Chip from "@/app/components/Chip";
import LinkedinRecommendationsLink from "@/app/components/LinkedinRecommendationsLink";
import Recommendation from "../components/Recommendation";
import Timeline from "@/app/components/Timeline";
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
      <div className="mt-4">
        <Timeline
          items={experience.map((job) => ({
            icon: job.icon,
            period: job.period,
            title: job.role,
            subtitle: job.company,
            description: (
              <ul className="list-disc space-y-1 pl-5">
                {job.parts && (
                  <li>
                    {job.intro}
                    <ul className="mt-1 list-[circle] space-y-1 pl-5">
                      {job.parts.map((part) => (
                        <li key={part}>{part}</li>
                      ))}
                    </ul>
                  </li>
                )}
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>

      <h2 className="mt-10 text-xl font-semibold">Main skills</h2>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {primarySkills.map((skill) => (
          <Chip key={skill}>{skill}</Chip>
        ))}
      </ul>
      <h3 className="mt-6 font-semibold">Also worked with</h3>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {secondarySkills.map((skill) => (
          <Chip key={skill}>{skill}</Chip>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Education</h2>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">
        Automation and Robotics, Wrocław University of Science and Technology (2015 - 2020)
      </p>

      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="recommendations" className="scroll-mt-8 text-xl font-semibold">Recommendations</h2>
        <LinkedinRecommendationsLink />
      </div>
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
