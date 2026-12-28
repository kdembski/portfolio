import type { ReactNode } from "react";
import type { recommendations } from "@/app/recommendations";

interface RecommendationCardProps {
  r: (typeof recommendations)[number];
  /** Shown after the context in the caption. */
  note?: string;
  children: ReactNode;
}

/** Bordered frame with the author caption; children are the quoted content. */
export default function RecommendationCard({ r, note, children }: RecommendationCardProps) {
  return (
    <figure className="border border-zinc-200 p-5 dark:border-zinc-800">
      {children}
      <figcaption className="mt-4 text-sm">
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="font-semibold">{r.name}</span> <span className="text-zinc-500">{r.headline}</span>
        </p>
        <span className="block text-sm text-zinc-500">
          {r.context}
          {note && ` · ${note}`}
        </span>
      </figcaption>
    </figure>
  );
}
