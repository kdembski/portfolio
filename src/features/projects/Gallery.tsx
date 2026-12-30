"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

// One image per tile, tiles side by side at a fixed height; a row wider than the page is a slider with arrows and drag,
// which always rests at the start of a tile.
// A click opens an item full screen, where arrows and the arrow keys move through the gallery's items.
export type GalleryItem = { src: StaticImageData; alt: string };

const TILE_HEIGHT = 192;
// Mouse movement in px that turns a click into a drag.
const DRAG_THRESHOLD = 5;
// Glide after a drag: how fast it slows down (ms) and how long the mouse may rest
// before the release (ms) to still carry its speed over.
const GLIDE_DECAY = 200;
const GLIDE_MAX_REST = 50;

// Width at full tile height; a tile wider than the row shrinks to fit it.
function getTileWidth({ src }: GalleryItem) {
  return Math.round((TILE_HEIGHT * src.width) / src.height);
}

function getStarts(row: HTMLElement) {
  return Array.from(row.children, (tile) => (tile as HTMLElement).offsetLeft);
}

// Adds space after the last tile, so that the end of the row is also the start of a tile.
function alignEnd(row: HTMLElement) {
  const lastTile = row.lastElementChild as HTMLElement;
  const overflow = lastTile.offsetLeft + lastTile.offsetWidth - row.clientWidth;
  const lastStop = getStarts(row).find((start) => start >= overflow) ?? overflow;
  lastTile.style.marginRight = `${lastStop - overflow}px`;
}

