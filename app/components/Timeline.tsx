import type { ReactNode } from "react";
import type { IconType } from "react-icons";

export interface TimelineItem {
  icon: IconType;
  period: string;
  title: string;
  subtitle: string;
  description: ReactNode;
}

const lineClass = "absolute -bottom-3 left-4 w-px -translate-x-1/2 bg-border-strong";

// Expects items newest first: the line runs on above the first marker, which is highlighted.
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div>
      <div className="relative h-2" aria-hidden>
        <span className={`${lineClass} top-0`} />
      </div>
      <ol>
        {items.map(({ icon: Icon, ...item }) => (
          <li key={item.period} className="group relative pb-8 pl-12 last:pb-0">
            <span
              className="absolute left-0 top-3 flex size-8 items-center justify-center rounded-full border border-border-strong text-muted-foreground group-first:bg-accent group-first:text-accent-foreground"
              aria-hidden
            >
              <Icon size={16} />
            </span>
            <span className={`${lineClass} top-11 group-last:hidden`} aria-hidden />
            <p className="text-xs text-muted-foreground">{item.period}</p>
            <p className="flex flex-wrap items-baseline gap-x-1.5">
              <span>{item.title}</span> <span className="text-sm text-muted-foreground">{item.subtitle}</span>
            </p>
            <div className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
