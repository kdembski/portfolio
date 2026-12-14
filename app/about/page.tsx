import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

// TODO: replace placeholders.
const primarySkills = ["TypeScript", "React", "Next.js", "Node.js"];
const secondarySkills = ["MySQL", "Docker", "Tailwind CSS"];

export default function About() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-6 text-lg leading-8 text-zinc-700 dark:text-zinc-300">
        A few sentences about you: background, what you work on, what you are looking for.
      </p>
      <h2 className="mt-10 text-xl font-semibold">Main skills</h2>
      <p className="mt-2 font-mono text-zinc-700 dark:text-zinc-300">{primarySkills.join(" · ")}</p>
      <h2 className="mt-6 text-xl font-semibold">Also worked with</h2>
      <p className="mt-2 font-mono text-zinc-500">{secondarySkills.join(" · ")}</p>
    </>
  );
}
