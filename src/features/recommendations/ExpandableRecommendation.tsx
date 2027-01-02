"use client";

import { useRef, useState } from "react";
import RecommendationCard from "@/features/recommendations/RecommendationCard";
import type { Recommendation } from "@/features/recommendations/data";
import { useTextCut } from "@/features/recommendations/use-text-cut";
import { useLocale } from "@/shared/i18n/use-locale";

const moreLabels = { en: "more", pl: "więcej" };
const notes = { en: "original in Polish", pl: undefined };

export default function ExpandableRecommendation({ recommendation }: { recommendation: Recommendation }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const locale = useLocale();
  const more = moreLabels[locale];
  const [open, setOpen] = useState(false);
  const { text } = recommendation;
  // Until the text is measured, the CSS clamp is the fallback.
  const cut = useTextCut(ref, text, more, !open);

  const collapsed = !open && cut != null;

  return (
    <RecommendationCard recommendation={recommendation} locale={locale} note={notes[locale]}>
      <blockquote
        ref={ref}
        lang="pl"
        className={`whitespace-pre-line text-sm ${cut === undefined && !open ? `line-clamp-3` : ""}`}
      >
        {collapsed ? (
          <>
            {/* Trailing punctuation dropped so the cut never reads ",…". */}
            {text.slice(0, cut).replace(/[\s,.;:—-]+$/, "")}…{" "}
            <button
              type="button"
              onClick={() => setOpen(true)}
              lang={locale}
              className="cursor-pointer text-muted-foreground hover:underline"
            >
              {more}
            </button>
          </>
        ) : (
          text
        )}
      </blockquote>
    </RecommendationCard>
  );
}
