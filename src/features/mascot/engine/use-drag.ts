import { useRef, type PointerEvent, type RefObject } from "react";
import { getSwing, getSwingVelocity, type PointerSample } from "@/features/mascot/engine/throw";
import type { Bounds, Point } from "@/features/mascot/engine/types";
import type { MascotControls } from "@/features/mascot/engine/use-mascot";

/** Less movement than this is a click, not a drag. */
const DRAG_THRESHOLD_PX = 6;

/** Offsets that keep the mascot inside the window, measured from its corner. */
function getBounds(corner: HTMLElement): Bounds {
  const { left, right, top } = corner.getBoundingClientRect();

  return {
    minX: -left,
    maxX: document.documentElement.clientWidth - right,
    minY: -top,
    maxY: 0,
    narrow: matchMedia("(width < 40rem)").matches,
  };
}

/** Pointer handlers that drag and throw the mascot; `corner` is its place at rest. */
export function useDrag(corner: RefObject<HTMLElement | null>, flying: boolean, { grab, move, release }: MascotControls) {
  const pressRef = useRef<{ pointerId: number; start: Point; dragging: boolean; swing: PointerSample[] } | null>(null);

  function press(event: PointerEvent<HTMLElement>) {
    if (pressRef.current || event.button !== 0 || !corner.current) return;

    const start = { x: event.clientX, y: event.clientY };

    event.currentTarget.setPointerCapture(event.pointerId);
    pressRef.current = { pointerId: event.pointerId, start, dragging: flying, swing: [] };

    // In flight there is no click to tell apart from a drag, so the press alone catches the mascot.
    if (flying) grab(start, getBounds(corner.current));
  }

  function pull(event: PointerEvent<HTMLElement>) {
    const held = pressRef.current;
    if (held?.pointerId !== event.pointerId || !corner.current) return;

    const pointer = { x: event.clientX, y: event.clientY };
    held.swing = [...getSwing(held.swing, event.timeStamp), { ...pointer, at: event.timeStamp }];

    const bounds = getBounds(corner.current);

    if (!held.dragging) {
      if (Math.hypot(pointer.x - held.start.x, pointer.y - held.start.y) < DRAG_THRESHOLD_PX) return;

      held.dragging = true;
      grab(held.start, bounds);
    }

    move(pointer, bounds);
  }

  function letGo(event: PointerEvent<HTMLElement>) {
    const held = pressRef.current;
    if (held?.pointerId !== event.pointerId || !corner.current) return;
    if (held.dragging) release(getSwingVelocity(held.swing, event.timeStamp), getBounds(corner.current));

    pressRef.current = null;
  }

  return { onPointerDown: press, onPointerMove: pull, onLostPointerCapture: letGo };
}
