import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Chip from "@/shared/Chip";
import LinkedinRecommendationsLink from "@/features/recommendations/LinkedinRecommendationsLink";
import Recommendation from "@/features/recommendations/Recommendation";
import Timeline from "@/features/about/Timeline";
import { recommendations } from "@/features/recommendations/data";
import { experience, primarySkills, secondarySkills } from "@/features/about/data";
import lava from "@/app/(subpages)/about/images/lava.webp";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <section>
        <h1>About</h1>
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
      </section>

      <section>
        <h2>Experience</h2>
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
                    Built the company&apos;s{" "}
                    <Link href="/projects/design-system" className="underline">design system</Link>{" "}
                    from scratch: {job.parts.join(", ")}.
                  </li>
                )}
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </section>

      <section>
        <h2>Main skills</h2>
        <ul className="flex flex-wrap gap-2">
          {primarySkills.map((skill) => (
            <Chip key={skill}>{skill}</Chip>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm text-muted-foreground">Also worked with</h3>
          <ul className="flex flex-wrap gap-2">
            {secondarySkills.map((skill) => (
              <Chip key={skill}>{skill}</Chip>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2>Education</h2>
        <div>
          <p className="text-xs text-muted-foreground">2015 - 2020</p>
          <p className="font-semibold">Automation and Robotics</p>
          <p className="text-sm text-muted-foreground">Wrocław University of Science and Technology</p>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="recommendations" className="scroll-mt-8">Recommendations</h2>
          <LinkedinRecommendationsLink />
        </div>
        <div className="grid gap-4">
          {recommendations.map((r) => (
            <Recommendation key={r.name} r={r} />
          ))}
        </div>
      </section>

      <section>
        <h2>Outside work</h2>
        <p>
          Away from the screen, I like to be outdoors. Hiking and nature walks are how I slow down
          and clear my head.
        </p>
        <p>
          I also enjoy games that require thinking and planning ahead, like strategy, logic and card games.
        </p>
        <figure className="flex flex-col gap-4">
          {/* Wider than the text column; edge to edge on small screens. */}
          <div className="-mx-3 sm:-mx-6 lg:-mx-16">
            <Image src={lava} alt="Six photos of Lava, a black dog with amber eyes" />
          </div>
          <figcaption className="text-sm text-muted-foreground">Lava, my dog</figcaption>
        </figure>
      </section>
    </>
  );
}
