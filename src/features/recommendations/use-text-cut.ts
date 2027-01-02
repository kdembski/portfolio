import { useEffect, useState, type RefObject } from "react";

const LINES = 3;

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

/** Where to cut `text` shown in `ref`, measured while `enabled`: undefined = not measured yet, null = the text fits. */
export function useTextCut(ref: RefObject<HTMLElement | null>, text: string, more: string, enabled: boolean) {
  const [cut, setCut] = useState<number | null>();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const ro = new ResizeObserver(() => setCut(findCut(el, text, more)));
    ro.observe(el.parentElement!);

    return () => ro.disconnect();
  }, [ref, enabled, text, more]);

  return cut;
}
