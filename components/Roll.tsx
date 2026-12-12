import type { CSSProperties } from "react";

/**
 * M10 · letter roll-over. Each letter slides up and its twin rolls in from below, staggered.
 * Triggered by hovering/focusing the nearest <a> or <button> (see .roll in globals.css).
 */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" aria-label={children}>
      <span aria-hidden>
        {[...children].map((c, i) => (
          <span key={i} className="roll-l" data-c={c === " " ? " " : c} style={{ "--i": i } as CSSProperties}>
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
    </span>
  );
}
