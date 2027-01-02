import type { ComponentProps } from "react";

/** The negative margin keeps the padding, which enlarges the click area, out of the layout. */
const ghostClass = "-m-2 hover:opacity-70";

const variants = {
  ghost: ghostClass,
  /** Less important than the content next to it. */
  muted: `${ghostClass} text-muted-foreground`,
  /** Round, readable on top of images. */
  floating: "rounded-full border border-border-strong bg-background shadow-lg hover:bg-accent",
};

const sizes = {
  sm: "p-2 [&_svg]:size-4",
  md: "p-2 [&_svg]:size-5",
  lg: "p-3 [&_svg]:size-5 sm:[&_svg]:size-8",
};

interface IconButtonProps extends Omit<ComponentProps<"button">, "aria-label"> {
  /** Name for screen readers. */
  label: string;
  variant?: keyof typeof variants;
  size: keyof typeof sizes;
  /** Only for the place of the button and when it shows. */
  className?: string;
}

/** Button with an icon alone as its child. */
export default function IconButton({ label, variant = "ghost", size, className = "", ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      className={`cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
    />
  );
}
