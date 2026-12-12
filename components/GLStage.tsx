"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Stage = dynamic(() => import("@/gl/Stage"), { ssr: false });

const webglOk = () => {
  try {
    const c = document.createElement("canvas");
    const g = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!g) return false;
    g.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
};

/** Lazy-mounts the WebGL stage after first paint. No WebGL / context lost → renders nothing and the DOM fallback stays. */
export function GLStage() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!webglOk()) return;
    // after first paint, and when the main thread is idle
    const start = () => setOn(true);
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200))),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  return on ? <Stage onFail={() => setOn(false)} /> : null;
}
