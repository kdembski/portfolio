import { SPRITE_PX } from "@/features/mascot/engine/poses";
import laptop from "@/features/mascot/sprites/laptop.svg";

const COLUMN_WIDTH = 24;

/** The laptop at the mascot's left side, behind its body and over the sign. */
export default function Laptop({ column }: { column: number }) {
  return (
    <div aria-hidden className="absolute top-0 -left-10.5 h-15 w-18 overflow-hidden">
      <svg width={648} height={60} viewBox="0 0 216 20" style={{ translate: `${column * -COLUMN_WIDTH * SPRITE_PX}px` }}>
        <use href={`${laptop.src}#laptop`} />
      </svg>
    </div>
  );
}
