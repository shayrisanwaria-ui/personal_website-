"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hold } from "@/lib/hold";
import { TITLE } from "@/lib/name";
import { prefersReducedMotion } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

/**
 * A slide title (About, Experience) set like the hero name: the same face, bold, capitals, tight tracking, Warm White (Round 2, G3).
 *
 * - `fit`: the word is sized from the width so its ink runs edge to edge on one line (EXPERIENCE), with the same small margin as
 *   the name. It is measured from the real glyphs, and re-measured on resize and once the font has loaded. Without `fit` the size
 *   comes from CSS (a class on the title).
 * - Entrance: the same reveal as the name's, once, when the title scrolls into view: each letter rises from behind a mask while
 *   a vertical stretch relaxes (yPercent 100 → 0, scaleY 1.6 → 1, stagger 0.04, ~1.2s, expo.out). No cursor warp.
 * - Reduced motion, or no JS: the plain title, no animation.
 * - The heading's text is the real title (aria-label); the per-letter spans are decoration.
 */
export function SlideTitle({
  text,
  id,
  fit = false,
  className = "",
}: {
  text: string;
  id?: string;
  fit?: boolean;
  className?: string;
}) {
  const h = useRef<HTMLHeadingElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const word = text.toUpperCase();

  useEffect(() => {
    const head = h.current!;
    const ln = line.current!;
    const letters = [...ln.querySelectorAll<HTMLElement>(".st-l")];
    const reduced = prefersReducedMotion();
    let dead = false;

    // ---- fit: measure the real glyphs at 100px, then scale so the INK (not the advance box) spans the width ----
    // The box carries side bearings (E has more on the left than on the right) and a trailing negative tracking, so the ink
    // is measured from the first and last glyph and the word is nudged to sit centred on its ink.
    let ctx2d: CanvasRenderingContext2D | null = null;
    const bearings = () => {
      ctx2d ??= document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(letters[0]);
      if (!ctx2d) return { lb: 0, rb: 0 };
      ctx2d.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
      const f = ctx2d.measureText(word[0]);
      const l = ctx2d.measureText(word[word.length - 1]);
      return { lb: -f.actualBoundingBoxLeft, rb: l.width - l.actualBoundingBoxRight };
    };
    const doFit = () => {
      if (!fit || dead) return;
      const avail = head.clientWidth * (1 - 2 * TITLE.margin);
      if (!avail) return;
      head.style.setProperty("--st-fs", "100px");
      const tr = TITLE.tracking * 100; // the last letter's tracking (negative) is not ink
      const box = ln.getBoundingClientRect().width;
      const { lb, rb } = bearings();
      const ink = box - tr - lb - rb;
      if (ink > 0) {
        head.style.setProperty("--st-fs", `${((avail / ink) * 100).toFixed(3)}px`);
        head.style.setProperty("--st-dx-em", ((tr + rb - lb) / 2 / 100).toFixed(4));
      }
    };
    doFit();
    const ro = new ResizeObserver(doFit);
    ro.observe(head);
    document.fonts.ready.then(doFit).catch(() => {});
    const onFonts = () => doFit();
    document.fonts.addEventListener?.("loadingdone", onFonts);

    // ---- entrance ----
    let st: ScrollTrigger | null = null;
    if (reduced) {
      head.setAttribute("data-rv", "");
    } else {
      gsap.set(letters, { yPercent: 115, scaleY: 1.6, transformOrigin: "50% 100%" });
      head.setAttribute("data-rv", ""); // armed: the CSS failsafe stands down
      st = ScrollTrigger.create({
        trigger: head,
        start: "top 88%",
        once: true,
        onEnter: () => {
          hold.wait().then(() => {
            if (dead) return;
            gsap.to(letters, { yPercent: 0, scaleY: 1, duration: 1.2, ease: "expo.out", stagger: 0.04 });
          });
        },
      });
    }

    return () => {
      dead = true;
      ro.disconnect();
      document.fonts.removeEventListener?.("loadingdone", onFonts);
      st?.kill();
      gsap.killTweensOf(letters);
      gsap.set(letters, { clearProps: "all" });
    };
  }, [fit, word]);

  const em = TITLE.em[word] ?? word.length * 0.66;
  const dx = TITLE.dx[word] ?? 0;
  return (
    <h2
      ref={h}
      id={id}
      aria-label={text}
      className={`slide-title ${fit ? "slide-title-fit" : ""} ${className}`}
      style={{ "--st-em": em, "--st-dx-em": dx } as React.CSSProperties}
    >
      <span ref={line} className="st-line" aria-hidden>
        {[...word].map((c, i) => (
          <span key={i} className="st-l">{c}</span>
        ))}
      </span>
    </h2>
  );
}
