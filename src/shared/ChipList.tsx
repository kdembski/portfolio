export default function ChipList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}
