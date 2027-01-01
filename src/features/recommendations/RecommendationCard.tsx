import type { ReactNode } from "react";
import type { recommendations } from "@/features/recommendations/data";
import type { Locale } from "@/shared/i18n/locale";

interface RecommendationCardProps {
  r: (typeof recommendations)[number];
  locale: Locale;
  /** Shown after the context in the caption. */
  note?: string;
  children: ReactNode;
}

/** Bordered frame with the author caption; children are the quoted content. */
export default function RecommendationCard({ r, locale, note, children }: RecommendationCardProps) {
  return (
    <figure className="border border-border p-6">
      {children}
      <figcaption className="mt-4 text-sm">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-semibold">{r.name}</span> <span className="text-muted-foreground">{r.headline}</span>
        </p>
        <span className="block text-sm text-muted-foreground">
          {r.context[locale]}
          {note && ` · ${note}`}
        </span>
      </figcaption>
    </figure>
  );
}
