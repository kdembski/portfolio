import { SPRITE_PX } from "@/features/mascot/engine/poses";
import laptop from "@/features/mascot/sprites/laptop.svg";

const COLUMN_WIDTH = 18;

/** The laptop at the mascot's right side, behind its body. */
export default function Laptop({ column }: { column: number }) {
  return (
    <div aria-hidden className="absolute top-0 left-7.5 h-15 w-13.5 overflow-hidden">
      <svg width={648} height={60} viewBox="0 0 216 20" style={{ translate: `${column * -COLUMN_WIDTH * SPRITE_PX}px` }}>
        <use href={`${laptop.src}#laptop`} />
      </svg>
    </div>
  );
}
