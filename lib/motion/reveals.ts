import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { formatCount, type Count } from "@/lib/count";

/**
 * M7 · Text reveals and M9 · count-ups. Declarative via data attributes, so server components stay server components:
 *   data-reveal="lines"  split into masked lines, rise in
 *   data-reveal="chars"  big headings: masked lines, characters rise in
 *   data-reveal="fade"   small labels: fade + small y offset   (data-delay="0.1" optional)
 *   data-start="top bottom"  optional trigger line (default "top 85%"); use it for things that sit at the very bottom of the first screen
 *   data-count           numbers count up (data-prefix/-value/-decimals/-suffix)
 */
export const REVEAL = {
  start: "top 85%",
  lineDuration: 1.1,
  lineStagger: 0.08,
  charStagger: 0.025,
  fadeDuration: 0.9,
  ease: "expo.out",
  countDuration: 1.6,
  countEase: "power3.out",
  reducedDuration: 0.2,
};

export function initReveals(reduced: boolean) {
  const ctx = gsap.context(() => {
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      const kind = el.dataset.reveal;
      const delay = Number(el.dataset.delay ?? 0);
      const scrollTrigger = { trigger: el, start: el.dataset.start ?? REVEAL.start, once: true };
      el.setAttribute("data-rv", ""); // disarms the CSS failsafe

      if (reduced) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: REVEAL.reducedDuration, scrollTrigger });
        return;
      }
      if (kind === "fade") {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: REVEAL.fadeDuration, delay, ease: "power4.out", scrollTrigger },
        );
        return;
      }
      gsap.set(el, { autoAlpha: 1 });
      const chars = kind === "chars";
      SplitText.create(el, {
        type: chars ? "lines,chars" : "lines",
        charsClass: "ch", // used by the weight-shift effect (lib/motion/weight.ts)
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          // give descenders/ascenders room inside the clip, without moving layout
          self.masks.forEach((m) => {
            (m as HTMLElement).style.paddingBlock = "0.14em";
            (m as HTMLElement).style.marginBlock = "-0.14em";
          });
          return gsap.from(chars ? self.chars : self.lines, {
            yPercent: 110,
            duration: REVEAL.lineDuration,
            ease: REVEAL.ease,
            stagger: chars ? REVEAL.charStagger : REVEAL.lineStagger,
            delay,
            scrollTrigger,
          });
        },
      });
    });

    // M9 · count-ups
    if (!reduced) {
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const c: Count = {
          prefix: el.dataset.prefix ?? "",
          value: Number(el.dataset.value),
          decimals: Number(el.dataset.decimals ?? 0),
          suffix: el.dataset.suffix ?? "",
        };
        if (!Number.isFinite(c.value)) return;
        const o = { v: 0 };
        el.textContent = formatCount(c, 0);
        gsap.to(o, {
          v: c.value,
          duration: REVEAL.countDuration,
          ease: REVEAL.countEase,
          onUpdate: () => (el.textContent = formatCount(c, o.v)),
          onComplete: () => (el.textContent = formatCount(c)),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    }
  });
  return () => ctx.revert();
}
