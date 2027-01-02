import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import ArrowButton from "@/features/projects/gallery/ArrowButton";
import type { GalleryItem } from "@/features/projects/gallery/Gallery";
import { getTileHeight, TILE_GAP, TILE_HEIGHT } from "@/features/projects/gallery/tile-height";
import { useRowDrag } from "@/features/projects/gallery/use-row-drag";

interface TileRowProps {
  items: GalleryItem[];
  /** Background class behind transparent images. */
  surface: string;
  onOpen: (index: number) => void;
}

/** Tiles side by side; a row wider than the page is a slider with arrows and drag. */
export default function TileRow({ items, surface, onOpen }: TileRowProps) {
  const row = useRef<HTMLDivElement>(null);
  const { stopGlide, handlers } = useRowDrag(row);
  const [tileHeight, setTileHeight] = useState(TILE_HEIGHT);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [hasNext, setHasNext] = useState(false);

  function updateArrows() {
    // The observer can still fire after unmount, when the ref is already cleared.
    if (!row.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = row.current;
    setHasPrevious(scrollLeft > 1);
    setHasNext(scrollLeft + clientWidth < scrollWidth - 1);
  }

  // The observer also reports the initial size, so this sets the tile height and the arrows on mount too.
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setTileHeight(getTileHeight(items, entry.contentRect.width));
      updateArrows();
    });
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, [items]);

  // Scrolls to the nearest tile that starts before or after the current position; past the last start, to the end.
  function slide(direction: -1 | 1) {
    stopGlide();
    const { children, scrollLeft, scrollWidth } = row.current!;
    const starts = Array.from(children, (tile) => (tile as HTMLElement).offsetLeft);
    const left =
      direction === 1
        ? (starts.find((start) => start > scrollLeft + 1) ?? scrollWidth)
        : starts.findLast((start) => start < scrollLeft - 1);
    row.current!.scrollTo({ left });
  }

  return (
    <div className="relative max-sm:-mx-3">
      <div
        ref={row}
        onScroll={updateArrows}
        {...handlers}
        style={{ gap: TILE_GAP }}
        className="flex active:cursor-grabbing overflow-x-auto max-sm:px-3 [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {items.map((item, i) => (
          <button
            key={item.src.src}
            type="button"
            onClick={() => onOpen(i)}
            className="shrink-0 cursor-zoom-in rounded-lg -outline-offset-2"
          >
            <Image
              src={item.src}
              alt={item.alt}
              draggable={false}
              sizes={`${Math.round((TILE_HEIGHT * item.src.width) / item.src.height)}px`}
              style={{ height: tileHeight }}
              className={`w-auto max-w-none select-none rounded-lg ${surface} outline -outline-offset-1 outline-black/10 dark:outline-white/10`}
            />
          </button>
        ))}
      </div>
      {hasPrevious && (
        <ArrowButton direction="previous" onClick={() => slide(-1)} className="left-0 p-2 -translate-x-1/2 max-sm:hidden" iconClassName="size-5" />
      )}
      {hasNext && (
        <ArrowButton direction="next" onClick={() => slide(1)} className="right-0 p-2 translate-x-1/2 max-sm:hidden" iconClassName="size-5" />
      )}
    </div>
  );
}
