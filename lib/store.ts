/**
 * Global motion store. Plain mutable object (read every frame by shaders / marquee; no React renders).
 * `smooth` is the eased scroll velocity in px per frame, signed. (M2)
 */
export const motion = {
  velocity: 0,
  smooth: 0,
  reduced: false,
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
