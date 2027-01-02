import { SPRITE_PX } from "@/features/mascot/engine/poses";
import type { DogView } from "@/features/mascot/engine/types";
import dog from "@/features/mascot/sprites/dog.svg";

const COLUMN_WIDTH = 29;

/** The dog at the mascot's right side. On narrow screens the edge of the window cuts it off behind the head. */
export default function Dog({ column, at }: DogView) {
  return (
    <div aria-hidden className="absolute top-0 left-11.25 h-15 w-21.75 overflow-hidden" style={{ translate: `${at * SPRITE_PX}px` }}>
      <svg width={1392} height={60} viewBox="0 0 464 20" style={{ translate: `${column * -COLUMN_WIDTH * SPRITE_PX}px` }}>
        <use href={`${dog.src}#dog`} />
      </svg>
    </div>
  );
}
