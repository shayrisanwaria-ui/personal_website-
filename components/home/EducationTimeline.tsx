import type { CSSProperties } from "react";
import { Logo } from "@/components/Logo";
import { about } from "@/content/site";
import type { Logos } from "./ExperienceSlide";

/**
 * Education overlay (Round 4, replaces the winding path that left most of the screen empty): one tall Warm White card per school,
 * oldest to newest, side by side along a timeline. Above each card its start year in big Blaze Orange, then a Blaze dot on a
 * Warm White line (the dot has a Bluebonnet rim, so orange never touches cream). On a phone the same thing runs top to bottom.
 * No dragging: four cards fit the screen. The line and cards draw in once, ~0.4s each, staggered (CSS, see home.css).
 */
export function EducationTimeline({ logos }: { logos: Logos }) {
  const stops = [...about.education].reverse(); // chronological
  return (
    <div className="edu">
      <ol className="edu-list">
        {stops.map((s, i) => (
          <li key={s.id} className="edu-item" style={{ "--i": i } as CSSProperties}>
            <span className="edu-year">{s.year}</span>
            <span className="edu-node" aria-hidden />
            <article className="edu-card theme-cream" data-surface="light">
              <Logo src={logos[s.id] ?? null} name={s.school} size={56} />
              <h3 className="edu-name">{s.school}</h3>
              {s.detail ? <p className="edu-detail">{s.detail}</p> : null}
              {s.dates ? <p className="meta edu-dates">{s.dates}</p> : null}
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
