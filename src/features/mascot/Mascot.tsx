"use client";

import { useRef } from "react";
import Dog from "@/features/mascot/dog/Dog";
import { SPRITE_PX } from "@/features/mascot/engine/poses";
import { useDrag } from "@/features/mascot/engine/use-drag";
import { useMascot } from "@/features/mascot/engine/use-mascot";
import Laptop from "@/features/mascot/laptop/Laptop";
import MiddleLine from "@/features/mascot/portal/MiddleLine";
import Portal from "@/features/mascot/portal/Portal";
import PortalHint from "@/features/mascot/portal/PortalHint";
import Sign from "@/features/mascot/sign/Sign";
import mascot from "@/features/mascot/sprites/mascot.svg";
import "@/features/mascot/mascot.css";

/** Arm pixels covered by the body. */
const HIDDEN_ARM = 9;

/** Sprite pixels of the arm: level behind the body, then a step down or up per pixel until the hand's depth. */
function getArmPath(arm: number, drop: number) {
  return Array.from({ length: arm }, (_, index) => {
    const reach = Math.max(0, index - HIDDEN_ARM);
    const fall = Math.max(-reach, Math.min(drop, reach));

    return `M${10 - index} ${13 + fall}h1v2h-1z`;
  }).join("");
}

export default function Mascot() {
  const { view, ...controls } = useMascot();
  const { pose, offset, arm, sign, laptop, dog, portals, held } = view;
  const drop = sign?.drop ?? 0;
  const target = portals.find(({ side }) => side === "left");
  const flying = offset.x !== 0 || offset.y !== 0;

  const cornerRef = useRef<HTMLDivElement>(null);
  const dragHandlers = useDrag(cornerRef, flying, controls);

  return (
    <>
      {portals.map((portal) => <Portal key={`${portal.side} ${portal.height}`} {...portal} />)}
      {target && <MiddleLine visible={target.open} />}
      {target && held && <PortalHint offset={offset} height={target.height} />}
      {/* -bottom-0.75 skips the sprite's empty bottom row (3px at 60px), so the feet touch the screen edge.
          --mascot-left: at the edge of the content column (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge with the laptop out. */}
      <div ref={cornerRef} className="pointer-events-none fixed -bottom-0.75 left-(--mascot-left) z-50 size-15">
        <Sign sign={sign} arm={arm} />
        <div className="absolute inset-0" style={{ translate: `${offset.x}px ${offset.y}px` }}>
          {/* Arm: over the post, behind the body. */}
          <svg aria-hidden viewBox="0 0 20 20" shapeRendering="crispEdges" className="absolute inset-0 size-full overflow-visible">
            <path className="fill-(--mascot-body)" d={getArmPath(arm, drop)} />
          </svg>
          {laptop !== null && <Laptop column={laptop} />}
          {dog && <Dog {...dog} />}
          <div className="relative size-15 overflow-hidden">
            <svg aria-hidden width={900} height={60} viewBox="0 0 300 20" style={{ translate: `${pose.column * -20 * SPRITE_PX}px` }}>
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
            {...dragHandlers}
          />
        </div>
      </div>
    </>
  );
}
