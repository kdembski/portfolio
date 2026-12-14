"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

// x, y, w: position and width in % of the gallery box; height follows the image's aspect ratio.
// Later items are drawn on top of earlier ones; a click opens an item full screen.
export type GalleryItem = { src: StaticImageData; alt: string; x: number; y: number; w: number };

// aspect: width / height of the whole mosaic box.
export default function Gallery({ items, aspect }: { items: GalleryItem[]; aspect: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<GalleryItem | null>(null);

  function show(item: GalleryItem) {
    setOpen(item);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="relative w-full" style={{ aspectRatio: aspect }}>
        {items.map((item) => (
          <button
            key={item.src.src}
            type="button"
            onClick={() => show(item)}
            className="absolute cursor-zoom-in transition-transform duration-200 hover:-translate-y-1"
            style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%` }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              sizes="(min-width: 768px) 540px, 75vw"
              className="w-full rounded-lg border border-zinc-600 shadow-[0_25px_60px_-10px_rgb(0_0_0/0.7),0_8px_16px_-4px_rgb(0_0_0/0.45)]"
            />
          </button>
        ))}
      </div>

      {/* Native modal: Esc closes it and focus stays inside; a click anywhere closes it too. */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onClose={() => setOpen(null)}
        className="m-0 h-full max-h-none w-full max-w-none cursor-zoom-out items-center justify-center bg-transparent p-4 open:flex backdrop:bg-black/85 sm:p-10"
      >
        {open && <Image src={open.src} alt={open.alt} className="h-auto max-h-full w-auto max-w-full rounded-xl border border-zinc-600" />}
      </dialog>
    </>
  );
}
