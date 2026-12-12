import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { motion, prefersReducedMotion } from "@/lib/store";
import { initLenis, getLenis, scrollTarget } from "./lenis";
import { initReveals } from "./reveals";
import { initMagnetic, initTilt } from "./interactions";
import { initPointer } from "./pointer";
import { initWeight } from "./weight";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

/** Once per session: smooth scroll, velocity store, tilt. (The section colour morph, M8, was removed in Round 2: one flat palette.) */
export function initGlobal() {
  const reduced = prefersReducedMotion();
  motion.reduced = reduced;
  const stopLenis = initLenis(reduced);
  const stopTilt = reduced ? () => {} : initTilt();
  const stopPointer = initPointer();
  return {
    destroy() {
      stopLenis();
      stopTilt();
      stopPointer();
    },
  };
}

/** On every route: reveals, count-ups, magnetic elements. Returns cleanup. */
export function initPage() {
  const reduced = prefersReducedMotion();
  getLenis()?.scrollTo(0, { immediate: true, force: true });
  const stopReveals = initReveals(reduced);
  const stopMagnetic = reduced ? () => {} : initMagnetic();
  const stopWeight = reduced || window.matchMedia("(pointer: coarse)").matches ? () => {} : initWeight();
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    // a deep link (/#about, /#experience) lands on its slide once the page has armed itself
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      const l = getLenis();
      if (l) l.scrollTo(scrollTarget(target), { immediate: true, force: true });
      else target.scrollIntoView();
    }
  });
  return () => {
    stopReveals();
    stopMagnetic();
    stopWeight();
  };
}
