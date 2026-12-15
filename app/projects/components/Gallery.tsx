"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// x, y, w: position and width in % of the gallery box; height follows the image's aspect ratio.
// Later items are drawn on top of earlier ones; a click opens an item full screen,
// where the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string; x: number; y: number; w: number };

// aspect: width / height of the whole mosaic box.
// filled: solid white backdrop behind transparent images (Figma exports), in the mosaic and full screen.
export default function Gallery({ items, aspect, filled = false }: { items: GalleryItem[]; aspect: number; filled?: boolean }) {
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
      <div className="relative w-full" style={{ aspectRatio: aspect }}>
        {items.map((item, i) => (
          <button
            key={item.src.src}
            type="button"
            onClick={() => show(i)}
            className="absolute cursor-zoom-in rounded-lg transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-offset-2"
            style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%` }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              sizes="(min-width: 768px) 540px, 75vw"
              className={`w-full rounded-lg ${surface} shadow-[0_25px_60px_-10px_rgb(0_0_0/0.25),0_8px_16px_-4px_rgb(0_0_0/0.15)] dark:shadow-[0_25px_60px_-10px_rgb(0_0_0/0.7),0_8px_16px_-4px_rgb(0_0_0/0.45)]`}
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
