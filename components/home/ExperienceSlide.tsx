"use client";
import { useCallback, useState } from "react";
import { Logo } from "@/components/Logo";
import { about, home, sections, site } from "@/content/site";
import { works } from "@/content/works";
import { DEMO } from "@/lib/demo";
import { EducationTimeline } from "./EducationTimeline";
import { Overlay } from "./Overlay";
import { SlideTitle } from "./SlideTitle";
import { WorkWall } from "./WorkWall";

export type DoorId = "work" | "education";
export type Logos = Record<string, string | null>;
type Open = { id: DoorId; origin: { x: number; y: number } } | null;

/**
 * Slide 3 · Experience (the last stacked section: a Warm White band that slides up over About): the title (EXPERIENCE, fitted to
 * the full width, Bluebonnet), two big Bluebonnet arched doors (Work, Education) that open the overlays, and the contact links
 * along the bottom. Round 4: the door's name and subline now sit inside the arch (Warm White and Blaze Orange on the blue), because
 * Blaze must never touch the Warm White band; the frame carries a Bluebonnet rim so the orange that shows when the door
 * swings open never reaches the cream.
 */
export function ExperienceSlide({ logos }: { logos: Logos }) {
  const [open, setOpen] = useState<Open>(null);
  const onOpen = useCallback((id: DoorId, origin: { x: number; y: number }) => {
    try { window.history.replaceState(window.history.state, "", `${location.pathname}${location.search}#experience`); } catch { /* sandboxed frame: ignore */ }
    setOpen({ id, origin });
  }, []);
  const click = (id: DoorId) => (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onOpen(id, e.detail === 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: e.clientX, y: e.clientY });
  };
  const school = about.education.filter((e) => e.id === "mesa" || e.id === "nmims");

  return (
    <section id="experience" className="slide experience theme-cream" data-surface="light" aria-labelledby="experience-title">
      <SlideTitle id="experience-title" text={sections.experience.title} fit />

      <div className="doors">
        {home.portals.map((p, i) => {
          const id = p.id as DoorId;
          return (
            <button
              key={id}
              type="button"
              className={`door door-${id}`}
              onClick={click(id)}
              data-cursor={p.cursor}
              data-reveal="fade"
              data-delay={0.1 + i * 0.14}
              aria-haspopup="dialog"
              aria-label={`${p.title}: ${p.sub}`}
            >
              <span className="door-frame">
                <span className="door-glow" aria-hidden />
                <span className="door-leaf">
                  <span className="door-logos" aria-hidden>
                    {(id === "work" ? works : school).map((w) => {
                      const key = "slug" in w ? w.slug : w.id;
                      const name = "slug" in w ? w.name : w.school;
                      return <Logo key={key} src={logos[key] ?? null} name={name} size={30} />;
                    })}
                  </span>
                  <span className="door-text">
                    <span className="door-label">{p.title}</span>
                    <span className="door-sub">{p.sub}</span>
                  </span>
                  <span className="door-knob" aria-hidden />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <nav className="room-links meta" aria-label="Contact" data-reveal="fade" data-delay="0.35">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={`mailto:${site.email}`}>Email</a>
        {!DEMO ? <a href={site.resume} download>Resume ↓</a> : null}
      </nav>

      {open ? (
        <Overlay title={open.id === "work" ? home.portals[0].title : home.portals[1].title} origin={open.origin} onClosed={() => setOpen(null)}>
          {open.id === "work" ? <WorkWall logos={logos} /> : <EducationTimeline logos={logos} />}
        </Overlay>
      ) : null}
    </section>
  );
}
