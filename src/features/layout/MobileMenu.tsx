"use client";

import type { ReactNode } from "react";
import { LuMenu } from "react-icons/lu";

const MENU_ID = "mobile-menu";

export default function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <div className="flex sm:hidden">
      <button type="button" popoverTarget={MENU_ID} aria-label="Menu" className="-m-2 cursor-pointer p-2 hover:opacity-70">
        <LuMenu size={20} aria-hidden />
      </button>
      {/* The layout stays mounted across pages, so a click on a link has to close the menu. */}
      <nav
        id={MENU_ID}
        popover="auto"
        onClick={(event) => event.currentTarget.hidePopover()}
        className="absolute inset-auto top-16 right-3 min-w-44 flex-col rounded-lg border border-border bg-background p-2 text-foreground shadow-lg open:flex *:rounded-md *:px-3 *:py-2 *:hover:bg-accent"
      >
        {children}
      </nav>
    </div>
  );
}
