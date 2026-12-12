import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/lib/store";

/** M2 · Smooth scroll. Lenis driven by gsap.ticker; exposes smoothed velocity in `motion`. */
export const LENIS = { lerp: 0.1, velocitySmoothing: 0.1 };
/** scroll speed (px/frame, smoothed) at which the display-type RGB fringe reaches full strength */
export const FX = { fullAt: 38 };

let instance: Lenis | null = null;
export const getLenis = () => instance;

/**
 * Where to scroll for an element. Sections of the home page are stacked (Round 4): a covered section is `position: sticky`, so its
 * on-screen box is not where it lives in the page. Those are placed by the heights of what comes before them in the stack.
 */
export function scrollTarget(el: HTMLElement | null): number {
  if (!el) return 0;
  const stack = el.parentElement?.hasAttribute("data-stack") ? el.parentElement : null;
  if (!stack) return el.getBoundingClientRect().top + window.scrollY;
  let y = stack.getBoundingClientRect().top + window.scrollY;
  for (let s = el.previousElementSibling as HTMLElement | null; s; s = s.previousElementSibling as HTMLElement | null) y += s.offsetHeight;
  return y;
}

export function initLenis(reduced: boolean) {
  let lastY = window.scrollY;
  let lastFx = -1;

  const tick = (time: number) => {
    instance?.raf(time * 1000);
    // velocity in px/frame: Lenis' own when running, otherwise scroll delta (native scroll)
    const v = instance ? instance.velocity : window.scrollY - lastY;
    lastY = window.scrollY;
    motion.velocity = v;
    motion.smooth += (v - motion.smooth) * LENIS.velocitySmoothing;
    if (Math.abs(motion.smooth) < 0.01) motion.smooth = 0;
    // RGB fringe strength for display type (CSS: html[data-fx] .display), quantised so the style only changes when it matters
    const fx = Math.min(1, Math.abs(motion.smooth) / FX.fullAt);
    const q = Math.round(fx * 20) / 20;
    if (q !== lastFx) {
      lastFx = q;
      const root = document.documentElement;
      if (q === 0) {
        root.removeAttribute("data-fx");
        root.style.removeProperty("--fx");
      } else {
        root.setAttribute("data-fx", "");
        root.style.setProperty("--fx", String(q));
      }
    }
  };

  // Same-page hash links (#about, /#about from the header) glide instead of jumping. Lenis' own `anchors` option does not stop the
  // browser's (or next/link's) instant jump, which then fights the glide, so the click is taken here, in the capture phase,
  // before next/link sees it: default prevented, Lenis scrolls, the hash is written to the address bar.
  const onAnchorClick = (e: MouseEvent) => {
    if (!instance || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const el = id === "top" ? null : document.getElementById(id);
    if (id !== "top" && !el) return;
    e.preventDefault();
    instance.scrollTo(scrollTarget(el));
    if (url.hash !== location.hash) {
      try {
        history.pushState(history.state, "", url.hash);
      } catch {
        /* a sandboxed frame may refuse; the scroll has already happened */
      }
    }
  };

  if (!reduced) {
    instance = new Lenis({ lerp: LENIS.lerp, autoRaf: false });
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", onAnchorClick, true);
  }
  gsap.ticker.add(tick);

  return () => {
    document.removeEventListener("click", onAnchorClick, true);
    gsap.ticker.remove(tick);
    instance?.destroy();
    instance = null;
    motion.smooth = 0;
    motion.velocity = 0;
    document.documentElement.removeAttribute("data-fx");
    document.documentElement.style.removeProperty("--fx");
  };
}
