"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = {
  en: { previous: "Previous screenshot", next: "Next screenshot" },
  pl: { previous: "Poprzedni zrzut ekranu", next: "Następny zrzut ekranu" },
};

// One image per tile, tiles side by side at a fixed height; a row wider than the page is a slider with arrows and drag,
// on mobile edge to edge and touch only. A click opens an item full screen, with arrows, the arrow keys and touch swipe.
export type GalleryItem = { src: StaticImageData; alt: string };

const TILE_HEIGHT = 192;
// How far the tiles may shrink to avoid a short last step of the slider.
const MIN_TILE_HEIGHT = TILE_HEIGHT * 0.9;
const TILE_GAP = 12;
// Mouse movement in px that turns a click into a drag.
const DRAG_THRESHOLD = 5;
// Glide after a drag: how fast it slows down (ms), the speed at which it stops (px/ms),
// and how long the mouse may rest before the release (ms) to still start one.
const GLIDE_DECAY = 200;
const GLIDE_MIN_SPEED = 0.03;
const GLIDE_MAX_REST = 50;

// The largest height at which the last tiles fill the row exactly, so the slider ends at the start of a tile;
// the full height when that would shrink the tiles too much.
function getTileHeight(items: GalleryItem[], rowWidth: number) {
  const heights = items.map((_, i) => {
    const lastTiles = items.slice(i);
    const widthPerHeight = lastTiles.reduce((sum, { src }) => sum + src.width / src.height, 0);
    return (rowWidth - TILE_GAP * (lastTiles.length - 1)) / widthPerHeight;
  });
  const height = Math.max(...heights.filter((height) => height <= TILE_HEIGHT));
  return height >= MIN_TILE_HEIGHT ? height : TILE_HEIGHT;
}

// Round, vertically centered button; the position on the x axis and the padding are set where it is used.
const arrowClass =
  "absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-background shadow-lg hover:bg-accent";

// Full screen: both arrows next to each other below the image on mobile, at the sides of the screen from sm up.
const dialogArrowClass = `${arrowClass} p-3 max-sm:top-auto max-sm:bottom-2 max-sm:translate-y-0`;

// filled: solid white backdrop behind transparent images (Figma exports), in the tiles and full screen.
export default function Gallery({ items, filled = false }: { items: GalleryItem[]; filled?: boolean }) {
  const surface = filled ? "bg-white" : "";
  const { previous, next } = labels[useLocale()];
  const dialog = useRef<HTMLDialogElement>(null);
  // Full screen items side by side, each as wide as the screen.
  const slides = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, startLeft: 0, moved: false, lastX: 0, lastTime: 0, velocity: 0 });
  // Animation frame of the running glide, 0 when there is none.
  const glideFrame = useRef(0);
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

  function stopGlide() {
    cancelAnimationFrame(glideFrame.current);
    glideFrame.current = 0;
  }

  // Keeps scrolling at the given speed (px/ms) and slows down until it stops or reaches an end.
  function glide(velocity: number) {
    let position = row.current!.scrollLeft;
    let lastTime: number | null = null;

    function step(time: number) {
      const elapsed = time - (lastTime ?? time);
      lastTime = time;
      position += velocity * elapsed;
      velocity *= Math.exp(-elapsed / GLIDE_DECAY);
      glideFrame.current = 0;
      if (!row.current) return;

      row.current.scrollTo({ left: position, behavior: "instant" });
      const end = row.current.scrollWidth - row.current.clientWidth;
      if (Math.abs(velocity) < GLIDE_MIN_SPEED || position < 0 || position > end) return;
      glideFrame.current = requestAnimationFrame(step);
    }

    glideFrame.current = requestAnimationFrame(step);
  }

  // Pressing during a glide only stops it, so it counts as a drag and does not open a screenshot.
  function onPointerDown(e: React.PointerEvent) {
    const moved = glideFrame.current !== 0;
    stopGlide();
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
    row.current!.setPointerCapture(e.pointerId);
    row.current!.scrollTo({ left: drag.current.startLeft - distance, behavior: "instant" });
  }

  function onPointerUp(e: React.PointerEvent) {
    const { moved, lastTime, velocity } = drag.current;
    if (!moved || e.timeStamp - lastTime > GLIDE_MAX_REST) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    glide(velocity);
  }

  // The click that ends a drag must not open the screenshot.
  function onClickCapture(e: React.MouseEvent) {
    if (!drag.current.moved) return;
    e.stopPropagation();
    drag.current.moved = false;
  }

  function show(index: number) {
    dialog.current!.showModal();
    showSlide(index);
  }

  function showSlide(index: number) {
    slides.current!.scrollTo({ left: index * slides.current!.clientWidth, behavior: "instant" });
  }

  // Moves the full screen view by the given number of items, wrapping around at the ends.
  function move(step: number) {
    const { scrollLeft, clientWidth } = slides.current!;
    const index = Math.round(scrollLeft / clientWidth);
    showSlide((index + step + items.length) % items.length);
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
      <div className="relative max-sm:-mx-3">
        <div
          ref={row}
          onScroll={updateArrows}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onWheel={stopGlide}
          onClickCapture={onClickCapture}
          style={{ gap: TILE_GAP }}
          className="flex active:cursor-grabbing overflow-x-auto max-sm:px-3 [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {items.map((item, i) => (
            <button
              key={item.src.src}
              type="button"
              onClick={() => show(i)}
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
          <button type="button" aria-label={previous} onClick={() => slide(-1)} className={`${arrowClass} left-0 p-2 -translate-x-1/2 max-sm:hidden`}>
            <LuChevronLeft size={20} aria-hidden />
          </button>
        )}
        {hasNext && (
          <button type="button" aria-label={next} onClick={() => slide(1)} className={`${arrowClass} right-0 p-2 translate-x-1/2 max-sm:hidden`}>
            <LuChevronRight size={20} aria-hidden />
          </button>
        )}
      </div>

      {/* Native modal: Esc closes it and focus stays inside; a click outside the arrows closes it too. */}
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onKeyDown={onKeyDown}
        className="m-0 h-full max-h-none w-full max-w-none cursor-zoom-out bg-transparent backdrop:bg-black/85"
      >
        <div ref={slides} className="flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
          {items.map((item) => (
            <div key={item.src.src} className="flex size-full shrink-0 snap-center snap-always items-center justify-center p-4 max-sm:pb-16 sm:p-10">
              <Image src={item.src} alt={item.alt} className={`h-auto max-h-full w-auto max-w-full select-none rounded-lg ${surface}`} />
            </div>
          ))}
        </div>
        {items.length > 1 && (
          <>
            <button type="button" aria-label={previous} onClick={(e) => onMoveClick(e, -1)} className={`${dialogArrowClass} max-sm:right-[calc(50%+0.5rem)] sm:left-4`}>
              <LuChevronLeft className="size-5 sm:size-8" aria-hidden />
            </button>
            <button type="button" aria-label={next} onClick={(e) => onMoveClick(e, 1)} className={`${dialogArrowClass} max-sm:left-[calc(50%+0.5rem)] sm:right-4`}>
              <LuChevronRight className="size-5 sm:size-8" aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
