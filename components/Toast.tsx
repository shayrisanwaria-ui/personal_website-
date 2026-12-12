"use client";
import { useEffect, useState } from "react";

/** M10 · Toast. Fire with `toast("Email copied")` from anywhere. */
export const toast = (message: string) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));

export function Toast() {
  const [msg, setMsg] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setOpen(true);
      clearTimeout(id);
      id = setTimeout(() => setOpen(false), 2400);
    };
    window.addEventListener("toast", on);
    return () => {
      window.removeEventListener("toast", on);
      clearTimeout(id);
    };
  }, []);
  return (
    <div className="toast" data-open={open} role="status" aria-live="polite">
      <span className="meta font-bold">SHAYRI</span>
      <span>{msg}</span>
    </div>
  );
}
