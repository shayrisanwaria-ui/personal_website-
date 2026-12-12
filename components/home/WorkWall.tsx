"use client";
import { useEffect, useMemo, useRef } from "react";
import { AppLink as Link } from "@/components/AppLink";
import { Logo } from "@/components/Logo";
import { about, home } from "@/content/site";
import { byGroup } from "@/content/works";
import { createPan } from "@/lib/motion/pan";
import { prefersReducedMotion } from "@/lib/store";
import type { Logos } from "./ExperienceSlide";

/**
 * Work overlay: a curved wall of tiles you drag or scroll along. Four lanes (Round 4):
 *   internships & roles  ·  projects  ·  skills  ·  languages
 * Each work tile rests as a Warm White card (name, dates, role, logo); hover / focus turns it Bluebonnet and shows the headline
 * result (Blaze Orange) and a link to the case study. Skills and languages are plain pills with no group labels.
 * Positions are absolute; every frame each tile is bent onto a cylinder (translate + rotateY) from its distance to the centre.
 *
 * Fit rules (the Round 3 screenshot showed circles and chips spilling out of their boxes):
 *   - work tiles never get narrower than what is inside them (the date pill + the logo circle), whatever the screen size;
 *   - pills are as wide as their own text: they are measured from the DOM once the font is in, never guessed from a character count.
 */
type Kind = "label" | "work" | "chip";
type Spec = { key: string; kind: Kind; w: number; h: number; x: number; y: number };

