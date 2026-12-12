/**
 * The hero name: font and fit settings, all in one place.
 *
 * FONT: Satoshi Bold (app/fonts/Satoshi-Bold.woff2, loaded in lib/fonts.ts as `--font-text`).
 * The brief asks for Rainer (a compressed display sans). That file was not available, so Shayri chose to use Satoshi
 * for now. TO SWAP TO RAINER: add the file under app/fonts/, export a `localFont` from lib/fonts.ts with
 * `variable: "--font-name"`, put that class on <html> in app/layout.tsx, then set `family` below. Nothing else changes:
 * the fit, the WebGL warp and the fallbacks all measure whatever font this resolves to.
 */
export const NAME = {
  /** CSS font-family of the name (a CSS variable set by next/font) */
  family: "var(--font-text)",
  weight: 700,
  /** letter-spacing in em: tight, the letters almost touch */
  tracking: -0.04,
  /** each side, as a share of the width: "only a small margin either side" */
  margin: 0.025,
  /** under this width the name breaks onto two lines, each fitted to the width */
  phoneMax: 639,
  /** phone gap between the two lines, as a share of the cap height */
  lineGap: 0.09,
  /**
   * Width of each line at font-size 1em (tracking included), measured from the font file.
   * Only the no-JS / no-WebGL first paint uses these; the script re-measures and fits exactly.
   */
  em: { full: 8.559, first: 3.34, last: 5.029 },
} as const;

/**
 * Slide titles (About, Experience): the same face, weight, caps and tracking as the name (Round 2, G3).
 * `fit` titles (EXPERIENCE) are sized from the width so the word's ink runs edge to edge on one line. `em` is the ink width at
 * 1em (tracking included, side bearings excluded) and `dx` the sideways nudge, in em, that centres the ink on the page; both were
 * measured from the Satoshi Bold file in a browser and are used only for the no-JS first paint (the script measures the real thing).
 */
export const TITLE = {
  tracking: NAME.tracking,
  margin: NAME.margin,
  em: { EXPERIENCE: 5.677, ABOUT: 3.259 } as Record<string, number>,
  dx: { EXPERIENCE: -0.0335, ABOUT: 0 } as Record<string, number>,
} as const;
