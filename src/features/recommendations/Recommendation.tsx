"use client";

import { useEffect, useRef, useState } from "react";
import RecommendationCard from "@/features/recommendations/RecommendationCard";
import type { recommendations } from "@/features/recommendations/data";
import { useLocale } from "@/shared/i18n/use-locale";

const LINES = 3;

const moreLabels = { en: "more", pl: "więcej" };
const notes = { en: "original in Polish", pl: undefined };

// Longest word-boundary cut of `text` that, followed by "… " and `more`, fits in LINES lines of `el`.
// Returns null when the whole text fits.
function findCut(el: HTMLElement, text: string, more: string): number | null {
  const probe = el.cloneNode() as HTMLElement; // shallow: same classes, no children
  probe.style.cssText = `position:absolute;visibility:hidden;width:${el.clientWidth}px`;
  el.after(probe);
  const max = LINES * parseFloat(getComputedStyle(el).lineHeight) + 1;
  const fits = (s: string) => {
    probe.textContent = s;
    return probe.scrollHeight <= max;
  };

  let cut: number | null = null;
  if (!fits(text)) {
    let lo = 0;
    let hi = text.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (fits(text.slice(0, mid) + `… ${more}`)) lo = mid;
      else hi = mid - 1;
    }
    const space = text.lastIndexOf(" ", lo);
    cut = space > 0 ? space : lo;
  }
  probe.remove();
  return cut;
}

export default function Recommendation({ r }: { r: (typeof recommendations)[number] }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const locale = useLocale();
  const more = moreLabels[locale];
  const [open, setOpen] = useState(false);
  // undefined = not measured yet (CSS clamp as fallback), null = text fits.
  const [cut, setCut] = useState<number | null>();

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const ro = new ResizeObserver(() => setCut(findCut(el, r.text, more)));
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, [open, r.text, more]);

  const collapsed = !open && cut != null;

  return (
    <RecommendationCard r={r} locale={locale} note={notes[locale]}>
      <blockquote
        ref={ref}
        lang="pl"
        className={`whitespace-pre-line text-sm ${cut === undefined && !open ? `line-clamp-3` : ""}`}
      >
        {collapsed ? (
          <>
            {/* Trailing punctuation dropped so the cut never reads ",…". */}
            {r.text.slice(0, cut).replace(/[\s,.;:—-]+$/, "")}…{" "}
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
          r.text
        )}
      </blockquote>
    </RecommendationCard>
  );
}
