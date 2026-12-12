/**
 * Single source of truth for colour. (master-prompt §3)
 * - CSS: `cssVariables()` is injected into <style> in app/layout.tsx.
 * - JS/GLSL: import `palette` / `vec3()` / `glslConstants()` from here.
 * Edit a hex here and it changes everywhere.
 *
 * ROUND 2/4: the whole site uses ONE palette of exactly three colours, and nothing else: no tints, no opacity mixes, no greys.
 * Round 4 split: Bluebonnet about 60% of the area (the ground), Warm White about 30% (panels, cards, bands), Blaze about 10%.
 *
 *   Bluebonnet  #1400C3   the ground (about 60%)
 *   Warm White  #F8F2D8   text on blue, and cream panels / cards / bands with Bluebonnet text on them (about 30%)
 *   Blaze       #FF4E02   highlights: bio, labels, key results, hover / active states; only ever on Bluebonnet (about 10%)
 *
 * Contrast (checked by scripts/contrast-check.ts):
 *   Warm White on Bluebonnet 10.3:1 (any size)      Bluebonnet on Warm White 10.3:1 (any size)
 *   Blaze on Bluebonnet 3.5:1 = LARGE TEXT ONLY (24px, or 19px bold). Smaller text is Warm White.
 *   Blaze on Warm White and Warm White on Blaze are only 2.95:1: NEVER put one on the other (keep a Bluebonnet gap).
 *   "Muted" no longer exists as a tint: hierarchy comes from size and weight, never from a lighter colour.
 */

export const palette = {
  bluebonnet: "#1400C3",
  warmwhite: "#F8F2D8", // CSS: --warm-white
  blaze: "#FF4E02",
} as const;

export type ColorName = keyof typeof palette;

/** Round 4: no tints. "Muted" text and hairlines are the solid foreground colour (kept as numbers so the helpers below still work). */
export const MUTED = 1;
export const LINE = 1;

// retired (Round 2): the old palette. Kept here so nothing that still mentions a name breaks, but NO component, stylesheet
// or shader may use these. They are not emitted as CSS variables or GLSL constants. (scripts/contrast-check.ts fails the build if
// a retired hex turns up anywhere else in the code.)
export const retired = {
  raspberry: "#7F2B4F",
  atomizer: "#99D3E9",
  burnt: "#C76633",
  ketchup: "#9A382D",
  rooibos: "#A23C26",
  cordovan: "#702F3B",
  windsor: "#582B36",
  zinfandel: "#5C2935",
  sunburn: "#B37256",
  auburn: "#A15843",
  skylight: "#C8E0E0",
  bluetopaz: "#78BDD4",
  delphinium: "#6198AE",
  bluestone: "#577284",
  turbulence: "#4E545B",
  deepwell: "#2C2A33",
  doeskin: "#BDAB9B",
} as const;

export const hexToVec3 = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export const vec3 = (name: ColorName) => hexToVec3(palette[name]);

/** `rgb(r g b / a)` of a hex colour at opacity `a`. */
export const withAlpha = (hex: string, a: number) => {
  const [r, g, b] = hexToVec3(hex).map((v) => Math.round(v * 255));
  return `rgb(${r} ${g} ${b} / ${a})`;
};

/** The one live theme, for script consumers (cursor, header). CSS reads the same values from the variables below. */
export const theme = {
  bg: palette.bluebonnet,
  fg: palette.warmwhite,
  /** cursor, focus ring, text selection background */
  accent: palette.warmwhite,
  /** large text and hover / active states only */
  highlight: palette.blaze,
  muted: withAlpha(palette.warmwhite, MUTED),
  line: withAlpha(palette.warmwhite, LINE),
  ring: palette.warmwhite,
} as const;

/** `const vec3 BLUEBONNET = vec3(...);` lines, to prepend to any shader. */
export const glslConstants = () =>
  (Object.keys(palette) as ColorName[])
    .map((k) => {
      const [r, g, b] = vec3(k).map((v) => v.toFixed(4));
      return `const vec3 ${k.toUpperCase()} = vec3(${r}, ${g}, ${b});`;
    })
    .join("\n");

/** `:root{--bluebonnet:#1400C3;--warm-white:#F8F2D8;--blaze:#FF4E02;}` plus the one `.theme-site` class on <body>. */
export const cssVariables = () =>
  `:root{--bluebonnet:${palette.bluebonnet};--warm-white:${palette.warmwhite};--blaze:${palette.blaze};}` +
  `.theme-site{--bg:var(--bluebonnet);--fg:var(--warm-white);--accent:var(--warm-white);--highlight:var(--blaze);` +
  `--muted:var(--warm-white);--line:var(--warm-white);--ring:var(--warm-white);}` +
  // a Warm White panel (about 30% of the site): Bluebonnet ink, never Blaze on it
  `.theme-cream{--bg:var(--warm-white);--fg:var(--bluebonnet);--accent:var(--bluebonnet);--highlight:var(--bluebonnet);` +
  `--muted:var(--bluebonnet);--line:var(--bluebonnet);--ring:var(--bluebonnet);background:var(--warm-white);color:var(--bluebonnet);}`;

const lum = (hex: string) => {
  const [r, g, b] = hexToVec3(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
/** `fg` at opacity `a` laid over `bg`, as an opaque hex (to check the muted colour's real contrast). */
export const over = (fg: string, bg: string, a: number) => {
  const F = hexToVec3(fg), B = hexToVec3(bg);
  return "#" + F.map((v, i) => Math.round((v * a + B[i] * (1 - a)) * 255).toString(16).padStart(2, "0")).join("");
};
