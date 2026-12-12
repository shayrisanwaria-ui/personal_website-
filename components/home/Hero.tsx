import { Roll } from "@/components/Roll";
import { hero, home, nav, status } from "@/content/site";
import { HeroName } from "./HeroName";

/**
 * Slide 1 · the name (the first of the stacked sections: About slides up over it). Flat Bluebonnet, the name huge and edge to edge in Warm White (HeroName), the nav in Warm White,
 * "Bengaluru, India" in Blaze Orange (24px, the smallest orange may be), and the empty-until-sent greeting and 5–6 word bio.
 * It carries its own nav, so the fixed header stays hidden while this slide is on screen (data-hide-header).
 */
export function Hero() {
  return (
    <section className="slide hero" id="top" aria-label="Introduction" data-hide-header data-cover>
      <nav className="hero-nav meta" aria-label="Primary">
        <ul>
          {nav.map((n) => (
            <li key={n.label}>
              {"download" in n ? (
                <a href={n.href} download className="roll-host"><Roll>{`${n.label} ${n.suffix}`}</Roll></a>
              ) : (
                // plain same-page anchors: the smooth-scroll handler (lib/motion/lenis.ts) glides to the slide
                <a href={n.href.replace(/^\/(?=#)/, "")} className="roll-host"><Roll>{n.label}</Roll></a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <HeroName />
      {hero.heroGreeting ? <p className="hero-greeting">{hero.heroGreeting}</p> : null}
      {hero.heroBio ? <p className="hero-bio">{hero.heroBio}</p> : null}
      <a href="#about" className="cue"><i aria-hidden />{home.cue}</a>
      <p className="hero-l meta">
        <span className="dot" aria-hidden />
        {status.label}
      </p>
      <p className="hero-r">{hero.location}</p>
    </section>
  );
}
