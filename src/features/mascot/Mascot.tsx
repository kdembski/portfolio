"use client";

import { prefersReducedMotion } from "@/features/mascot/engine/reduced-motion";
import { useMascot } from "@/features/mascot/engine/use-mascot";
import { ARM_LENGTH } from "@/features/mascot/sign/frames";
import mascot from "@/features/mascot/sprites/mascot.svg";
import signSprite from "@/features/mascot/sprites/sign.svg";
import "@/features/mascot/mascot.css";

/** Screen pixels per sprite pixel; all movement stays on this grid. */
const SPRITE_PX = 3;

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

export default function Mascot() {
  const { pose, arm, sign } = useMascot().view;

  return (
    // -bottom-0.75 skips the sprite's empty bottom row (3px at 60px), so the feet touch the screen edge.
    // left: 100px off the content (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 left-[min(50%+508px,100%-64px)] z-50 size-15">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute bottom-0 -left-6 h-18 w-9 cursor-pointer overflow-hidden ${sign ? "" : "invisible"}`}
        style={{ translate: `${(ARM_LENGTH - (sign?.at ?? arm)) * SPRITE_PX}px ${(sign?.drop ?? 0) * SPRITE_PX}px` }}
      >
        {/* <use> instead of an image: the file's fills read the CSS variables of the page. */}
        <svg aria-hidden width={252} height={72} viewBox="0 0 84 24" style={{ translate: `${(sign?.column ?? 0) * -12 * SPRITE_PX}px` }}>
          <use href={`${signSprite.src}#sign`} />
        </svg>
      </button>
      {/* Arm: over the post, behind the body. */}
      <div className="absolute top-9.75 right-6.75 h-1.5 bg-(--mascot-body)" style={{ width: arm * SPRITE_PX }} />
      <div className="relative size-15 overflow-hidden">
        <svg aria-hidden width={300} height={60} viewBox="0 0 100 20" style={{ translate: `${pose.column * -20 * SPRITE_PX}px` }}>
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
    </div>
  );
}
