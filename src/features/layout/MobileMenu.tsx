"use client";

import { useRef, type ReactNode } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import IconButton from "@/shared/IconButton";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = {
  en: { open: "Open menu", close: "Close menu" },
  pl: { open: "Otwórz menu", close: "Zamknij menu" },
};

export default function MobileMenu({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { open, close } = labels[useLocale()];

  return (
    <>
      <IconButton size="md" label={open} onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" className="sm:hidden">
        <LuMenu aria-hidden />
      </IconButton>
      {/* Any click closes the menu: the close button, a link (the layout stays mounted across pages) or the overlay. */}
      <dialog
        ref={dialog}
        onClick={(event) => event.currentTarget.close()}
        aria-label="Menu"
        className="h-dvh max-h-none w-full max-w-none touch-pinch-zoom pt-8 bg-background/90 text-foreground backdrop-blur-sm"
      >
        <IconButton size="md" label={close} className="absolute top-5 right-3">
          <LuX aria-hidden />
        </IconButton>
        <nav className="flex flex-col items-center gap-8 pt-16 text-2xl [&_svg]:size-6">{children}</nav>
      </dialog>
    </>
  );
}
