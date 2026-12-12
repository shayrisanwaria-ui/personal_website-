import { works } from "./works";

/**
 * Image manifest: slot id → path, alt, aspect, min size, focal point. (master-prompt §9)
 * Drop a file at the path and it replaces the placeholder. `npm run images:check` lists what's missing.
 */

export type ImageSlot = {
  id: string;
  path: string; // under /public
  alt: string;
  aspect: number; // width / height
  width: number; // minimum px
  height: number;
  focal: [number, number]; // 0–1, used for object-position
  required: boolean;
};

const slot = (
  id: string,
  path: string,
  alt: string,
  aspect: number,
  width: number,
  height: number,
  required = true,
): ImageSlot => ({ id, path, alt, aspect, width, height, focal: [0.5, 0.5], required });

/** One small square logo per workplace / project / school. A file at the path (png, svg, webp or jpg) replaces the monogram stand-in. */
export const LOGO_IDS = [
  ...works.map((w) => w.slug),
  "mesa",
  "nmims",
  "christ-university",
  "millennium-school",
] as const;
export const logoPath = (id: string) => `/images/logos/${id}`;

export const GALLERY_SLOTS = 2; // placeholders per case study; add more files + slots as needed

const slots: ImageSlot[] = [
  slot("about-portrait", "/images/about/portrait.jpg", "Portrait of Shayri Sanwaria", 4 / 5, 1600, 2000),
  ...works.flatMap((w) => [
    slot(`work-${w.slug}-cover`, `/images/work/${w.slug}/cover.jpg`, `${w.fullName}: cover image`, 4 / 5, 1200, 1500),
    slot(`work-${w.slug}-hero`, `/images/work/${w.slug}/hero.jpg`, `${w.fullName}: wide hero image`, 16 / 9, 2400, 1350, false),
    ...Array.from({ length: GALLERY_SLOTS }, (_, n) =>
      slot(
        `work-${w.slug}-gallery-${String(n + 1).padStart(2, "0")}`,
        `/images/work/${w.slug}/gallery-${String(n + 1).padStart(2, "0")}.jpg`,
        `${w.fullName}: gallery image ${n + 1}`,
        4 / 3,
        1600,
        1200,
        false,
      ),
    ),
  ]),
  ...LOGO_IDS.map((id) => slot(`logo-${id}`, `${logoPath(id)}.png`, `${id} logo`, 1, 512, 512, false)),
  slot("og", "/og.jpg", "Shayri Sanwaria: Sales, Operations & Go-to-Market", 1200 / 630, 1200, 630, false),
];

export const images = Object.fromEntries(slots.map((s) => [s.id, s])) as Record<string, ImageSlot>;
export const allSlots = slots;
export const getSlot = (id: string) => {
  const s = images[id];
  if (!s) throw new Error(`Unknown image slot: ${id}`);
  return s;
};

export const coverSlot = (slug: string) => `work-${slug}-cover`;
export const heroSlot = (slug: string) => `work-${slug}-hero`;
export const gallerySlots = (slug: string) =>
  Array.from({ length: GALLERY_SLOTS }, (_, n) => `work-${slug}-gallery-${String(n + 1).padStart(2, "0")}`);
