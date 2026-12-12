"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion, prefersReducedMotion } from "@/lib/store";

/** Slow marquee that speeds up a little with scroll velocity. (M13) */
export const MARQUEE = { base: 60, boost: 3, max: 260 }; // px/s, px/s per unit velocity, cap

export function Marquee({ text }: { text: string }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current!;
    if (prefersReducedMotion()) return;
    el.style.animation = "none"; // take over from the CSS fallback
    let x = 0;
    const tick = (_t: number, dt: number) => {
      const speed = MARQUEE.base + Math.min(Math.abs(motion.smooth) * MARQUEE.boost, MARQUEE.max);
      x -= (speed * dt) / 1000;
      const half = el.scrollWidth / 2;
      if (-x >= half) x += half;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      el.style.animation = "";
      el.style.transform = "";
    };
  }, []);

  const item = (
    <span className="display t-title whitespace-nowrap pr-[0.6em]" aria-hidden>
      {text}
    </span>
  );
  return (
    <div className="overflow-hidden" role="presentation">
      <p className="sr-only">{text}</p>
      <div ref={track} className="marquee-track" aria-hidden>
        {item}{item}{item}{item}
      </div>
    </div>
  );
}
