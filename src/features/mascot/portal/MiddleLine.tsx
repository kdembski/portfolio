/** A dashed line down the middle of the window: past it the mascot can be neither carried nor caught. */
export default function MiddleLine({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden
      className={`portal pointer-events-none fixed inset-y-0 left-1/2 z-40 w-0.75 -translate-x-1/2 bg-[repeating-linear-gradient(var(--portal-ring)_0_12px,transparent_12px_24px)] transition-opacity duration-300 starting:opacity-0 ${visible ? "opacity-60" : "opacity-0"}`}
    />
  );
}
