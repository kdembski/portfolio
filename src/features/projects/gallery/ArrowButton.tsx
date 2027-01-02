import type { MouseEvent } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import IconButton from "@/shared/IconButton";
import { useLocale } from "@/shared/i18n/use-locale";

const labels = {
  en: { previous: "Previous screenshot", next: "Next screenshot" },
  pl: { previous: "Poprzedni zrzut ekranu", next: "Następny zrzut ekranu" },
};

const icons = { previous: LuChevronLeft, next: LuChevronRight };

interface ArrowButtonProps {
  direction: "previous" | "next";
  onClick: (event: MouseEvent) => void;
  size: "md" | "lg";
  className: string;
}

/** Vertically centered button; the position on the x axis is set where it is used. */
export default function ArrowButton({ direction, onClick, size, className }: ArrowButtonProps) {
  const label = labels[useLocale()][direction];
  const Icon = icons[direction];

  return (
    <IconButton variant="floating" size={size} label={label} onClick={onClick} className={`absolute top-1/2 -translate-y-1/2 ${className}`}>
      <Icon aria-hidden />
    </IconButton>
  );
}
