import Image from "next/image";
import mascot from "@/features/layout/mascot.svg";

export default function Mascot() {
  return (
    // Sprite's bottom row of 24 is empty: -bottom-0.75 (3px at 72px) puts the feet on the screen edge.
    <div aria-hidden className="pointer-events-none fixed -bottom-0.75 right-16 z-50 hidden size-18 md:block">
      <Image src={mascot} alt="" width={72} height={72} loading="eager" draggable={false} />
      {/* Eyelids over the eye pixels (cols 6-7 and 16-17, rows 12-13 of the 24px sprite). */}
      <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="absolute inset-0 size-full">
        <g className="fill-primary motion-safe:animate-blink" style={{ transformBox: "fill-box", transformOrigin: "top" }}>
          <rect x="6" y="12" width="2" height="2" />
          <rect x="16" y="12" width="2" height="2" />
        </g>
      </svg>
    </div>
  );
}
