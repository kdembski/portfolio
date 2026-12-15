"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// One image per tile, tiles side by side in one row at equal height; a click opens an item full screen,
// where the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string };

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
      <div className="flex items-start gap-3">
        {items.map((item, i) => (
          <button
            key={item.src.src}
            type="button"
            onClick={() => show(i)}
            className="group relative min-w-0 cursor-zoom-in rounded-lg focus-visible:outline-offset-2"
            // Grow by aspect ratio so every tile in the row ends up the same height.
            style={{ flex: `${item.src.width / item.src.height} 1 0` }}
          >
            {/* Hover corner markers, mascot green. */}
            <span className="absolute -left-1.5 -top-1.5 hidden size-4 rounded-tl-md border-l-3 border-t-3 border-[#6cc4a1] group-hover:block" />
            <span className="absolute -right-1.5 -top-1.5 hidden size-4 rounded-tr-md border-r-3 border-t-3 border-[#6cc4a1] group-hover:block" />
            <span className="absolute -bottom-1.5 -left-1.5 hidden size-4 rounded-bl-md border-b-3 border-l-3 border-[#6cc4a1] group-hover:block" />
            <span className="absolute -bottom-1.5 -right-1.5 hidden size-4 rounded-br-md border-b-3 border-r-3 border-[#6cc4a1] group-hover:block" />
            <Image
              src={item.src}
              alt={item.alt}
              sizes="(min-width: 768px) 540px, 75vw"
              className={`w-full rounded-lg ${surface} outline -outline-offset-1 outline-black/10 dark:outline-white/10`}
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
        {current && <Image src={current.src} alt={current.alt} className={`h-auto max-h-full w-auto max-w-full rounded-xl ${surface}`} />}
      </dialog>
    </>
  );
}
