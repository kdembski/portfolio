"use client";

import { useEffect, useRef, useState } from "react";
import type { recommendations } from "../recommendations";

const LINES = 3;

// Longest word-boundary cut of `text` that, followed by "… more", fits in LINES lines of `el`.
// Returns null when the whole text fits.
function findCut(el: HTMLElement, text: string): number | null {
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
      if (fits(text.slice(0, mid) + "… more")) lo = mid;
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
  const [open, setOpen] = useState(false);
  // undefined = not measured yet (CSS clamp as fallback), null = text fits.
  const [cut, setCut] = useState<number | null>();

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const ro = new ResizeObserver(() => setCut(findCut(el, r.text)));
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, [open, r.text]);

  const collapsed = !open && cut != null;

  return (
    <figure className="border border-zinc-200 p-5 dark:border-zinc-800">
      <blockquote
        ref={ref}
        lang="pl"
        className={`whitespace-pre-line text-sm leading-6 text-zinc-700 dark:text-zinc-300 ${cut === undefined && !open ? `line-clamp-3` : ""}`}
      >
        {collapsed ? (
          <>
            {/* Trailing punctuation dropped so the cut never reads ",…". */}
            {r.text.slice(0, cut).replace(/[\s,.;:—-]+$/, "")}…{" "}
            <button
              type="button"
              onClick={() => setOpen(true)}
              lang="en"
              className="cursor-pointer text-zinc-500 hover:underline"
            >
              more
            </button>
          </>
        ) : (
          r.text
        )}
      </blockquote>
      <figcaption className="mt-4 text-sm">
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="font-semibold">{r.name}</span> <span className="text-zinc-500">{r.headline}</span>
        </p>
        <span className="block text-sm text-zinc-500">{r.context}</span>
      </figcaption>
    </figure>
  );
}
