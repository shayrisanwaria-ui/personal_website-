"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { PlaneItem } from "./registry";
import { imageFrag, imageVert } from "./shaders";
import { palette } from "@/content/theme";
import { motion } from "@/lib/store";

/** M3 settings. Edit here. */
export const IMAGE_FX = {
  curlPx: 70, // curl amplitude at full scroll speed
  velocityRef: 45, // px/frame of Lenis velocity that counts as "full speed"
  maxCA: 0.012, // max UV offset of the RGB split
  zoomFrom: 1.15, // soft parallax scale 1.15 → 1
  mobileStrength: 0.5, // distortion strength on touch devices
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Flat placeholder (Round 4): solid Warm White, the slot label in Bluebonnet. No tints. */
function placeholderTexture(item: PlaneItem) {
  const w = 512;
  const el = item.el.getBoundingClientRect();
  const h = Math.round(w * (el.height / Math.max(el.width, 1)) || w * 1.25);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = palette.warmwhite;
  g.fillRect(0, 0, w, h);
  g.fillStyle = palette.bluebonnet;
  g.font = "700 15px system-ui, sans-serif";
  g.fillText(item.label.toUpperCase(), 14, h - 16);
  const t = new THREE.CanvasTexture(c);
  return t;
}

export function ImagePlane({ item, geometry }: { item: PlaneItem; geometry: THREE.PlaneGeometry }) {
  const mesh = useRef<THREE.Mesh>(null);
  const gl = useThree((s) => s.gl);
  const st = useRef({ requested: false, ready: false, tex: null as THREE.Texture | null, iw: 1, ih: 1 });
  const coarse = useMemo(() => window.matchMedia("(pointer: coarse)").matches, []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: imageVert,
        fragmentShader: imageFrag,
        toneMapped: false,
        uniforms: {
          uMap: { value: null },
          uCover: { value: new THREE.Vector2(1, 1) },
          uFocal: { value: new THREE.Vector2(item.focal[0], 1 - item.focal[1]) },
          uZoom: { value: 1 },
          uVel: { value: 0 },
          uCA: { value: 0 },
          uCurl: { value: IMAGE_FX.curlPx },
        },
      }),
    [item],
  );

  useEffect(() => {
    const s = st.current;
    return () => {
      material.dispose();
      s.tex?.dispose();
      delete item.el.dataset.gl;
    };
  }, [material, item]);

  useFrame(() => {
    const m = mesh.current;
    const s = st.current;
    if (!m) return;
    const el = item.el;
    if (!el.isConnected) {
      m.visible = false;
      return;
    }
    const r = el.getBoundingClientRect();
    const H = window.innerHeight;

    // load lazily, once the element is within a couple of screens
    if (!s.requested && r.width > 0 && r.bottom > -H * 1.5 && r.top < H * 2.5) {
      s.requested = true;
      const done = (t: THREE.Texture, w: number, h: number) => {
        t.colorSpace = THREE.NoColorSpace;
        t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
        s.tex = t;
        s.iw = w;
        s.ih = h;
        material.uniforms.uMap.value = t;
        s.ready = true;
        el.dataset.gl = "on";
      };
      if (item.src) {
        new THREE.TextureLoader().load(
          item.src,
          (t) => done(t, t.image.width, t.image.height),
          undefined,
          () => {
            const t = placeholderTexture(item);
            done(t, t.image.width, t.image.height);
          },
        );
      } else {
        const t = placeholderTexture(item);
        done(t, t.image.width, t.image.height);
      }
    }

    const visible = s.ready && r.width > 0 && r.bottom > -150 && r.top < H + 150;
    m.visible = visible;
    if (!visible) return;

    m.position.set(r.left + r.width / 2, H - (r.top + r.height / 2), 0);
    m.scale.set(r.width, r.height, 1);

    // object-fit: cover
    const pa = r.width / r.height;
    const ia = s.iw / s.ih;
    material.uniforms.uCover.value.set(ia > pa ? pa / ia : 1, ia > pa ? 1 : ia / pa);

    const strength = motion.reduced ? 0 : coarse ? IMAGE_FX.mobileStrength : 1;
    const v = clamp(motion.smooth / IMAGE_FX.velocityRef, -1, 1) * strength;
    material.uniforms.uVel.value = v;
    material.uniforms.uCA.value = Math.abs(v) * IMAGE_FX.maxCA;

    // soft parallax: 1.15 → 1 as the plane travels from entering to viewport centre
    const c = r.top + r.height / 2;
    const p = clamp((H + r.height / 2 - c) / (H / 2 + r.height / 2), 0, 1);
    material.uniforms.uZoom.value = motion.reduced ? 1 : IMAGE_FX.zoomFrom - (IMAGE_FX.zoomFrom - 1) * smooth(p);
  });

  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} visible={false} />;
}
