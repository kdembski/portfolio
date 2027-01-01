"use client";

import { useRef, type PointerEvent } from "react";
import { SPRITE_PX } from "@/features/mascot/engine/poses";
import { prefersReducedMotion } from "@/features/mascot/engine/reduced-motion";
import { getSwing, getSwingVelocity, type PointerSample } from "@/features/mascot/engine/throw";
import type { Bounds, Point } from "@/features/mascot/engine/types";
import { useMascot } from "@/features/mascot/engine/use-mascot";
import Portal from "@/features/mascot/portal/Portal";
import { ARM_LENGTH, SIGN } from "@/features/mascot/sign/frames";
import { useNeonFlicker } from "@/features/mascot/sign/use-neon-flicker";
import mascot from "@/features/mascot/sprites/mascot.svg";
import signSprite from "@/features/mascot/sprites/sign.svg";
import { useLocale } from "@/shared/i18n/use-locale";
import "@/features/mascot/mascot.css";

const backToTop = { en: "Back to top", pl: "Wróć na górę" };

/** Arm pixels covered by the body. */
const HIDDEN_ARM = 9;

/** Rows of sign.svg that hold the open sign. The button is that tall, but ends one row above the screen edge when the post sinks below it. */
const SIGN_TOP_ROW = 2;
const SIGN_ROWS = 24;

/** Less movement than this is a click, not a drag. */
const DRAG_THRESHOLD_PX = 6;

const FRAME_GLOW = "drop-shadow-[0_0_5px_var(--sign-frame)]";

