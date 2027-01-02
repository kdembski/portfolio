"use client";

import { LuMoon, LuSun } from "react-icons/lu";
import IconButton from "@/shared/IconButton";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = { en: "Toggle dark mode", pl: "Przełącz tryb ciemny" };

export default function ThemeToggle() {
  const label = labels[useLocale()];

  const toggle = () => {
    localStorage.theme = document.documentElement.classList.toggle("dark") ? "dark" : "light";
  };

  return (
    <IconButton size="sm" label={label} onClick={toggle}>
      {/* Icon picked by CSS, so server HTML matches whichever theme the script set. */}
      <LuMoon aria-hidden className="dark:hidden" />
      <LuSun aria-hidden className="hidden dark:block" />
    </IconButton>
  );
}
