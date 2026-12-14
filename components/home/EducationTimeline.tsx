import { Logo } from "@/components/Logo";
import { about } from "@/content/site";
import type { Logos } from "./ExperienceSlide";

/**
 * Education overlay (Round 5, replaces the four-card timeline): Mesa School of Business is the one big Warm White card with
 * its logo. Under it, in small text with small logos, the other schools: NMIMS, Christ and The Millennium School.
 * Nothing else, no years row, no decoration.
 */
export function EducationTimeline({ logos }: { logos: Logos }) {
  const [main, ...rest] = about.education.filter((e) => e.id === "mesa").concat(about.education.filter((e) => e.id !== "mesa"));
  return (
    <div className="edu">
      <article className="edu-main theme-cream" data-surface="light">
        <Logo src={logos[main.id] ?? null} name={main.school} size={72} />
        <h3 className="edu-name">{main.school}</h3>
        <p className="meta edu-dates">{[main.detail, main.dates].filter(Boolean).join(" · ")}</p>
      </article>
      <ul className="edu-small">
        {rest.map((s) => (
          <li key={s.id}>
            <Logo src={logos[s.id] ?? null} name={s.school} size={30} />
            <span>
              <b>{s.school}</b>
              <i>{[s.detail, s.dates].filter(Boolean).join(" · ")}</i>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