/** Groups of sign.svg, bottom to top: the board and the post cover the glow of the frame. Neon is lit only on the open sign. */
const SIGN_LAYERS = [
  { id: "frame-top", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-right", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-bottom", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-left", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "board", neon: false, lit: "", unlit: "brightness-40" },
  { id: "arrow", neon: true, lit: "", unlit: "brightness-40" },
  { id: "post", neon: false, lit: "", unlit: "" },
];

/** Sprite pixels of the arm: level behind the body, then a step down or up per pixel until the hand's depth. */
function getArmPath(arm: number, drop: number) {
  return Array.from({ length: arm }, (_, index) => {
    const reach = Math.max(0, index - HIDDEN_ARM);
    const fall = Math.max(-reach, Math.min(drop, reach));

    return `M${10 - index} ${13 + fall}h1v2h-1z`;
  }).join("");
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

/** Offsets that keep the mascot inside the window, measured from its corner. */
function getBounds(corner: HTMLElement): Bounds {
  const { left, right, top } = corner.getBoundingClientRect();

  return { minX: -left, maxX: document.documentElement.clientWidth - right, minY: -top, maxY: 0 };
}

export default function Mascot() {
  const { view, grab, move, release } = useMascot();
  const locale = useLocale();
  const { pose, offset, arm, sign, portals } = view;
  const drop = sign?.drop ?? 0;
  const lit = sign?.column === SIGN.open;
  const flying = offset.x !== 0 || offset.y !== 0;

  const cornerRef = useRef<HTMLDivElement>(null);
  const signRef = useNeonFlicker<HTMLButtonElement>(lit);
  const pressRef = useRef<{ pointerId: number; start: Point; dragging: boolean; swing: PointerSample[] } | null>(null);

  function press(event: PointerEvent<HTMLElement>) {
    if (pressRef.current || event.button !== 0) return;

    const start = { x: event.clientX, y: event.clientY };

    event.currentTarget.setPointerCapture(event.pointerId);
    pressRef.current = { pointerId: event.pointerId, start, dragging: flying, swing: [] };

    // In flight there is no click to tell apart from a drag, so the press alone catches the mascot.
    if (flying) grab(start);
  }

  function pull(event: PointerEvent<HTMLElement>) {
    const held = pressRef.current;
    if (held?.pointerId !== event.pointerId || !cornerRef.current) return;

    const pointer = { x: event.clientX, y: event.clientY };
    held.swing = [...getSwing(held.swing, event.timeStamp), { ...pointer, at: event.timeStamp }];

    if (!held.dragging) {
      if (Math.hypot(pointer.x - held.start.x, pointer.y - held.start.y) < DRAG_THRESHOLD_PX) return;

      held.dragging = true;
      grab(held.start);
    }

    move(pointer, getBounds(cornerRef.current));
  }

  function letGo(event: PointerEvent<HTMLElement>) {
    const held = pressRef.current;
    if (held?.pointerId !== event.pointerId || !cornerRef.current) return;
    if (held.dragging) release(getSwingVelocity(held.swing, event.timeStamp), getBounds(cornerRef.current));

    pressRef.current = null;
  }

  return (
    <>
      {portals.map((portal) => <Portal key={`${portal.side} ${portal.height}`} {...portal} />)}
      {/* -bottom-0.75 skips the sprite's empty bottom row (3px at 60px), so the feet touch the screen edge.
          left: 100px off the content (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge. */}
      <div ref={cornerRef} className="pointer-events-none fixed -bottom-0.75 left-[min(50%+511px,100%-64px)] z-50 size-15">
        <button
          ref={signRef}
          type="button"
          onClick={scrollToTop}
          aria-label={backToTop[locale]}
          className={`pointer-events-auto absolute -top-5.25 -left-6.75 w-10.5 cursor-pointer ${sign ? "" : "invisible"}`}
          style={{
            height: (SIGN_ROWS - Math.max(0, drop - 1)) * SPRITE_PX,
            translate: `${(ARM_LENGTH - (sign?.at ?? arm)) * SPRITE_PX}px ${drop * SPRITE_PX}px`,
          }}
        >
          {/* <use> instead of an image: the file's fills read the CSS variables of the page. */}
          {SIGN_LAYERS.map((layer) => (
            <span
              key={layer.id}
              aria-hidden
              data-neon={layer.neon || undefined}
              className={`absolute inset-x-0 top-0 h-18 overflow-hidden ${lit ? layer.lit : layer.unlit}`}
            >
              <svg width={336} height={87} viewBox="0 0 112 29" style={{ translate: `${(sign?.column ?? 0) * -14 * SPRITE_PX}px ${-SIGN_TOP_ROW * SPRITE_PX}px` }}>
                <use href={`${signSprite.src}#${layer.id}`} />
              </svg>
            </span>
          ))}
        </button>
        <div className="absolute inset-0" style={{ translate: `${offset.x}px ${offset.y}px` }}>
          {/* Arm: over the post, behind the body. */}
          <svg aria-hidden viewBox="0 0 20 20" shapeRendering="crispEdges" className="absolute inset-0 size-full overflow-visible">
            <path className="fill-(--mascot-body)" d={getArmPath(arm, drop)} />
          </svg>
          <div className="relative size-15 overflow-hidden">
            <svg aria-hidden width={840} height={60} viewBox="0 0 280 20" style={{ translate: `${pose.column * -20 * SPRITE_PX}px` }}>
              <use href={`${mascot.src}#mascot`} />
            </svg>
          </div>
          {/* Eyelids over the eye pixels (cols 5-6 and 13-14, rows 10-11 of the 20px sprite). */}
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            shapeRendering="crispEdges"
            className="absolute inset-0 size-full"
            style={{ translate: `${pose.faceX * SPRITE_PX}px ${pose.faceY * SPRITE_PX}px` }}
          >
            <g className="fill-(--mascot-body) motion-safe:animate-[blink_4.5s_infinite]" style={{ transformBox: "fill-box", transformOrigin: "top" }}>
              <rect x="5" y="10" width="2" height="2" />
              <rect x="13" y="10" width="2" height="2" />
            </g>
          </svg>
          {/* Drag area: from the top of the idle body down, without its left edge, which overlaps the sign's button.
              Away from the corner it reaches 60px past the sprite on every side, so the moving ball can be caught. */}
          <div
            data-flying={flying || undefined}
            className={`pointer-events-auto absolute cursor-grab touch-none select-none active:cursor-grabbing ${flying ? "-inset-15" : "top-5.25 right-0 bottom-0 left-3.75"}`}
            onPointerDown={press}
            onPointerMove={pull}
            onLostPointerCapture={letGo}
          />
        </div>
      </div>
    </>
  );
}
