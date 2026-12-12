"use client";
import { gsap } from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { hold } from "@/lib/hold";
import { getLenis } from "@/lib/motion/lenis";
import { prefersReducedMotion } from "@/lib/store";
import { site } from "@/content/site";
import { DEMO } from "@/lib/demo";
import { setFlag } from "@/lib/flags";

/**
 * M1 preloader + M6 liquid page transitions, one overlay.
 * Three stacked cards rise over the page with a curved leading edge, in this order: Warm White, Blaze Orange, then
 * Bluebonnet LAST, so the curtain lands on the blue page. They hold while the route changes underneath, then leave upward
 * (Bluebonnet first) with the middle lagging. The preloader is the same overlay, covered from the start, with a thin
 * progress line and a counter tied to fonts + page load.
 * Round 4: the Round 3 scroll/page "tunnel" is gone (Shayri: "I hate the tunnel"); page changes use this curtain again.
 * Reduced motion: no preloader, and links navigate normally.
 */
export const CURTAIN = { preMin: 1.5, preMax: 2.6, cover: 0.95, reveal: 1.05, stagger: 0.13, ease: "expo.inOut", maxWait: 3.5 };

const FULL = "M0 0H100V101H0Z";
const NONE = "M0 101H100V101Z";
const cover = (c: number) => {
  const y = 101 - 121 * c;
  const b = 16 * Math.sin(Math.PI * c);
  return `M0 101V${y.toFixed(2)}Q50 ${(y - 2 * b).toFixed(2)} 100 ${y.toFixed(2)}V101Z`;
};
const reveal = (r: number) => {
  const y = 101 - 121 * r;
  const b = 16 * Math.sin(Math.PI * r);
  return `M0 0H100V${y.toFixed(2)}Q50 ${(y + 2 * b).toFixed(2)} 0 ${y.toFixed(2)}Z`;
};

const slab = (el: SVGPathElement, shape: (t: number) => string, dur: number, delay = 0) => {
  const o = { t: 0 };
  return gsap.to(o, { t: 1, duration: dur, delay, ease: CURTAIN.ease, onUpdate: () => el.setAttribute("d", shape(o.t)) });
};

