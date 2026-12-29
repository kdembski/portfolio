"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// One image per tile, tiles side by side at a fixed height; a row wider than the page is a slider with arrows.
// A click opens an item full screen, where the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string };

const TILE_HEIGHT = 192;

// Full-height strip fading into the page background; the whole strip is clickable.
const arrowClass =
  "absolute inset-y-0 flex w-14 cursor-pointer items-center from-background via-background/70 to-transparent px-2 focus-visible:-outline-offset-2";

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const current = open === null ? null : items[open];

  function updateArrows() {
    const { scrollLeft, scrollWidth, clientWidth } = row.current!;
    setHasPrevious(scrollLeft > 1);
    setHasNext(scrollLeft + clientWidth < scrollWidth - 1);
  }

  // The observer also reports the initial size, so this sets the arrows on mount too.
  useEffect(() => {
    const observer = new ResizeObserver(updateArrows);
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);

  // Scrolls to the nearest tile that starts before or after the current position; past the last start, to the end.
  function slide(direction: -1 | 1) {
    const { children, scrollLeft, scrollWidth } = row.current!;
    const starts = Array.from(children, (tile) => (tile as HTMLElement).offsetLeft);
    const left =
      direction === 1
        ? (starts.find((start) => start > scrollLeft + 1) ?? scrollWidth)
        : starts.findLast((start) => start < scrollLeft - 1);
    row.current!.scrollTo({ left });
  }

  function show(index: number) {
    setOpen(index);
    dialog.current?.showModal();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (open === null) return;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setOpen((open + step + items.length) % items.length);
  }

  return (
    <>
      <div className="relative">
        <div
          ref={row}
          onScroll={updateArrows}
          className="flex gap-3 overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {items.map((item, i) => (
            <button
              key={item.src.src}
              type="button"
              onClick={() => show(i)}
              className="shrink-0 cursor-zoom-in rounded-lg focus-visible:-outline-offset-2"
            >
              <Image
                src={item.src}
                alt={item.alt}
                sizes={`${Math.round((TILE_HEIGHT * item.src.width) / item.src.height)}px`}
                style={{ height: TILE_HEIGHT }}
                className={`w-auto max-w-none rounded-lg ${surface} outline -outline-offset-1 outline-black/10 dark:outline-white/10`}
              />
            </button>
          ))}
        </div>
        {hasPrevious && (
          <button type="button" aria-label="Previous screenshot" onClick={() => slide(-1)} className={`${arrowClass} left-0 justify-start bg-linear-to-r`}>
            <LuChevronLeft size={24} aria-hidden />
          </button>
        )}
        {hasNext && (
          <button type="button" aria-label="Next screenshot" onClick={() => slide(1)} className={`${arrowClass} right-0 justify-end bg-linear-to-l`}>
            <LuChevronRight size={24} aria-hidden />
          </button>
        )}
      </div>

      {/* Native modal: Esc closes it and focus stays inside; a click anywhere closes it too. */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        className="m-0 h-full max-h-none w-full max-w-none cursor-zoom-out items-center justify-center bg-transparent p-4 open:flex backdrop:bg-black/85 sm:p-10"
      >
        {current && <Image src={current.src} alt={current.alt} className={`h-auto max-h-full w-auto max-w-full rounded-lg ${surface}`} />}
      </dialog>
    </>
  );
}
