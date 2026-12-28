import type { ReactNode } from "react";

/** List item: render inside a <ul>. */
export default function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
      {children}
    </li>
  );
}
