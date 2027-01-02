import { useRef, type MouseEvent, type PointerEvent, type RefObject } from "react";
import { prefersReducedMotion } from "@/shared/reduced-motion";

// Mouse movement in px that turns a click into a drag.
const DRAG_THRESHOLD = 5;
// Glide after a drag: how fast it slows down (ms), the speed at which it stops (px/ms),
// and how long the mouse may rest before the release (ms) to still start one.
const GLIDE_DECAY = 200;
const GLIDE_MIN_SPEED = 0.03;
const GLIDE_MAX_REST = 50;

/** Drag of a horizontally scrolled row with the mouse, with a glide after the release. */
export function useRowDrag(row: RefObject<HTMLElement | null>) {
  const drag = useRef({ startX: 0, startLeft: 0, moved: false, lastX: 0, lastTime: 0, velocity: 0 });
  // Animation frame of the running glide, 0 when there is none.
  const glideFrame = useRef(0);

  function stopGlide() {
    cancelAnimationFrame(glideFrame.current);
    glideFrame.current = 0;
  }

  // Keeps scrolling at the given speed (px/ms) and slows down until it stops or reaches an end.
  function glide(velocity: number) {
    let position = row.current!.scrollLeft;
    let lastTime: number | null = null;

    function step(time: number) {
      const elapsed = time - (lastTime ?? time);
      lastTime = time;
      position += velocity * elapsed;
      velocity *= Math.exp(-elapsed / GLIDE_DECAY);
      glideFrame.current = 0;
      if (!row.current) return;

      row.current.scrollTo({ left: position, behavior: "instant" });
      const end = row.current.scrollWidth - row.current.clientWidth;
      if (Math.abs(velocity) < GLIDE_MIN_SPEED || position < 0 || position > end) return;
      glideFrame.current = requestAnimationFrame(step);
    }

    glideFrame.current = requestAnimationFrame(step);
  }

  // Pressing during a glide only stops it, so it counts as a drag and does not open a screenshot.
  function onPointerDown(e: PointerEvent) {
    const moved = glideFrame.current !== 0;
    stopGlide();
    drag.current = {
      startX: e.clientX,
      startLeft: row.current!.scrollLeft,
      moved,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      velocity: 0,
    };
  }

  // Mouse only: touch already scrolls the row natively.
  function onPointerMove(e: PointerEvent) {
    if (e.pointerType !== "mouse" || e.buttons !== 1) return;
    const { lastX, lastTime, velocity } = drag.current;
    const currentVelocity = (lastX - e.clientX) / Math.max(e.timeStamp - lastTime, 1);
    drag.current.velocity = (velocity + currentVelocity) / 2;
    drag.current.lastX = e.clientX;
    drag.current.lastTime = e.timeStamp;

    const distance = e.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(distance) < DRAG_THRESHOLD) return;

    drag.current.moved = true;
    row.current!.setPointerCapture(e.pointerId);
    row.current!.scrollTo({ left: drag.current.startLeft - distance, behavior: "instant" });
  }

  function onPointerUp(e: PointerEvent) {
    const { moved, lastTime, velocity } = drag.current;
    if (!moved || e.timeStamp - lastTime > GLIDE_MAX_REST) return;
    if (prefersReducedMotion()) return;
    glide(velocity);
  }

  // The click that ends a drag must not open the screenshot.
  function onClickCapture(e: MouseEvent) {
    if (!drag.current.moved) return;
    e.stopPropagation();
    drag.current.moved = false;
  }

  return {
    stopGlide,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onWheel: stopGlide, onClickCapture },
  };
}
