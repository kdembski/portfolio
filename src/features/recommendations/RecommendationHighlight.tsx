import { FaQuoteLeft } from "react-icons/fa6";
import { recommendations } from "@/features/recommendations/data";
import type { Locale } from "@/shared/i18n/locale";

/** Frameless quote with a quote mark on the left, from the recommendation that has a `highlight`. */
export default function RecommendationHighlight({ locale, note }: { locale: Locale; note?: string }) {
  const recommendation = recommendations.find(({ highlight }) => highlight);
  if (!recommendation?.highlight) return null;

  const [company] = recommendation.context[locale].split(", ");

  return (
    <figure className="flex max-w-xl gap-4">
      <FaQuoteLeft size={24} aria-hidden className="mt-1 shrink-0 text-muted-foreground" />
      <div className="flex flex-col gap-2">
        <blockquote className="text-base font-medium">{recommendation.highlight[locale]}</blockquote>
        <figcaption className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{recommendation.name}</span>, {recommendation.headline}, {company}
          {note && ` · ${note}`}
        </figcaption>
      </div>
    </figure>
  );
}