export function Curtain() {
  const pathname = usePathname();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const pa = useRef<SVGPathElement>(null);
  const pb = useRef<SVGPathElement>(null);
  const pc = useRef<SVGPathElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const waiting = useRef<{ from: string; hash: string; release: () => void } | null>(null);
  const busy = useRef(false);

  const lift = useCallback(() => {
    const r = root.current!;
    getLenis()?.start();
    const tl = gsap.timeline({
      onComplete: () => {
        r.removeAttribute("data-on");
        document.documentElement.classList.remove("pre", "inc");
        busy.current = false;
      },
    });
    tl.add(slab(pc.current!, reveal, CURTAIN.reveal), 0)
      .add(slab(pb.current!, reveal, CURTAIN.reveal, CURTAIN.stagger), 0)
      .add(slab(pa.current!, reveal, CURTAIN.reveal, CURTAIN.stagger * 2), 0);
    tl.to(label.current, { opacity: 0, duration: 0.3 }, 0);
    return tl;
  }, []);

  // ---- preloader
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("pre")) return;
    const release = hold.start(8000);
    setFlag("ss-pre");
    getLenis()?.stop();
    const t0 = performance.now();
    const real = { fonts: 0, load: 0 };
    document.fonts.ready.then(() => (real.fonts = 1));
    if (document.readyState === "complete") real.load = 1;
    else window.addEventListener("load", () => (real.load = 1), { once: true });

    const o = { v: 0 };
    let finished = false;
    const tick = () => {
      const el = (performance.now() - t0) / 1000;
      const target = Math.min(1, (real.fonts * 0.5 + real.load * 0.5) * Math.min(1, el / CURTAIN.preMin));
      o.v += (target - o.v) * 0.12;
      if (target >= 1 && o.v > 0.995) o.v = 1;
      if (count.current) count.current.textContent = String(Math.round(o.v * 100)).padStart(3, "0");
      if (line.current) line.current.style.transform = `scaleX(${o.v})`;
      if ((o.v >= 1 || el > CURTAIN.preMax) && !finished) {
        finished = true;
        gsap.ticker.remove(tick);
        if (count.current) count.current.textContent = "100";
        if (line.current) line.current.style.transform = "scaleX(1)";
        gsap.delayedCall(0.25, () => {
          const ui = root.current!.querySelector(".curtain-ui");
          gsap.to(ui, { opacity: 0, duration: 0.35 });
          lift();
          gsap.delayedCall(CURTAIN.reveal * 0.35, release); // headings start rising as the slabs clear the top of the page
        });
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      release();
    };
  }, [lift]);

  // ---- arriving through the curtain (static preview: every page is its own document, so the curtain is carried across)
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("inc")) return;
    const release = hold.start(6000);
    getLenis()?.stop();
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      requestAnimationFrame(() => {
        lift();
        gsap.delayedCall(CURTAIN.reveal * 0.3, release);
        // a link like index.html#work: glide to the anchor once the page has armed its reveals
        if (location.hash) setTimeout(() => getLenis()?.scrollTo(location.hash, { immediate: true }), CURTAIN.reveal * 0.3 * 1000 + 250);
      });
    });
    return () => {
      cancelled = true;
      release();
    };
  }, [lift]);

  // ---- page transitions: intercept internal link clicks
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page / hash links: native smooth scroll
      if (busy.current) { e.preventDefault(); return; }
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;
      const r = root.current!;
      r.setAttribute("data-on", "true");
      pa.current!.setAttribute("d", NONE);
      pb.current!.setAttribute("d", NONE);
      pc.current!.setAttribute("d", NONE);
      getLenis()?.stop();
      const text = a.getAttribute("data-transition-label") ?? "";
      if (label.current) label.current.textContent = text;
      const release = hold.start(CURTAIN.maxWait * 1000 + 2000);
      const from = location.pathname;
      gsap
        .timeline({
          onComplete: () => {
            if (DEMO) {
              setFlag("ss-in"); // the next document starts behind the curtain and lifts it
              window.location.href = a.href;
              return;
            }
            waiting.current = { from, hash: url.hash, release };
            router.push(url.pathname + url.search + url.hash);
            // failsafe: if the route never changes, lift anyway
            gsap.delayedCall(CURTAIN.maxWait, () => {
              if (waiting.current) { waiting.current = null; release(); lift(); }
            });
          },
        })
        .add(slab(pa.current!, cover, CURTAIN.cover), 0)
        .add(slab(pb.current!, cover, CURTAIN.cover, CURTAIN.stagger), 0)
        .add(slab(pc.current!, cover, CURTAIN.cover, CURTAIN.stagger * 2), 0)
        .to(label.current, { opacity: 1, duration: 0.45, ease: "power2.out" }, CURTAIN.cover * 0.55);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, lift]);

  // ---- route committed: lift the curtain
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const w = waiting.current;
    if (w) {
      waiting.current = null;
      getLenis()?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      // give the new page one frame to mount, then lift; the reveals wait on the hold
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          lift();
          gsap.delayedCall(CURTAIN.reveal * 0.3, w.release);
          // a link like /#work: once the new page has armed its reveals, glide to the anchor
          if (w.hash) setTimeout(() => getLenis()?.scrollTo(w.hash, { immediate: true }), CURTAIN.reveal * 0.3 * 1000 + 250);
        }),
      );
      return;
    }
    // browser back / forward: the route changed without a click, so run the same lift over the new page
    if (!busy.current && !prefersReducedMotion()) {
      busy.current = true;
      const release = hold.start(4000);
      root.current!.setAttribute("data-on", "true");
      pa.current!.setAttribute("d", FULL);
      pb.current!.setAttribute("d", FULL);
      pc.current!.setAttribute("d", FULL);
      if (label.current) label.current.textContent = "";
      requestAnimationFrame(() => {
        lift();
        gsap.delayedCall(CURTAIN.reveal * 0.3, release);
      });
    }
  }, [pathname, lift]);

  return (
    <div ref={root} className="curtain" aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={pa} className="pa" d={FULL} />
        <path ref={pb} className="pb" d={FULL} />
        <path ref={pc} className="pc" d={FULL} />
      </svg>
      <div ref={label} className="curtain-label display" />
      <div className="curtain-ui">
        <div ref={line} className="curtain-line" />
        <p className="meta m-0">{site.name}</p>
        <span ref={count} className="curtain-count display">000</span>
      </div>
    </div>
  );
}
