import Image from "next/image";
import { useImperativeHandle, useRef, type KeyboardEvent, type MouseEvent, type Ref } from "react";
import ArrowButton from "@/features/projects/gallery/ArrowButton";
import type { GalleryItem } from "@/features/projects/gallery/Gallery";

// Both arrows next to each other below the image on mobile, at the sides of the screen from sm up.
const arrowClass = "p-3 max-sm:top-auto max-sm:bottom-2 max-sm:translate-y-0";
const arrowIconClass = "size-5 sm:size-8";

export interface FullScreenHandle {
  show: (index: number) => void;
}

interface FullScreenProps {
  ref: Ref<FullScreenHandle>;
  items: GalleryItem[];
  /** Background class behind transparent images. */
  surface: string;
}

function showSlide(slides: HTMLElement, index: number) {
  slides.scrollTo({ left: index * slides.clientWidth, behavior: "instant" });
}

/** Native modal: Esc closes it and focus stays inside; a click outside the arrows closes it too. */
export default function FullScreen({ ref, items, surface }: FullScreenProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Items side by side, each as wide as the screen.
  const slides = useRef<HTMLDivElement>(null);

  useImperativeHandle(ref, () => ({
    show(index) {
      dialog.current!.showModal();
      showSlide(slides.current!, index);
    },
  }), []);

  // Moves the full screen view by the given number of items, wrapping around at the ends.
  function move(step: number) {
    const { scrollLeft, clientWidth } = slides.current!;
    const index = Math.round(scrollLeft / clientWidth);
    showSlide(slides.current!, (index + step + items.length) % items.length);
  }

  // The click must not reach the dialog, which would close it.
  function onMoveClick(e: MouseEvent, step: -1 | 1) {
    e.stopPropagation();
    move(step);
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    move(step);
  }

  return (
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
          <ArrowButton
            direction="previous"
            onClick={(e) => onMoveClick(e, -1)}
            className={`${arrowClass} max-sm:right-[calc(50%+0.5rem)] sm:left-4`}
            iconClassName={arrowIconClass}
          />
          <ArrowButton
            direction="next"
            onClick={(e) => onMoveClick(e, 1)}
            className={`${arrowClass} max-sm:left-[calc(50%+0.5rem)] sm:right-4`}
            iconClassName={arrowIconClass}
          />
        </>
      )}
    </dialog>
  );
}
