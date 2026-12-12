/**
 * Static preview build (scripts/build-demo.sh): the site exported as plain files, one .html per page, opened from any folder or
 * viewer, with no server. It is the same code; only these things differ:
 *   - links are plain relative <a href="about.html"> (no client router), see <AppLink>
 *   - image URLs have no leading slash, so they resolve from wherever the files are served
 *   - downloads (the PDF) are left out
 * The normal build (Vercel) is unaffected: DEMO is false there.
 */
export const DEMO = process.env.NEXT_PUBLIC_STATIC_DEMO === "1";

/** "/about" → "about.html", "/work/eluno" → "work-eluno.html", "/#work" → "index.html#work". Anything else is left alone. */
export function demoHref(href: string): string {
  if (!DEMO || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) return href;
  const [path, hash] = href.split("#");
  const clean = path.replace(/^\/+|\/+$/g, "");
  const file = clean === "" ? "index.html" : /\.[a-z0-9]+$/i.test(clean) ? clean : `${clean.replace(/\//g, "-")}.html`;
  return hash !== undefined ? `${file}#${hash}` : file;
}

/** A URL under /public, made relative in the preview. */
export const asset = (p: string) => (DEMO ? p.replace(/^\/+/, "") : p);
