"use client";

import { useRef, type ReactNode } from "react";
import { LuMenu, LuX } from "react-icons/lu";

export default function MobileMenu({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="-m-2 cursor-pointer p-2 hover:opacity-70 sm:hidden"
      >
        <LuMenu size={20} aria-hidden />
      </button>
      {/* Any click closes the menu: the close button, a link (the layout stays mounted across pages) or the overlay. */}
      <dialog
        ref={dialog}
        onClick={(event) => event.currentTarget.close()}
        aria-label="Menu"
        className="h-dvh max-h-none w-full max-w-none touch-pinch-zoom pt-8 bg-background/90 text-foreground backdrop-blur-sm"
      >
        <button type="button" aria-label="Close menu" className="absolute top-7 right-3 -m-2 cursor-pointer p-2 hover:opacity-70">
          <LuX size={20} aria-hidden />
        </button>
        <nav className="flex flex-col items-center gap-8 pt-16 text-2xl [&_svg]:size-6">{children}</nav>
      </dialog>
    </>
  );
}
