import type { ReactNode } from "react";

/** List item: render inside a <ul>. */
export default function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-zinc-500/10 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
      {children}
    </li>
  );
}
