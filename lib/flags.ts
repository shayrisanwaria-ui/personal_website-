/**
 * Tiny per-tab flags ("preloader already shown", "arriving through the curtain"). sessionStorage, with window.name as a
 * fallback for frames that block storage. The same logic is inlined in app/layout.tsx's head script, which has to run before paint.
 */
export function getFlag(k: string): boolean {
  try {
    return sessionStorage.getItem(k) !== null;
  } catch {
    return window.name.includes(`[${k}]`);
  }
}
export function setFlag(k: string) {
  try {
    sessionStorage.setItem(k, "1");
  } catch {
    if (!window.name.includes(`[${k}]`)) window.name += `[${k}]`;
  }
}
export function clearFlag(k: string) {
  try {
    sessionStorage.removeItem(k);
  } catch {
    window.name = window.name.replace(`[${k}]`, "");
  }
}
