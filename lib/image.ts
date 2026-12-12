import fs from "node:fs";
import path from "node:path";
import { getSlot } from "@/content/images";
import { asset } from "@/lib/demo";

export type ResolvedImage =
  | { kind: "photo"; src: string }
  | { kind: "none"; src: null };

const has = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));

/**
 * Build-time lookup for a slot:
 *  1. the real file at the slot's path ("photo")
 *  2. nothing → the flat placeholder (Warm White at 10% on blue, with the slot label)
 * (The generated stand-in art in the old palette was retired in Round 2.)
 */
export function resolveImage(id: string): ResolvedImage {
  const s = getSlot(id);
  if (has(s.path)) return { kind: "photo", src: asset(s.path) };
  return { kind: "none", src: null };
}

export const imageExists = (id: string) => resolveImage(id).kind === "photo";
export const hasImage = imageExists;

/** Build-time lookup for a logo: the first of /images/logos/<id>.{svg,png,webp,jpg} that exists, else null (a monogram is drawn instead). */
export function resolveLogo(id: string): string | null {
  for (const ext of ["svg", "png", "webp", "jpg"]) {
    const p = `/images/logos/${id}.${ext}`;
    if (has(p)) return asset(p);
  }
  return null;
}

/** id → logo URL (or null) for every place that can carry one. Call from a server component and pass down. */
export function logoMap(ids: readonly string[]): Record<string, string | null> {
  return Object.fromEntries(ids.map((id) => [id, resolveLogo(id)]));
}
