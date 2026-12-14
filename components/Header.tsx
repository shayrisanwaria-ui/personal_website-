"use client";
import { AppLink as Link } from "@/components/AppLink";
import { useEffect, useRef, useState } from "react";
import { nav, site, status } from "@/content/site";
import { Clock } from "./Clock";
import { Mark } from "./Mark";
import { Roll } from "./Roll";

/**
 * Fixed header: a flat Bluebonnet bar, Warm White text. The hero (Slide 1) and the footer carry their own nav, so the header
 * stays hidden while one of them is under it (they are marked `data-hide-header`) and shows everywhere in between.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const y = el.getBoundingClientRect().height / 2;
      // the topmost thing under the header decides (a covered section, like the hero under About, must not hide it)
      const top = document.elementsFromPoint(window.innerWidth / 2, y).find((n) => n !== el && !el.contains(n));
      setHidden(!!(top as HTMLElement | undefined)?.closest?.("[data-hide-header]"));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    let n = 0;
    const t = window.setInterval(() => { update(); if (++n > 16) window.clearInterval(t); }, 250); // the hero is not laid out on the very first frames
    window.addEventListener("load", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("load", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      ref={ref}
      data-hidden={hidden}
      className="site-header fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 bg-[var(--bluebonnet)] px-[var(--pad)] text-[var(--warm-white)]"
      style={{ height: "var(--header-h)" }}
    >
      {/* no visible wordmark (Round 1); keyboard and screen-reader users still get a way home */}
      <Link href="/" className="sr-only" aria-label={`${site.name}, home`}>Home</Link>
      <nav aria-label="Primary" className="absolute left-1/2 -translate-x-1/2">
        <ul className="meta m-0 flex list-none gap-4 whitespace-nowrap p-0 md:gap-9">
          {nav.map((n) => (
            <li key={n.label}>
              {"download" in n ? (
                <a href={n.href} download data-magnetic className="roll-host">
                  <Roll>{`${n.label} ${n.suffix}`}</Roll>
                </a>
              ) : (
                <Link href={n.href} data-magnetic className="roll-host">
                  <Roll>{n.label}</Roll>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="meta ml-auto flex items-center gap-5">
        <span className="hidden items-center gap-5 lg:flex">
          <Clock />
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--blaze)]" />
            {status.label}
          </span>
        </span>
        <Mark />
      </div>
    </header>
  );
}
