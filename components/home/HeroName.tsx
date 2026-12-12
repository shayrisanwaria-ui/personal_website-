"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { hexToVec3, palette } from "@/content/theme";
import { site } from "@/content/site";
import { hold } from "@/lib/hold";
import { NAME } from "@/lib/name";
import { prefersReducedMotion } from "@/lib/store";

/**
 * Slide 1 · the name. One idea: SHAYRI SANWARIA, huge, edge to edge, in Warm White on flat Bluebonnet.
 *
 * - A real <h1> always exists (search engines, screen readers, no-JS, reduced motion, no-WebGL).
 * - With WebGL, the fitted name is drawn to a 2D canvas at device pixel ratio and shown as a texture on a full-width plane
 *   (its own small WebGL canvas, so it works before and independently of the page's shared image stage). A shader bends the letters
 *   around the cursor (more the faster it moves) and with scroll speed, with a thin Blaze Orange fringe on warped edges;
 *   it settles back to crisp in about 0.6 s. The entrance (once, after the preloader): each letter rises from behind a
 *   mask while a vertical stretch relaxes, staggered.
 * - The font size is computed from the width so the line always fits, and recomputed on resize and when the font loads.
 *   Phones (< 640px): two lines, SHAYRI / SANWARIA, each fitted to the width.
 */

const MAX = 16;
const VERT = `attribute vec2 a; varying vec2 vUv; void main(){ vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }`;
const vec = (hex: string) => hexToVec3(hex).map((v) => v.toFixed(4)).join(", ");
const FRAG = `precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uAsp, uAmp, uScroll, uTime;
uniform vec2 uMouse, uVel;
uniform float uProg[${MAX}];
uniform vec4 uBox[${MAX}];
const vec3 WARM = vec3(${vec(palette.warmwhite)});
const vec3 BLAZE = vec3(${vec(palette.blaze)});

vec2 warp(vec2 uv){
  vec2 a = (uv - uMouse) * vec2(uAsp, 1.0);
  float f = exp(-dot(a, a) / 0.55);
  vec2 d = vec2(0.0);
  d.x -= uVel.x * f * 0.30 / uAsp;
  d.y -= uVel.y * f * 0.26;
  d.x += (uv.y - 0.5) * f * uVel.x * 0.55 / uAsp;
  d.y += f * uAmp * 0.07 * sin(a.x * 4.2 - uTime * 5.0);
  d.y += uScroll * 0.12 * sin(uv.x * uAsp * 1.15 + 0.6);
  d.x += (uv.y - 0.5) * uScroll * 0.45 / uAsp;
  d.x = clamp(d.x, -0.42 / uAsp, 0.42 / uAsp);
  d.y = clamp(d.y, -0.3, 0.3);
  return uv + d;
}

float maskAt(vec2 uv){
  float e = 1.0;
  vec4 b = vec4(0.0, 1.0, 0.0, 1.0);
  for (int i = 0; i < ${MAX}; i++){
    vec4 r = uBox[i];
    if (uv.x >= r.x && uv.x < r.y && uv.y >= r.z && uv.y < r.w){ e = uProg[i]; b = r; }
  }
  if (e < 1.0){
    float ly = (uv.y - b.z) / (b.w - b.z);
    float s = mix(1.0, 1.6, 1.0 - e);
    float cy = (ly + (1.0 - e)) / s;
    if (cy < 0.0 || cy > 1.0) return 0.0;
    uv.y = b.z + cy * (b.w - b.z);
  }
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
  return texture2D(uTex, uv).a;
}

void main(){
  vec2 w = warp(vUv);
  vec2 off = (w - vUv) * 0.12;
  float m = maskAt(w);
  float fr = clamp(max(maskAt(w + off), maskAt(w - off)) - m, 0.0, 1.0) * (1.0 - m);
  gl_FragColor = vec4(WARM * m + BLAZE * fr, m + fr);
}`;

type Line = { text: string; fs: number; xs: number[]; adv: number[]; base: number; cap: number };
type Layout = { W: number; H: number; lines: Line[]; split: number; pad: number };

