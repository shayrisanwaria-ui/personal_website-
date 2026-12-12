"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Stacked sections (Round 4, replaces the tunnel). Each home section except the last is "covered": it sticks to the top of
 * the screen while the next one slides up over it, like cards laid on a table. No scale, no dimming, no extra colours:
 * the next section is simply opaque and moves faster than the one it covers.
 *
 * A covered section sticks where its bottom edge meets the bottom of the screen (or at 0 if it is shorter than the screen),
 * so a tall section is still read to its end before it is covered. `--stick` is that offset, kept up to date as the section
 * or the window changes size. Without JS, or with reduced motion, the sections are an ordinary page (see home.css).
 * Anchors (#about, #experience) use lib/motion/lenis.ts `scrollTarget`, which knows about the stack.
 */
export function Stack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const covers = [...root.querySelectorAll<HTMLElement>("[data-cover]")];
    const set = () => covers.forEach((el) => el.style.setProperty("--stick", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`));
    set();
    const ro = new ResizeObserver(set);
    covers.forEach((el) => ro.observe(el));
    window.addEventListener("resize", set);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", set);
    };
  }, []);

  return <div ref={ref} className="stack" data-stack>{children}</div>;
}
