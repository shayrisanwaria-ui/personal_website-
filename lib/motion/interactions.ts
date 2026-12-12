import { gsap } from "gsap";

/** M10 · magnetic links/buttons, and M9 · swatch-card tilt. Mouse only. */
export const MAGNET = { strength: 0.3, reach: 36, release: "elastic.out(1, 0.4)", releaseDuration: 1.2 };
export const TILT = { maxDeg: 6, duration: 0.6 };

export function initMagnetic() {
  const items = [...document.querySelectorAll<HTMLElement>("[data-magnetic]")].map((el) => ({
    el,
    x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
    on: false,
  }));

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    for (const it of items) {
      // measure against the un-shifted box so the hit area doesn't jitter
      const r = it.el.getBoundingClientRect();
      const x0 = gsap.getProperty(it.el, "x") as number;
      const y0 = gsap.getProperty(it.el, "y") as number;
      const cx = r.left - x0 + r.width / 2;
      const cy = r.top - y0 + r.height / 2;
      const inside =
        Math.abs(e.clientX - cx) < r.width / 2 + MAGNET.reach && Math.abs(e.clientY - cy) < r.height / 2 + MAGNET.reach;
      if (inside) {
        it.on = true;
        it.x((e.clientX - cx) * MAGNET.strength);
        it.y((e.clientY - cy) * MAGNET.strength);
      } else if (it.on) {
        it.on = false;
        gsap.to(it.el, { x: 0, y: 0, duration: MAGNET.releaseDuration, ease: MAGNET.release, overwrite: "auto" });
      }
    }
  };
  document.addEventListener("pointermove", move, { passive: true });
  return () => {
    document.removeEventListener("pointermove", move);
    items.forEach((it) => gsap.set(it.el, { x: 0, y: 0 }));
  };
}

export function initTilt() {
  let active: HTMLElement | null = null;
  const reset = (el: HTMLElement) =>
    gsap.to(el, { "--rx": 0, "--ry": 0, duration: TILT.duration, ease: "power3.out", overwrite: "auto" });

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = (e.target as HTMLElement).closest?.<HTMLElement>("[data-tilt]") ?? null;
    if (el !== active) {
      if (active) reset(active);
      active = el;
    }
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, {
      "--ry": px * TILT.maxDeg * 2,
      "--rx": -py * TILT.maxDeg * 2,
      duration: TILT.duration,
      ease: "power3.out",
      overwrite: "auto",
    });
  };
  document.addEventListener("pointermove", move, { passive: true });
  return () => {
    document.removeEventListener("pointermove", move);
    if (active) reset(active);
  };
}
