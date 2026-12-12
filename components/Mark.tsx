"use client";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { motion } from "@/lib/store";

/** A ring that turns slowly and speeds up with scroll. Decorative; stands in for the reference's loader ring. */
export function Mark({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || motion.reduced) return;
    let a = 0;
    const tick = () => {
      a += 0.7 + Math.min(14, Math.abs(motion.smooth) * 0.35);
      el.style.transform = `rotate(${a}deg)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 40 40" className={`mark-ring ${className}`} aria-hidden>
      <circle cx="20" cy="20" r="15" />
    </svg>
  );
}
