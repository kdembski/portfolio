"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// One image per tile, tiles side by side at a fixed height; a row wider than the page scrolls sideways.
// A click opens an item full screen, where the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string };

const TILE_HEIGHT = 224;

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];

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
      <div className="flex snap-x gap-3 overflow-x-auto pb-3 [scrollbar-width:thin]">
        {items.map((item, i) => (
          <button
            key={item.src.src}
            type="button"
            onClick={() => show(i)}
            className="shrink-0 cursor-zoom-in snap-start rounded-lg focus-visible:-outline-offset-2"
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
