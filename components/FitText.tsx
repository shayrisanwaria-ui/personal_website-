"use client";
import { useEffect, useRef } from "react";

/**
 * A poster-style title: the font size is chosen so the longest word spans the container, but never exceeds
 * `maxVw` of the viewport width or `maxVh` of its height, so short names don't swallow the screen.
 * Words wrap naturally. Measured with canvas text metrics from the loaded font. Until JS runs, `.fit-title` CSS sizes apply.
 */
export function FitText({ text, maxVw = 30, maxVh = 38, className = "", reveal = "chars" }: {
  text: string; maxVw?: number; maxVh?: number; className?: string; reveal?: "chars" | "lines";
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = ref.current;
    const box = h?.parentElement;
    if (!h || !box) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const fit = () => {
      raf = 0;
      ctx.font = `100px ${getComputedStyle(h).fontFamily}`;
      const longest = Math.max(...text.toUpperCase().split(/\s+/).map((w) => ctx.measureText(w).width));
      const avail = box.clientWidth;
      if (!longest || !avail) return;
      const px = Math.min((avail / longest) * 100 * 0.997, (innerWidth * maxVw) / 100, (innerHeight * maxVh) / 100);
      h.style.fontSize = `${px.toFixed(2)}px`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(fit); };
    fit();
    document.fonts.ready.then(fit);
    const ro = new ResizeObserver(queue);
    ro.observe(box);
    window.addEventListener("resize", queue);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", queue);
      if (raf) cancelAnimationFrame(raf);
      h.style.fontSize = "";
    };
  }, [text, maxVw, maxVh]);

  return (
    <h1 ref={ref} className={`display fit-title ${className}`} data-reveal={reveal} data-wght>
      {text}
    </h1>
  );
}
