import { gsap } from "gsap";

/**
 * Horizontal pan engine for the Work and Education overlays: wheel, drag (mouse / touch / pen), arrow keys, eased every frame.
 * The caller reads `x` (eased position, 0…max) from `onFrame`.
 */
export type Pan = {
  readonly x: number;
  max: number;
  to(x: number): void;
  onFrame(cb: (x: number, max: number, v: number) => void): void;
  destroy(): void;
};

export function createPan(el: HTMLElement, { ease = 0.12, reduced = false } = {}): Pan {
  let x = 0;
  let target = 0;
  let v = 0;
  let max = 0;
  let drag: { id: number; sx: number; start: number; moved: boolean; last: number; lastT: number; vel: number } | null = null;
  const cbs: ((x: number, max: number, v: number) => void)[] = [];
  const clamp = (n: number) => Math.max(0, Math.min(max, n));

  const tick = () => {
    const prev = x;
    x += (target - x) * (reduced ? 1 : ease);
    if (Math.abs(target - x) < 0.05) x = target;
    v = x - prev;
    cbs.forEach((cb) => cb(x, max, v));
  };

  const wheel = (e: WheelEvent) => {
    e.preventDefault();
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    target = clamp(target + d * (e.deltaMode === 1 ? 32 : 1));
  };
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest("button, [data-nodrag]")) return;
    drag = { id: e.pointerId, sx: e.clientX, start: target, moved: false, last: e.clientX, lastT: performance.now(), vel: 0 };
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    }
    if (!drag.moved) return;
    const now = performance.now();
    drag.vel = (drag.last - e.clientX) / Math.max(1, now - drag.lastT);
    drag.last = e.clientX;
    drag.lastT = now;
    target = clamp(drag.start - dx * 1.15);
    x = target - (target - x) * 0.4; // follow the finger closely
  };
  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.moved) target = clamp(target + drag.vel * 260); // a little throw
    el.classList.remove("is-dragging");
    drag = null;
  };
  // a drag must not count as a click on a tile
  const click = (e: MouseEvent) => {
    if (el.dataset.justDragged === "1") {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const flagDrag = () => {
    if (drag?.moved) {
      el.dataset.justDragged = "1";
      setTimeout(() => delete el.dataset.justDragged, 60);
    }
  };
  const key = (e: KeyboardEvent) => {
    const step = Math.max(240, window.innerWidth * 0.4);
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") target = clamp(target + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") target = clamp(target - step);
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = max;
    else return;
    e.preventDefault();
  };

  el.addEventListener("wheel", wheel, { passive: false });
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointerup", flagDrag, true);
  el.addEventListener("pointercancel", up);
  el.addEventListener("click", click, true);
  window.addEventListener("keydown", key);
  gsap.ticker.add(tick);

  return {
    get x() { return x; },
    get max() { return max; },
    set max(n: number) { max = Math.max(0, n); target = clamp(target); },
    to(n) { target = clamp(n); },
    onFrame(cb) { cbs.push(cb); },
    destroy() {
      gsap.ticker.remove(tick);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerup", flagDrag, true);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("click", click, true);
      window.removeEventListener("keydown", key);
    },
  };
}
