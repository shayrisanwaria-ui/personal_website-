"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { initGlobal, initPage } from "@/lib/motion";
import { hold } from "@/lib/hold";

/** Mounts the motion layer. Renders nothing. (§7 M2, M7, M9, M10) */
export function Motion() {
  const pathname = usePathname();
  const g = useRef<ReturnType<typeof initGlobal> | null>(null);

  useEffect(() => {
    g.current = initGlobal();
    return () => {
      g.current?.destroy();
      g.current = null;
    };
  }, []);

  useEffect(() => {
    let stop = () => {};
    let cancelled = false;
    // split text only once fonts are in, so line breaks are measured correctly
    document.fonts.ready.then(() => hold.wait()).then(() => {
      if (cancelled) return;
      stop = initPage();
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, [pathname]);

  return null;
}
