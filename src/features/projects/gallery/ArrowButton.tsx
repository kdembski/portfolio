import type { MouseEvent } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = {
  en: { previous: "Previous screenshot", next: "Next screenshot" },
  pl: { previous: "Poprzedni zrzut ekranu", next: "Następny zrzut ekranu" },
};

const icons = { previous: LuChevronLeft, next: LuChevronRight };

interface ArrowButtonProps {
  direction: "previous" | "next";
  onClick: (event: MouseEvent) => void;
  className: string;
  iconClassName: string;
}

/** Round, vertically centered button; the position on the x axis, the padding and the icon size are set where it is used. */
export default function ArrowButton({ direction, onClick, className, iconClassName }: ArrowButtonProps) {
  const label = labels[useLocale()][direction];
  const Icon = icons[direction];

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full border border-border-strong bg-background shadow-lg hover:bg-accent ${className}`}
    >
      <Icon className={iconClassName} aria-hidden />
    </button>
  );
}
