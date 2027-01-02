"use client";

import type { StaticImageData } from "next/image";
import { useRef } from "react";
import FullScreen, { type FullScreenHandle } from "@/features/projects/gallery/FullScreen";
import TileRow from "@/features/projects/gallery/TileRow";

// One image per tile, tiles side by side at a fixed height; a row wider than the page is a slider with arrows and drag,
// on mobile edge to edge and touch only. A click opens an item full screen, with arrows, the arrow keys and touch swipe.
export type GalleryItem = { src: StaticImageData; alt: string };

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const fullScreen = useRef<FullScreenHandle>(null);

  return (
    <>
      <TileRow items={items} surface={surface} onOpen={(index) => fullScreen.current?.show(index)} />
      <FullScreen ref={fullScreen} items={items} surface={surface} />
    </>
  );
}
