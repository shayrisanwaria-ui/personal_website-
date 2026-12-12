/**
 * Round 2/4 palette check (Round 4: exactly three colours, no tints). Run: npx tsx scripts/contrast-check.ts
 *  - prints the contrast of every pairing the site uses and fails if one is under its rule
 *  - fails if a retired hex (the old palette) shows up anywhere in the code outside content/theme.ts and reference/
 */
import fs from "node:fs";
import path from "node:path";
import { contrast, palette, retired } from "../content/theme";

const { bluebonnet: BB, warmwhite: WW, blaze: BZ } = palette;
const rows: [string, number, number][] = [
  ["Warm White on Bluebonnet (text, any size)", contrast(WW, BB), 4.5],
  ["Bluebonnet on Warm White (button / tag / cursor label)", contrast(BB, WW), 4.5],
  ["Blaze on Bluebonnet (LARGE text only: 24px, or 19px bold)", contrast(BZ, BB), 3],
  ["Blaze on Bluebonnet (graphics: underline, border, dot)", contrast(BZ, BB), 3],
];
let bad = 0;
for (const [name, c, min] of rows) {
  const ok = c >= min;
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${c.toFixed(2)}:1 (min ${min})  ${name}`);
}
console.log(`info ${contrast(BZ, WW).toFixed(2)}:1  Blaze on Warm White / Warm White on Blaze: forbidden (both under 3:1)`);

// ---- retired hexes must not be used anywhere else
const hexes = Object.values(retired).map((h) => h.toLowerCase());
const skip = new Set(["node_modules", ".next", ".next-demo", "demo-out", "reference", ".git"]);
const left: string[] = [];
const walk = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx|css|mjs|js|json|py|sh|html)$/.test(e.name) && !p.endsWith(path.join("content", "theme.ts")) && !p.endsWith("package-lock.json")) {
      const t = fs.readFileSync(p, "utf8").toLowerCase();
      hexes.forEach((h) => { if (t.includes(h)) left.push(`${p}: ${h}`); });
    }
  }
};
walk(process.cwd());
console.log(left.length ? `FAIL retired hex values still in the code:\n  ${left.join("\n  ")}` : "ok   no retired hex values outside content/theme.ts");
bad += left.length;
// ---- Round 4: exactly three colours. No colour mixes or alpha colours in the styles and components.
const tints: string[] = [];
const scan = (dir: string) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scan(p);
    else if (/\.(tsx|css)$/.test(e.name)) {
      const t = fs.readFileSync(p, "utf8");
      t.split("\n").forEach((line, i) => {
        if (/color-mix\(|rgba\(|rgb\([^)]*\/|hsla\(/.test(line) && !/transparent\)?\s*[;,}]/.test(line.replace(/color-mix\([^)]*\)/g, ""))) tints.push(`${p}:${i + 1}`);
        else if (/color-mix\(|rgba\(|hsla\(/.test(line)) tints.push(`${p}:${i + 1}`);
      });
    }
  }
};
["app", "components", "gl"].forEach((d) => fs.existsSync(d) && scan(d));
console.log(tints.length ? `FAIL tints / alpha colours (only Bluebonnet, Warm White and Blaze are allowed):\n  ${tints.join("\n  ")}` : "ok   no colour mixes or alpha colours in app/, components/, gl/");
bad += tints.length;
console.log(bad ? `${bad} problem(s)` : "all pairings pass");
process.exit(bad ? 1 : 0);
