"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// One image per tile, tiles side by side at a fixed height; a row wider than the page is a slider with arrows and drag.
// A click opens an item full screen, where the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string };

const TILE_HEIGHT = 192;
// Mouse movement in px that turns a click into a drag.
const DRAG_THRESHOLD = 5;

// Round button centered on the edge of the row, half outside it.
const arrowClass =
  "absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-background p-2 shadow-lg hover:bg-accent";

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, startLeft: 0, moved: false });
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false);
  const current = open === null ? null : items[open];

  function updateArrows() {
    // The observer can still fire after unmount, when the ref is already cleared.
    if (!row.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = row.current;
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

  // Mouse only: touch already scrolls the row natively.
  function onPointerDown(e: React.PointerEvent) {
    drag.current = { startX: e.clientX, startLeft: row.current!.scrollLeft, moved: false };
  }

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || e.buttons !== 1) return;
    const distance = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(distance) < DRAG_THRESHOLD) return;

    drag.current.moved = true;
    row.current!.setPointerCapture(e.pointerId);
    row.current!.scrollTo({ left: drag.current.startLeft - distance, behavior: "instant" });
  }

  // The click that ends a drag must not open the screenshot.
  function onClickCapture(e: React.MouseEvent) {
    if (!drag.current.moved) return;
    e.stopPropagation();
    drag.current.moved = false;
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
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onClickCapture={onClickCapture}
          className="flex active:cursor-grabbing gap-3 overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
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
                draggable={false}
                sizes={`${Math.round((TILE_HEIGHT * item.src.width) / item.src.height)}px`}
                style={{ height: TILE_HEIGHT }}
                className={`w-auto max-w-none rounded-lg ${surface} outline -outline-offset-1 outline-black/10 dark:outline-white/10`}
              />
            </button>
          ))}
        </div>
        {hasPrevious && (
          <button type="button" aria-label="Previous screenshot" onClick={() => slide(-1)} className={`${arrowClass} left-0 -translate-x-1/2`}>
            <LuChevronLeft size={20} aria-hidden />
          </button>
        )}
        {hasNext && (
          <button type="button" aria-label="Next screenshot" onClick={() => slide(1)} className={`${arrowClass} right-0 translate-x-1/2`}>
            <LuChevronRight size={20} aria-hidden />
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
