"use client";
import { useState } from "react";
import { contact, site } from "@/content/site";
import { Roll } from "./Roll";
import { toast } from "./Toast";

export function CopyEmail() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setDone(true);
      toast("Email copied");
      setTimeout(() => setDone(false), 2200);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      data-cursor="Copy"
      data-magnetic
      className="meta roll-host rounded-full border-2 border-current px-4 py-2 transition-[background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[var(--fg)] hover:text-[var(--bg)] active:scale-[0.97]"
    >
      <Roll>{done ? contact.copied : contact.copy}</Roll>
    </button>
  );
}
