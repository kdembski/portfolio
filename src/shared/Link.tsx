import NextLink from "next/link";
import type { ComponentProps } from "react";

export const linkVariants = {
  /** In a text or on its own. */
  underlined: "underline",
  /** In navigation, where the place alone tells that it is a link. */
  plain: "hover:underline",
  /** Less important than the content next to it. */
  muted: "text-muted-foreground hover:underline",
};

interface LinkProps extends Omit<ComponentProps<typeof NextLink>, "className"> {
  variant?: keyof typeof linkVariants;
  /** Without it the link takes the size of the text around it. */
  size?: "sm";
}

/** Link to a page or another site, with an optional icon among its children. */
export default function Link({ variant = "underlined", size, ...props }: LinkProps) {
  const sizeClass = size === "sm" ? "text-sm" : "";

  return (
    <NextLink
      {...props}
      className={`has-[svg]:inline-flex has-[svg]:items-center has-[svg]:gap-2 ${linkVariants[variant]} ${sizeClass}`}
    />
  );
}
