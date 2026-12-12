import { glslConstants } from "@/content/theme";

/** Hand-written GLSL. Palette constants (BLUEBONNET, WARMWHITE, BLAZE) come from content/theme.ts. */
const PALETTE = glslConstants();

// ───────────────────────── image planes: scroll curl + chromatic aberration tinted Blaze Orange (M3) ─────────────────────────
export const imageVert = /* glsl */ `
  uniform float uVel;      // smoothed scroll velocity, -1..1
  uniform float uCurl;     // curl amplitude in px at |uVel| = 1
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    // gentle curl along Y: the middle of the plane lifts toward/away from the camera with scroll speed
    p.z += sin(uv.y * 3.14159265) * uVel * uCurl;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const imageFrag = /* glsl */ `
  precision highp float;
  ${PALETTE}
  uniform sampler2D uMap;
  uniform vec2  uCover;    // object-fit: cover scale
  uniform vec2  uFocal;
  uniform float uZoom;     // 1.15 → 1 parallax
  uniform float uVel;
  uniform float uCA;       // UV offset, max ~0.012
  varying vec2 vUv;

  void main() {
    vec2 uv = (vUv - 0.5) * uCover / uZoom + 0.5 + (uFocal - 0.5) * (1.0 - uCover / uZoom);
    uv.y += uVel * 0.02 * (vUv.y - 0.5);                      // slight stretch with speed
    vec2 off = vec2(uCA * 0.35, uCA);                          // fringes mostly along the scroll axis
    vec4 base = texture2D(uMap, uv);
    float r = texture2D(uMap, uv + off).r;
    float b = texture2D(uMap, uv - off).b;
    vec3 col = vec3(r, base.g, b);
    // tint the fringes Blaze Orange
    float dr = r - base.r;
    float db = b - base.b;
    col += BLAZE * (max(-dr, 0.0) + max(-db, 0.0)) * 5.0
         + BLAZE * abs(dr + db) * 2.5;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;