// Round, vertically centered button; the position on the x axis and the padding are set where it is used.
const arrowClass =
  "absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-background shadow-lg hover:bg-accent";

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, startLeft: 0, moved: false, lastX: 0, lastTime: 0, velocity: 0 });
  // Animation frame of the running glide, 0 when there is none.
  const glideFrame = useRef(0);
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

  // The observer also reports the initial size, so this sets the end and the arrows on mount too.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (row.current) alignEnd(row.current);
      updateArrows();
    });
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);

  // Scrolls to the nearest tile that starts before or after the current position.
  function slide(direction: -1 | 1) {
    stopGlide();
    const { scrollLeft } = row.current!;
    const starts = getStarts(row.current!);
    const left =
      direction === 1
        ? starts.find((start) => start > scrollLeft + 1)
        : starts.findLast((start) => start < scrollLeft - 1);
    row.current!.scrollTo({ left });
  }

  // CSS snapping would fight the scroll position set by a drag or a glide.
  function setSnapping(enabled: boolean) {
    row.current!.style.scrollSnapType = enabled ? "" : "none";
  }

  function stopGlide() {
    cancelAnimationFrame(glideFrame.current);
    glideFrame.current = 0;
    setSnapping(true);
  }

  // Slows down from the given speed (px/ms) and stops at the tile start nearest to where that speed leads.
  function glide(velocity: number) {
    const { scrollLeft, scrollWidth, clientWidth } = row.current!;
    const end = Math.min(Math.max(scrollLeft + velocity * GLIDE_DECAY, 0), scrollWidth - clientWidth);
    const target = getStarts(row.current!).reduce((a, b) => (Math.abs(b - end) < Math.abs(a - end) ? b : a));
    let startTime: number | null = null;

    function step(time: number) {
      if (!row.current) return;

      startTime ??= time;
      const remaining = (target - scrollLeft) * Math.exp((startTime - time) / GLIDE_DECAY);
      if (Math.abs(remaining) < 1) {
        row.current.scrollTo({ left: target, behavior: "instant" });
        stopGlide();
        return;
      }

      row.current.scrollTo({ left: target - remaining, behavior: "instant" });
      glideFrame.current = requestAnimationFrame(step);
    }

    glideFrame.current = requestAnimationFrame(step);
  }

  // Pressing during a glide only stops it, so it counts as a drag and does not open a screenshot.
  function onPointerDown(e: React.PointerEvent) {
    const moved = glideFrame.current !== 0;
    stopGlide();
    if (moved) setSnapping(false);
    drag.current = {
      startX: e.clientX,
      startLeft: row.current!.scrollLeft,
      moved,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      velocity: 0,
    };
  }

  // Mouse only: touch already scrolls the row natively.
  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || e.buttons !== 1) return;
    const { lastX, lastTime, velocity } = drag.current;
    const currentVelocity = (lastX - e.clientX) / Math.max(e.timeStamp - lastTime, 1);
    drag.current.velocity = (velocity + currentVelocity) / 2;
    drag.current.lastX = e.clientX;
    drag.current.lastTime = e.timeStamp;

    const distance = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(distance) < DRAG_THRESHOLD) return;

    drag.current.moved = true;
    setSnapping(false);
    row.current!.setPointerCapture(e.pointerId);
    row.current!.scrollTo({ left: drag.current.startLeft - distance, behavior: "instant" });
  }

  function onPointerUp(e: React.PointerEvent) {
    const { moved, lastTime, velocity } = drag.current;
    if (!moved) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSnapping(true);
      return;
    }

    glide(e.timeStamp - lastTime > GLIDE_MAX_REST ? 0 : velocity);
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

  // Moves the full screen view by the given number of items, wrapping around at the ends.
  function move(step: number) {
    setOpen((index) => (index === null ? null : (index + step + items.length) % items.length));
  }

  // The click must not reach the dialog, which would close it.
  function onMoveClick(e: React.MouseEvent, step: -1 | 1) {
    e.stopPropagation();
    move(step);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    move(step);
  }

  return (
    <>
      <div className="relative">
        <div
          ref={row}
          onScroll={updateArrows}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={stopGlide}
          onWheel={stopGlide}
          onClickCapture={onClickCapture}
          className="flex snap-x snap-mandatory items-center active:cursor-grabbing gap-3 overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {items.map((item, i) => (
            <button
              key={item.src.src}
              type="button"
              onClick={() => show(i)}
              className="max-w-full shrink-0 snap-start cursor-zoom-in rounded-lg focus-visible:-outline-offset-2"
            >
              <Image
                src={item.src}
                alt={item.alt}
                draggable={false}
                sizes={`${getTileWidth(item)}px`}
                style={{ width: getTileWidth(item) }}
                className={`h-auto max-w-full select-none rounded-lg ${surface} outline -outline-offset-1 outline-black/10 dark:outline-white/10`}
              />
            </button>
          ))}
        </div>
        {hasPrevious && (
          <button type="button" aria-label="Previous screenshot" onClick={() => slide(-1)} className={`${arrowClass} left-0 p-2 -translate-x-1/2`}>
            <LuChevronLeft size={20} aria-hidden />
          </button>
        )}
        {hasNext && (
          <button type="button" aria-label="Next screenshot" onClick={() => slide(1)} className={`${arrowClass} right-0 p-2 translate-x-1/2`}>
            <LuChevronRight size={20} aria-hidden />
          </button>
        )}
      </div>

      {/* Native modal: Esc closes it and focus stays inside; a click outside the arrows closes it too. */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        className="m-0 h-full max-h-none w-full max-w-none cursor-zoom-out items-center justify-center bg-transparent p-4 open:flex backdrop:bg-black/85 sm:p-10"
      >
        {current && <Image src={current.src} alt={current.alt} className={`h-auto max-h-full w-auto max-w-full select-none rounded-lg ${surface}`} />}
        {current && items.length > 1 && (
          <>
            <button type="button" aria-label="Previous screenshot" onClick={(e) => onMoveClick(e, -1)} className={`${arrowClass} left-4 p-2 sm:p-3`}>
              <LuChevronLeft className="size-5 sm:size-8" aria-hidden />
            </button>
            <button type="button" aria-label="Next screenshot" onClick={(e) => onMoveClick(e, 1)} className={`${arrowClass} right-4 p-2 sm:p-3`}>
              <LuChevronRight className="size-5 sm:size-8" aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