export function WorkWall({ logos }: { logos: Logos }) {
  const ref = useRef<HTMLDivElement>(null);
  const exp = useMemo(() => byGroup("experience"), []);
  const prj = useMemo(() => byGroup("projects"), []);
  const skills = useMemo(() => about.skills.flatMap((g) => g.items), []);
  const langs = useMemo(() => about.languages.map((l) => `${l.name} · ${l.level}`), []);

  useEffect(() => {
    const root = ref.current!;
    const host = root.closest<HTMLElement>(".ov")!;
    const pan = createPan(host, { reduced: prefersReducedMotion() });
    const els = new Map<string, HTMLElement>();
    root.querySelectorAll<HTMLElement>("[data-tile]").forEach((el) => els.set(el.dataset.tile!, el));

    let W = 0, H = 0, dead = false;
    let cxs: { el: HTMLElement; cx: number }[] = [];

    const layout = () => {
      if (dead) return;
      W = host.clientWidth;
      H = host.clientHeight;
      const narrow = W < 640;
      // u scales the lane heights so four lanes fit the screen height; tile CONTENT is never scaled
      const u = Math.min(1.1, Math.max(0.62, (H - 150) / 750));
      const g = 22 * u;
      const WT = Math.max(300, 330 * u);
      const HT = Math.max(228, 250 * u);
      const WL = narrow ? 150 : Math.max(230, 250 * u); // the label column keeps its width so "INTERNSHIPS" fits at 19px bold
      const CH = Math.max(42, 54 * u); // pill height
      const CG = 12 * u; // gap between pill rows
      const margin = narrow ? 22 : Math.max(64, W * 0.1);

      const specs: Spec[] = [];
      const put = (s: Spec) => specs.push(s);
      const total = HT * 2 + CH * 3 + CG + g * 3;
      const top = Math.max(narrow ? 64 : 84, (H - total) / 2 + 20);
      const y1 = top, y2 = y1 + HT + g, y3 = y2 + HT + g, y4 = y3 + CH * 2 + CG + g;

      // lanes 1 and 2: work tiles
      let end = 0;
      [[exp, "l-exp", y1], [prj, "l-prj", y2]].forEach(([list, key, y]) => {
        let x = margin;
        put({ key: key as string, kind: "label", w: WL, h: HT, x, y: y as number }); x += WL + g;
        (list as typeof exp).forEach((w) => { put({ key: w.slug, kind: "work", w: WT, h: HT, x, y: y as number }); x += WT + g; });
        end = Math.max(end, x);
      });

      // lanes 3 and 4: pills, as wide as their text (measured), skills into the shorter of two rows
      const pill = (key: string) => els.get(key)?.offsetWidth ?? 120;
      const x0 = margin + WL + g;
      const rows = [x0, x0];
      put({ key: "l-skl", kind: "label", w: WL, h: CH * 2 + CG, x: margin, y: y3 });
      skills.forEach((_, i) => {
        const key = `s-${i}`, w = pill(key), r = rows[0] <= rows[1] ? 0 : 1;
        put({ key, kind: "chip", w, h: CH, x: rows[r], y: y3 + r * (CH + CG) });
        rows[r] += w + g * 0.55;
      });
      let xl = x0;
      put({ key: "l-lng", kind: "label", w: WL, h: CH, x: margin, y: y4 });
      langs.forEach((_, i) => {
        const key = `g-${i}`, w = pill(key);
        put({ key, kind: "chip", w, h: CH, x: xl, y: y4 });
        xl += w + g * 0.55;
      });
      end = Math.max(end, ...rows, xl);

      cxs = [];
      specs.forEach((s) => {
        const el = els.get(s.key);
        if (!el) return;
        if (s.kind !== "chip") el.style.width = `${s.w}px`;
        el.style.height = `${s.h}px`;
        el.style.left = `${s.x}px`;
        el.style.top = `${s.y}px`;
        cxs.push({ el, cx: s.x + s.w / 2 });
      });
      pan.max = Math.max(0, end - W + margin);
      apply(pan.x);
    };

    const apply = (x: number) => {
      const R = W * 1.05;
      for (const { el, cx } of cxs) {
        const dx = cx - x - W / 2;
        const th = Math.max(-1.15, Math.min(1.15, dx / R));
        const tx = R * Math.sin(th) - dx - x;
        const z = R * (1 - Math.cos(th)) * 0.55;
        el.style.transform = `translate3d(${tx}px,0,${z}px) rotateY(${-th}rad)`;
      }
      root.style.setProperty("--prog", String(pan.max ? x / pan.max : 0));
    };

    pan.onFrame((x) => apply(x));
    layout();
    document.fonts.ready.then(layout).catch(() => {});
    window.addEventListener("resize", layout);
    const onFocus = (e: FocusEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tile]");
      const hit = cxs.find((c) => c.el === el);
      if (hit) pan.to(hit.cx - W / 2);
    };
    root.addEventListener("focusin", onFocus);
    return () => {
      dead = true;
      window.removeEventListener("resize", layout);
      root.removeEventListener("focusin", onFocus);
      pan.destroy();
    };
  }, [exp, prj, skills, langs]);

  const lane = home.overlay.lanes;
  return (
    <div ref={ref} className="wall" data-cursor="Drag">
      <div className="wall-stage">
        <div className="tile tile-label" data-tile="l-exp"><p className="tile-label-t">{lane.experience}</p></div>
        {exp.map((w) => <WorkTile key={w.slug} w={w} logo={logos[w.slug] ?? null} />)}

        <div className="tile tile-label" data-tile="l-prj"><p className="tile-label-t">{lane.projects}</p></div>
        {prj.map((w) => <WorkTile key={w.slug} w={w} logo={logos[w.slug] ?? null} />)}

        <div className="tile tile-label" data-tile="l-skl"><p className="tile-label-t">{lane.skills}</p></div>
        {skills.map((t, i) => <div key={t} className="tile tile-chip" data-tile={`s-${i}`}>{t}</div>)}

        <div className="tile tile-label" data-tile="l-lng"><p className="tile-label-t">{lane.languages}</p></div>
        {langs.map((t, i) => <div key={t} className="tile tile-chip" data-tile={`g-${i}`}>{t}</div>)}
      </div>
      <div className="ov-foot" data-ov-in><span className="meta">{home.overlay.hintDrag}</span><span className="ov-bar" aria-hidden><i /></span></div>
    </div>
  );
}

function WorkTile({ w, logo }: { w: ReturnType<typeof byGroup>[number]; logo: string | null }) {
  return (
    <Link
      href={`/work/${w.slug}`}
      className="tile tile-work"
      data-tile={w.slug}
      data-transition-label={w.name}
      data-cursor={home.overlay.view}
    >
      <span className="tile-in">
        <span className="tile-top">
          <span className="chipdate">{w.dates}</span>
          <Logo src={logo} name={w.name} size={44} />
        </span>
        <span className="tile-name">{w.name}</span>
        <span className="tile-role">{w.role}{w.sector ? ` · ${w.sector}` : ""}</span>
        <span className="tile-more">
          <span className="tile-metric">{w.metric}</span>
          <span className="tile-view">{home.overlay.view} →</span>
        </span>
      </span>
    </Link>
  );
}
