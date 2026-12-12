"use client";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { home } from "@/content/site";
import { prefersReducedMotion } from "@/lib/store";
import { getLenis } from "@/lib/motion/lenis";

/**
 * Full-screen dialog opened from a door. It grows out of the click point (circular clip), traps focus, closes on Esc / X,
 * freezes page scroll and makes the page behind it inert. Children attach their own pan engine to the `.ov` element.
 */
export function Overlay({
  title,
  origin,
  onClosed,
  children,
}: {
  title: string;
  origin: { x: number; y: number };
  onClosed: () => void;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const opener = useRef<Element | null>(null);

  const reach = () => Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y)) + 40;

  const close = useCallback(() => {
    const el = root.current;
    if (!el || closing.current) return;
    closing.current = true;
    const done = () => onClosed();
    if (prefersReducedMotion()) return done();
    gsap.to(el, { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`, duration: 0.7, ease: "expo.inOut", onComplete: done });
    gsap.to(el.querySelectorAll("[data-ov-in]"), { autoAlpha: 0, duration: 0.25, overwrite: true });
  }, [onClosed, origin.x, origin.y]);

  useEffect(() => {
    const el = root.current!;
    opener.current = document.activeElement;
    const lenis = getLenis();
    lenis?.stop();
    const inert = ["main", "header", "footer"].map((s) => document.querySelector<HTMLElement>(s)).filter(Boolean) as HTMLElement[];
    inert.forEach((n) => n.setAttribute("inert", ""));
    document.documentElement.classList.add("ov-open");

    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(el, { clipPath: "none" });
    } else {
      gsap.fromTo(el, { clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }, { clipPath: `circle(${reach()}px at ${origin.x}px ${origin.y}px)`, duration: 1, ease: "expo.inOut", onComplete: () => { gsap.set(el, { clipPath: "none" }); } });
      gsap.fromTo(el.querySelectorAll("[data-ov-in]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, delay: 0.45 });
    }
    el.querySelector<HTMLElement>("[data-ov-close]")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (e.key !== "Tab") return;
      const f = [...el.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])")].filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      inert.forEach((n) => n.removeAttribute("inert"));
      document.documentElement.classList.remove("ov-open");
      lenis?.start();
      gsap.killTweensOf(el);
      (opener.current as HTMLElement | null)?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <div ref={root} className="ov" role="dialog" aria-modal="true" aria-label={title} style={{ clipPath: "circle(0px at 50% 50%)" }}>
      <button type="button" className="ov-close" data-ov-close data-ov-in onClick={close} aria-label={home.overlay.close}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span>{home.overlay.close}</span>
      </button>
      <h2 className="ov-title" data-ov-in>{title}</h2>
      {children}
    </div>,
    document.body,
  );
}