/** Fit the name to `W` css px. Measures with the real font, so call it only once the font is loaded. */
function layoutName(ctx: CanvasRenderingContext2D, family: string, W: number): Layout {
  const phone = W <= NAME.phoneMax;
  const [first, ...rest] = site.name.toUpperCase().split(" ");
  const texts = phone ? [first, rest.join(" ")] : [site.name.toUpperCase()];
  const avail = W * (1 - 2 * NAME.margin);
  const font = (px: number) => `${NAME.weight} ${px}px ${family}`;
  const widthAt = (t: string, px: number) => {
    ctx.font = font(px);
    return ctx.measureText(t).width + NAME.tracking * px * (t.length - 1);
  };
  const lines = texts.map((text): Line => {
    const fs = (avail / widthAt(text, 200)) * 200;
    ctx.font = font(fs);
    const cap = ctx.measureText("H").actualBoundingBoxAscent;
    const xs: number[] = [];
    const adv: number[] = [];
    [...text].forEach((ch, i) => {
      const a = ctx.measureText(ch).width;
      // x of this letter = width of the text up to and including it, minus its own width (keeps kerning)
      xs.push(ctx.measureText(text.slice(0, i + 1)).width - a + NAME.tracking * fs * i);
      adv.push(a);
    });
    return { text, fs, xs, adv, base: 0, cap };
  });
  const pad = Math.max(...lines.map((l) => l.cap)) * 0.16;
  let y = pad;
  lines.forEach((l, i) => {
    y += l.cap;
    l.base = y;
    if (i < lines.length - 1) y += NAME.lineGap * l.cap * 1.0 + 0; // gap before the next line
  });
  const H = y + pad;
  const split = lines.length > 1 ? lines[0].base + (lines[1].base - lines[1].cap - lines[0].base) / 2 : 0;
  return { W, H, lines, split, pad };
}

