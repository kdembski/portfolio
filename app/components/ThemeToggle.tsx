"use client";

import { LuMoon, LuSun } from "react-icons/lu";

export default function ThemeToggle() {
  const toggle = () => {
    localStorage.theme = document.documentElement.classList.toggle("dark") ? "dark" : "light";
  };

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="cursor-pointer hover:opacity-70">
      {/* Icon picked by CSS, so server HTML matches whichever theme the script set. */}
      <LuMoon size={16} aria-hidden className="dark:hidden" />
      <LuSun size={16} aria-hidden className="hidden dark:block" />
    </button>
  );
}
