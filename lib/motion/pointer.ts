/** Shared pointer state for shaders, the letter weight shift. Mutable, read every frame. */
export const pointer = {
  x: -9999,
  y: -9999,
  px: -9999, // previous frame
  py: -9999,
  speed: 0, // px/frame, eased
  seen: false,
  taps: [] as { x: number; y: number }[], // touch taps waiting to be turned into ripples
};

export function initPointer() {
  const move = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.seen = true;
  };
  const down = (e: PointerEvent) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") pointer.taps.push({ x: e.clientX, y: e.clientY });
  };
  const leave = () => {
    pointer.x = pointer.y = pointer.px = pointer.py = -9999;
    pointer.seen = false;
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", down, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  return () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    document.documentElement.removeEventListener("pointerleave", leave);
  };
}
