import { FaQuoteLeft } from "react-icons/fa6";
import { recommendations } from "@/features/recommendations/data";

/** Frameless quote with a quote mark on the left, from the recommendation that has a `highlight`. */
export default function RecommendationHighlight() {
  const r = recommendations.find((item) => item.highlight);
  if (!r) return null;

  const [company] = r.context.split(", ");

  return (
    <figure className="flex max-w-xl gap-4">
      <FaQuoteLeft size={24} aria-hidden className="mt-1 shrink-0 text-muted-foreground" />
      <div className="flex flex-col gap-2">
        <blockquote className="text-base font-medium">{r.highlight}</blockquote>
        <figcaption className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{r.name}</span>, {r.headline}, {company}
        </figcaption>
      </div>
    </figure>
  );
}