export function HeroName() {
  const wrap = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const head = h1.current!;
    const canvas = cv.current!;
    const reduced = prefersReducedMotion();
    let dead = false;

    const gl = reduced
      ? null
      : ((canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }) ||
          canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null);

    const scratch = document.createElement("canvas").getContext("2d")!;
    const family = () => getComputedStyle(head).fontFamily;

    // ---- WebGL plumbing (only if available) ----
    let prog: WebGLProgram | null = null;
    let tex: WebGLTexture | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const prog16 = new Float32Array(MAX);
    const box16 = new Float32Array(MAX * 4);
    let glOk = false;
    if (gl) {
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
        console.warn("[HeroName] shader did not compile, using the plain name:", gl.getShaderInfoLog(s));
        return null;
      };
      const vs = sh(gl.VERTEX_SHADER, VERT);
      const fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        prog = gl.createProgram()!;
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, "a");
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          ["uTex", "uAsp", "uAmp", "uScroll", "uTime", "uMouse", "uVel", "uProg[0]", "uBox[0]"].forEach((n) => (U[n] = gl.getUniformLocation(prog!, n)));
          tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.uniform1i(U.uTex, 0);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
          glOk = true;
        }
      }
    }

    // ---- state ----
    let onScreen = true; // the hero is (partly) in view; nothing is drawn while it is scrolled out of sight
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);
    const P: { v: number }[] = []; // per-letter entrance progress
    let entered = false;
    let layout: Layout | null = null;
    let dirty = true;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const vel = { x: 0, y: 0, amp: 0 };
    let scrollV = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let moveDx = 0, moveDy = 0;
    let anyMove = false;

    const fit = () => {
      const W = el.parentElement!.clientWidth;
      if (!W) return;
      const fam = family();
      const lay = layoutName(scratch, fam, W);
      layout = lay;
      // fit the DOM fallback to the same sizes, and give the wrapper its height
      el.style.setProperty("--h", `${lay.H}px`);
      head.style.setProperty("--nfs-h", `${lay.lines[0].fs}px`);
      head.querySelectorAll<HTMLElement>(".nl").forEach((n, i) => {
        const ln = lay.lines[Math.min(i, lay.lines.length - 1)];
        n.style.setProperty("--nfs", `${ln.fs}px`);
      });
      el.dataset.fit = "1";
      if (!glOk || !gl || !tex) return;
      // texture: the name in white on transparent, at device pixel ratio
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const tw = Math.min(Math.round(W * dpr), 4096);
      const k = tw / W;
      const c2 = document.createElement("canvas");
      c2.width = tw;
      c2.height = Math.max(2, Math.round(lay.H * k));
      const g = c2.getContext("2d")!;
      g.fillStyle = "#fff";
      g.textBaseline = "alphabetic";
      const x0 = lay.W * NAME.margin;
      lay.lines.forEach((ln) => {
        g.font = `${NAME.weight} ${ln.fs * k}px ${fam}`;
        [...ln.text].forEach((ch, i) => g.fillText(ch, (x0 + ln.xs[i]) * k, ln.base * k));
      });
      canvas.width = c2.width;
      canvas.height = c2.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c2);
      gl.uniform1f(U.uAsp, lay.W / lay.H);
      // letter boxes: gapless x bands (midway between neighbours), one y band per line
      box16.fill(0);
      let n = 0;
      lay.lines.forEach((ln, li) => {
        const centers = ln.xs.map((x, i) => x0 + x + ln.adv[i] / 2);
        const yTop = li === 0 ? 1 : 1 - lay.split / lay.H;
        const yBot = lay.lines.length === 1 || li === 1 ? 0 : 1 - lay.split / lay.H;
        centers.forEach((c, i) => {
          if (n >= MAX) return;
          const xa = i === 0 ? 0 : (centers[i - 1] + c) / 2;
          const xb = i === centers.length - 1 ? lay.W : (c + centers[i + 1]) / 2;
          box16.set([xa / lay.W, xb / lay.W, yBot, yTop], n * 4);
          n++;
        });
      });
      while (P.length < n) P.push({ v: entered ? 1 : 0 });
      gl.uniform4fv(U["uBox[0]"], box16);
      dirty = true;
    };

    const draw = () => {
      if (!glOk || !gl || !layout) return;
      for (let i = 0; i < MAX; i++) prog16[i] = P[i] ? P[i].v : 1;
      gl.uniform1fv(U["uProg[0]"], prog16);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.uniform2f(U.uVel, vel.x, vel.y);
      gl.uniform1f(U.uAmp, vel.amp);
      gl.uniform1f(U.uScroll, scrollV);
      gl.uniform1f(U.uTime, performance.now() / 1000);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // ---- input → warp ----
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      moveDx += e.movementX || 0;
      moveDy += e.movementY || 0;
      anyMove = true;
    };

    const tick = () => {
      if (dead || !glOk) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      // pointer speed → velocity (px per frame, normalised), then decay with a ~0.17 s time constant: settled by ~0.6 s
      const tx = anyMove ? Math.max(-1, Math.min(1, moveDx / 34)) : 0;
      const ty = anyMove ? Math.max(-1, Math.min(1, -moveDy / 34)) : 0;
      moveDx = moveDy = 0;
      anyMove = false;
      const decay = Math.exp(-dt / 0.17);
      vel.x = Math.abs(tx) > Math.abs(vel.x) ? vel.x + (tx - vel.x) * 0.5 : vel.x * decay;
      vel.y = Math.abs(ty) > Math.abs(vel.y) ? vel.y + (ty - vel.y) * 0.5 : vel.y * decay;
      vel.amp = Math.min(1, Math.hypot(vel.x, vel.y));
      mouse.x += (mouse.tx - mouse.x) * 0.25;
      mouse.y += (mouse.ty - mouse.y) * 0.25;
      // scroll speed
      const y = window.scrollY;
      const sv = dt > 0 ? (y - lastY) / dt / 2600 : 0;
      lastY = y;
      scrollV = Math.abs(sv) > Math.abs(scrollV) ? scrollV + (Math.max(-1, Math.min(1, sv)) - scrollV) * 0.4 : scrollV * decay;
      const moving = vel.amp > 0.004 || Math.abs(scrollV) > 0.004;
      if (!moving) { vel.x = vel.y = vel.amp = 0; if (Math.abs(scrollV) < 0.004) scrollV = 0; }
      if (document.hidden || !onScreen) return;
      if (moving || dirty || !entered || P.some((p) => p.v < 1)) {
        draw();
        dirty = moving; // one more frame after the last movement to land on a crisp frame
      }
    };

    // ---- start: wait for the font, fit, then play the entrance once the preloader has lifted ----
    const start = async () => {
      // load the face by its first family name (the fallback entries after it can fail to load on their own)
      await document.fonts.load(`${NAME.weight} 100px ${family().split(",")[0].trim()}`).catch(() => {});
      await document.fonts.ready.catch(() => {});
      if (dead) return;
      fit();
      if (!glOk) {
        el.dataset.mode = "dom";
        return;
      }
      el.dataset.mode = "gl";
      window.addEventListener("pointermove", onMove, { passive: true });
      gsap.ticker.add(tick);
      await hold.wait();
      if (dead) return;
      gsap.to(P, {
        v: 1,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.04,
        onComplete: () => { entered = true; dirty = true; },
      });
    };
    start();

    const ro = new ResizeObserver(() => { if (layout) fit(); });
    ro.observe(el.parentElement!);
    const onFonts = () => { if (layout) fit(); };
    document.fonts.addEventListener?.("loadingdone", onFonts);

    const lost = (e: Event) => { e.preventDefault(); glOk = false; el.dataset.mode = "dom"; };
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      dead = true;
      io.disconnect();
      ro.disconnect();
      document.fonts.removeEventListener?.("loadingdone", onFonts);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", lost);
      gsap.ticker.remove(tick);
      gsap.killTweensOf(P);
      // free the GPU context only when the canvas really left the page (React dev re-runs effects on the same canvas)
      setTimeout(() => { if (!canvas.isConnected) gl?.getExtension("WEBGL_lose_context")?.loseContext(); }, 50);
    };
  }, []);

  const [first, ...rest] = site.name.toUpperCase().split(" ");
  return (
    <div ref={wrap} className="hero-name">
      <h1 ref={h1} className="name-h1" aria-label={site.name} style={{ "--emf": NAME.em.full } as React.CSSProperties}>
        <span className="nl nl-a" style={{ "--em": NAME.em.first } as React.CSSProperties} aria-hidden>{first}</span>{" "}
        <span className="nl nl-b" style={{ "--em": NAME.em.last } as React.CSSProperties} aria-hidden>{rest.join(" ")}</span>
      </h1>
      <canvas ref={cv} className="name-gl" aria-hidden />
    </div>
  );
}
