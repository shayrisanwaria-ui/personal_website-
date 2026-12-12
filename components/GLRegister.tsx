"use client";
import { useEffect, useRef } from "react";
import { registerPlane, type PlaneItem } from "@/gl/registry";

type Props = Pick<PlaneItem, "id" | "kind" | "src" | "label" | "focal">;

/**
 * Drop inside a wrapper element: registers that wrapper with the WebGL stage as a DOM-synced plane.
 * Renders a hidden marker only. If WebGL is off, nothing else happens and the DOM image stays visible. (§5)
 */
export function GLRegister({ id, kind, src, label, focal }: Props) {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = marker.current?.parentElement;
    if (!el) return;
    return registerPlane({ id, kind, el, src, label, focal: [focal[0], focal[1]] });
  }, [id, kind, src, label, focal]);
  return <span ref={marker} hidden />;
}
