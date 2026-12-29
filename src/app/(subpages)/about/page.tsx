import type { Metadata } from "next";
import Chip from "@/shared/Chip";
import LinkedinRecommendationsLink from "@/features/recommendations/LinkedinRecommendationsLink";
import Recommendation from "@/features/recommendations/Recommendation";
import Timeline from "@/features/about/Timeline";
import { recommendations } from "@/features/recommendations/data";
import { experience, primarySkills, secondarySkills } from "@/features/about/data";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <h1 className="text-3xl font-semibold">About</h1>
      <div className="mt-6 flex flex-col gap-4 text-base">
        <p>
          I&apos;m a Software Engineer from Wrocław with over 5 years of experience building web
          applications in TypeScript.
        </p>
        <p>
          I built a design system that keeps frontend and design in sync, and introduced AI into
          development and release processes. I have experience building business applications and
          e-commerce stores.
        </p>
        <p>
          I want to keep deepening my frontend and design skills while growing toward backend
          development and AI.
        </p>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Experience</h2>
      <div className="mt-4">
        <Timeline
          items={experience.map((job) => ({
            icon: job.icon,
            period: job.period,
            title: job.role,
            subtitle: job.company,
            description: (
              <ul className="list-disc space-y-1 pl-6">
                {job.parts && (
                  <li>
                    {job.intro}
                    <ul className="mt-1 list-[circle] space-y-1 pl-6">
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
      <ul className="mt-2 flex flex-wrap gap-2">
        {primarySkills.map((skill) => (
          <Chip key={skill}>{skill}</Chip>
        ))}
      </ul>
      <h3 className="mt-2 text-sm text-muted-foreground">Also worked with</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {secondarySkills.map((skill) => (
          <Chip key={skill}>{skill}</Chip>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Education</h2>
      <div className="mt-2">
        <p className="text-xs text-muted-foreground">2015 - 2020</p>
        <p className="font-semibold">Automation and Robotics</p>
        <p className="text-sm text-muted-foreground">Wrocław University of Science and Technology</p>
      </div>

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
      <p className="mt-2">
        Hiking and nature walks; strategy, logic and card games.
      </p>
    </>
  );
}
