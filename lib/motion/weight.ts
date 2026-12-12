import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { pointer } from "./pointer";

/**
 * M4 / M13 · letters near the cursor lift and stretch upward, eased by distance (a soft wave under the pointer).
 * The brief's Fraunces weight axis does not exist on a single-weight condensed face, so the same "letters react to the
 * cursor" idea is done with transforms. Opt in with `data-wght` on a display-type element.
 * Chars come from the reveal split (class "ch") or are split here.
 */
export const WEIGHT = { radius: 260, lift: 0.07, stretch: 0.1, ease: 0.16 };

export function initWeight() {
  const els = [...document.querySelectorAll<HTMLElement>("[data-wght]")];
  const splits: SplitText[] = [];
  const state = new WeakMap<Element, number>(); // current 0..1 per char

  for (const el of els) {
    if (el.hasAttribute("data-reveal")) continue; // its reveal split already provides .ch
    splits.push(SplitText.create(el, { type: "chars", charsClass: "ch", autoSplit: true }));
  }

  const tick = () => {
    for (const el of els) {
      const chars = el.querySelectorAll<HTMLElement>(".ch");
      if (!chars.length) continue;
      const box = el.getBoundingClientRect();
      const near =
        pointer.seen &&
        pointer.x > box.left - WEIGHT.radius &&
        pointer.x < box.right + WEIGHT.radius &&
        pointer.y > box.top - WEIGHT.radius &&
        pointer.y < box.bottom + WEIGHT.radius;
      const em = parseFloat(getComputedStyle(el).fontSize);
      chars.forEach((ch) => {
        let target = 0;
        if (near) {
          const r = ch.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          const f = Math.max(0, 1 - d / WEIGHT.radius);
          target = f * f;
        }
        const cur = state.get(ch) ?? 0;
        if (cur === target) return;
        const next = Math.abs(target - cur) < 0.004 ? target : cur + (target - cur) * WEIGHT.ease;
        state.set(ch, next);
        gsap.set(ch, { y: -next * WEIGHT.lift * em, scaleY: 1 + next * WEIGHT.stretch });
      });
    }
  };
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    splits.forEach((s) => s.revert());
    els.forEach((el) => el.querySelectorAll<HTMLElement>(".ch").forEach((c) => gsap.set(c, { y: 0, scaleY: 1 })));
  };
}
