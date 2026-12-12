"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { palette, withAlpha } from "@/content/theme";
import { prefersReducedMotion } from "@/lib/store";

/**
 * M10 · Custom cursor (Round 2 sizes): an 8px Warm White dot (lerped) → a ring of at most 32px over links and buttons →
 * a disc of at most 64px, Warm White with the label in Bluebonnet (Satoshi 12px), where `data-cursor="Label"` is set.
 * Over a Warm White surface (`data-surface="light"`: the resume button, the card captions) the same shapes are drawn in
 * Bluebonnet so the cursor never disappears. Hidden on touch devices. The smooth follow is unchanged.
 */
const SIZE = { dot: 8, ring: 32, disc: 64 };

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    const lab = label.current!;
    const reduced = prefersReducedMotion();
    const root = document.documentElement;
    root.classList.add("has-cursor");

    gsap.set(el, { xPercent: -50, yPercent: -50, x: -100, y: -100, width: SIZE.dot, height: SIZE.dot, autoAlpha: 0 });
    const d = reduced ? 0 : 0.28;
    const xTo = gsap.quickTo(el, "x", { duration: d, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: d, ease: "power3.out" });

    let shown = false;
    let mode = "";
    const set = (kind: "dot" | "ring" | "disc", text: string, target: Element | null) => {
      const light = !!target?.closest('[data-surface="light"], .theme-cream');
      const k = `${kind}:${text}:${light}`;
      if (k === mode) return;
      mode = k;
      const ink = light ? palette.bluebonnet : palette.warmwhite; // the cursor's own colour
      const onInk = light ? palette.warmwhite : palette.bluebonnet; // the label drawn on a disc
      const base = { duration: reduced ? 0 : 0.5, ease: "expo.out", overwrite: "auto" } as const;
      if (kind === "disc") {
        lab.textContent = text;
        gsap.to(el, { width: SIZE.disc, height: SIZE.disc, backgroundColor: ink, borderColor: ink, borderWidth: 0, ...base });
        gsap.to(lab, { autoAlpha: 1, color: onInk, duration: reduced ? 0 : 0.3, delay: 0.05 });
      } else if (kind === "ring") {
        gsap.to(el, { width: SIZE.ring, height: SIZE.ring, backgroundColor: withAlpha(ink, 0), borderColor: ink, borderWidth: 1.5, ...base });
        gsap.to(lab, { autoAlpha: 0, duration: 0.15 });
      } else {
        gsap.to(el, { width: SIZE.dot, height: SIZE.dot, backgroundColor: ink, borderColor: ink, borderWidth: 0, ...base });
        gsap.to(lab, { autoAlpha: 0, duration: 0.15 });
      }
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element;
      const c = t.closest<HTMLElement>("[data-cursor]");
      if (c) return set("disc", c.dataset.cursor!, t);
      if (t.closest("a, button, summary, [role='button']")) return set("ring", "", t);
      set("dot", "", t);
    };
    const leave = () => {
      shown = false;
      gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
      gsap.killTweensOf([el, lab]);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <span ref={label} className="cursor-label" />
    </div>
  );
}
