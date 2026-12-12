import { AppLink as Link } from "@/components/AppLink";
import { contact, nav, site, SHOW_PHONE } from "@/content/site";
import { Roll } from "./Roll";
import { Clock } from "./Clock";
import { CopyEmail } from "./CopyEmail";
import { Marker } from "./Marker";
import { Marquee } from "./Marquee";

/** Contact + footer, on every page. (§6) */
export function Footer() {
  return (
    <footer id="contact" data-hide-header className="section" style={{ paddingTop: "clamp(3rem, 7vw, 6rem)", paddingBottom: "1.5rem" }}>
      <h2 className="display t-name" style={{ fontSize: "clamp(5rem, 24vw, 30rem)", lineHeight: 0.84 }} data-reveal="chars">
        {contact.heading}
      </h2>
      {contact.headingIsDraft ? <p className="m-0 mt-3"><Marker kind="EDIT">footer line</Marker></p> : null}

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-10">
        <a
          href={`mailto:${site.email}`}
          className="display u hl break-words [overflow-wrap:anywhere]"
          style={{ fontSize: "clamp(1.4rem, 6.2vw, 9.5rem)" }}
          data-cursor="Mail"
          data-magnetic
          data-wght
        >
          {site.email}
        </a>
        <CopyEmail />
      </div>

      <ul className="meta m-0 mt-6 flex list-none flex-wrap gap-x-8 gap-y-3 p-0 md:mt-8">
        <li>
          <a className="u" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </li>
        {SHOW_PHONE ? (
          <li>
            <a className="u" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </li>
        ) : null}
      </ul>

      {/* Round 4: the marquee runs on a full-width Warm White band, Bluebonnet letters */}
      <div className="theme-cream -mx-[var(--pad)] mt-10 py-3 md:mt-14 md:py-4" data-surface="light">
        <Marquee text={contact.marquee} />
      </div>

      <div className="hero-bar rule mt-8 pt-5">
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 md:flex-col md:gap-y-0">
          {nav.filter((n) => n.label !== "Contact").map((n) => (
            <li key={n.label}>
              {"download" in n ? (
                <a href={n.href} download className="bar-link roll-host" data-magnetic><Roll>{`${n.label} ${n.suffix}`}</Roll></a>
              ) : (
                <Link href={n.href} className="bar-link roll-host" data-magnetic><Roll>{n.label}</Roll></Link>
              )}
            </li>
          ))}
        </ul>
        <p className="meta m-0 md:text-center">© {site.year} {site.name}</p>
        <p className="meta col-r m-0"><Clock prefix="Bengaluru · IST" /></p>
      </div>
    </footer>
  );
}
