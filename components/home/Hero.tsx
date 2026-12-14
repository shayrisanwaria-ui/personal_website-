import { Roll } from "@/components/Roll";
import { hero, site } from "@/content/site";
import { HeroName } from "./HeroName";

/**
 * Slide 1 · the name (the first of the stacked sections: About slides up over it). Flat Bluebonnet, the name huge and edge to edge in Warm White (HeroName), the nav in Warm White,
 * one short line in Blaze Orange (24px or larger), "Bengaluru, India", and three links: Work, LinkedIn, Email (Round 5: simpler, no scroll cue, no status).
 * The line is the draft in content/site.ts `hero.line` until her own 5–6 word bio is sent.
 * It carries its own nav, so the fixed header stays hidden while this slide is on screen (data-hide-header).
 */
export function Hero() {
  return (
    <section className="slide hero" id="top" aria-label="Introduction" data-hide-header>
      <nav className="hero-nav meta" aria-label="Primary">
        <ul>
          <li><a href="#experience" className="roll-host"><Roll>Work</Roll></a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="roll-host"><Roll>LinkedIn</Roll></a></li>
          <li><a href={`mailto:${site.email}`} className="roll-host"><Roll>Email</Roll></a></li>
        </ul>
      </nav>
      <HeroName />
      {hero.heroGreeting ? <p className="hero-greeting">{hero.heroGreeting}</p> : null}
      <p className="hero-bio">{hero.heroBio || hero.line}</p>
      <p className="hero-r">{hero.location}</p>
    </section>
  );
}
