// Turns the Next static export (.next-demo) into a flat, path-agnostic folder (demo-out):
//   index.html, work-<slug>.html, nx/ (the Next assets), images/, and about.html (a redirect to index.html#about)
// Every URL is relative, so the folder works from any location (a file viewer, a sub-path, a CDN prefix).
import fs from "node:fs";
import path from "node:path";

const SRC = ".next-demo";
const DST = "demo-out";
const SEARCH =
  "An animated personal portfolio website. A giant condensed name headline fills the first screen, work rows reveal an image strip and bend their divider lines as you hover, each case study is one solid colour with poster-sized type, and pages change with a liquid curtain after a counting preloader. Also called a creative developer portfolio or resume site.";

fs.rmSync(DST, { recursive: true, force: true });
fs.mkdirSync(DST, { recursive: true });
// The artifact host reserves names that start with "_", so _next/ is published as nx/, and the unused "_*Manifest.js" files
// (pages-router leftovers, referenced by nothing in an app-router export) are dropped.
fs.cpSync(path.join(SRC, "_next"), path.join(DST, "nx"), { recursive: true });
const dropUnderscored = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) dropUnderscored(p);
    else if (e.name.startsWith("_")) fs.rmSync(p);
  }
};
dropUnderscored(path.join(DST, "nx"));
fs.cpSync(path.join(SRC, "images"), path.join(DST, "images"), { recursive: true });
if (fs.existsSync(path.join(SRC, "favicon.ico"))) fs.copyFileSync(path.join(SRC, "favicon.ico"), path.join(DST, "favicon.ico"));

// which pages to keep, and what each is called once flattened
const pages = [["index.html", "index.html"]];
for (const f of fs.readdirSync(path.join(SRC, "work"))) {
  if (f.endsWith(".html")) pages.push([`work/${f}`, `work-${f}`]);
}

const rel = (html) =>
  html
    // every /_next/ and /images/ URL (attributes, and the same strings inside the inline RSC payload) becomes relative
    .replace(/(["'(])\/_next\//g, "$1nx/")
    .replace(/(["'(])\/images\//g, "$1images/")
    .replace(/(["'(])\/favicon\.ico/g, "$1favicon.ico")
    // the turbopack runtime loads chunks from this base (default "/_next/"); it must be a prefix of the chunk strings in the payload, so it is the relative "nx/"
    .replace(/<head>/, `<head><script>window.TURBOPACK_CHUNK_BASE_PATH="nx/"</script>`)
    .replace(/(<title>[^<]*<\/title>)/, `$1<meta name="claude:search" content="${SEARCH}">`);

for (const [from, to] of pages) {
  const html = fs.readFileSync(path.join(SRC, from), "utf8");
  fs.writeFileSync(path.join(DST, to), rel(html));
}

// /about is gone (the About is Slide 2 on the home page); a static export cannot redirect, so write the redirect page by hand
fs.writeFileSync(
  path.join(DST, "about.html"),
  `<!doctype html><meta charset="utf-8"><title>About</title><meta http-equiv="refresh" content="0;url=index.html#about"><script>location.replace("index.html#about")</script><a href="index.html#about">About</a>`,
);

// quick report: anything still absolute?
let bad = 0;
for (const [, to] of pages) {
  const html = fs.readFileSync(path.join(DST, to), "utf8");
  const m = html.match(/(?:src|href)="\/[^"]*"/g);
  if (m) { bad += m.length; console.log(to, "still absolute:", [...new Set(m)].slice(0, 5)); }
}
const count = (d) => fs.readdirSync(d, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(d, e.name)) : 1), 0);
console.log(`${pages.length} pages, ${count(DST)} files, ${bad} absolute URLs left`);
