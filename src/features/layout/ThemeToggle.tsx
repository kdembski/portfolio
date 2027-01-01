"use client";

import { LuMoon, LuSun } from "react-icons/lu";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = { en: "Toggle dark mode", pl: "Przełącz tryb ciemny" };

export default function ThemeToggle() {
  const label = labels[useLocale()];

  const toggle = () => {
    localStorage.theme = document.documentElement.classList.toggle("dark") ? "dark" : "light";
  };

  return (
    <button type="button" onClick={toggle} aria-label={label} className="cursor-pointer hover:opacity-70">
      {/* Icon picked by CSS, so server HTML matches whichever theme the script set. */}
      <LuMoon size={16} aria-hidden className="dark:hidden" />
      <LuSun size={16} aria-hidden className="hidden dark:block" />
    </button>
  );
}
