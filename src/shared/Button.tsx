import NextLink from "next/link";
import type { ComponentProps } from "react";
import { linkVariants } from "@/shared/Link";

const boxClass = "border px-4 py-2 text-sm font-medium";

const variants = {
  primary: `${boxClass} border-foreground bg-foreground text-background hover:opacity-90`,
  secondary: `${boxClass} border-border-strong hover:bg-accent hover:text-accent-foreground`,
  /** An action inside a text, in the size of that text. */
  link: linkVariants.muted,
};

type ButtonProps = { variant: keyof typeof variants } & (
  | ({ href?: undefined } & Omit<ComponentProps<"button">, "className">)
  | Omit<ComponentProps<typeof NextLink>, "className">
);

/** Button with a text; with `href` a link that looks like one. */
export default function Button({ variant, ...props }: ButtonProps) {
  const className = `cursor-pointer ${variants[variant]}`;

  if (props.href !== undefined) return <NextLink {...props} className={className} />;

  return <button type="button" {...props} className={className} />;
}
