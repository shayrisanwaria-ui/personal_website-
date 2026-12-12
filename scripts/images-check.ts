import fs from "node:fs";
import path from "node:path";
import { allSlots } from "../content/images";

const has = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));
const photo = allSlots.filter((s) => has(s.path));
const missing = allSlots.filter((s) => !has(s.path));
const line = (s: (typeof allSlots)[number]) => `  ${s.id.padEnd(34)} public${s.path.padEnd(48)} ${s.width}×${s.height}`;

console.log(`Image slots: ${photo.length} real files · ${missing.length} empty (of ${allSlots.length})\n`);
const need = (list: typeof allSlots, title: string) => list.length && console.log(`${title} (${list.length}):\n${list.map(line).join("\n")}\n`);
need(missing.filter((s) => s.required), "EMPTY, required (shows the flat placeholder)");
need(missing.filter((s) => !s.required), "Optional, empty");
