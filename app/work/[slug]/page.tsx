import type { Metadata } from "next";
import { AppLink as Link } from "@/components/AppLink";
import { notFound } from "next/navigation";
import { getWork, works } from "@/content/works";
import { gallerySlots } from "@/content/images";
import { sections, site } from "@/content/site";
import { GLImage } from "@/components/GLImage";
import { Marker } from "@/components/Marker";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = getWork((await params).slug);
  if (!w) return {};
  const title = `${w.fullName}: ${w.role} — ${site.name}`;
  return { title, description: w.summary, openGraph: { title, description: w.summary }, twitter: { title, description: w.summary } };
}

/**
 * Round 5: one short page per role or project, no poster title. A small header (name, role, dates, site), then Context,
 * What I did and one Highlight line in small type, then the other roles/projects as plain rows just below.
 */
export default async function WorkPage({ params }: Props) {
  const w = getWork((await params).slug);
  if (!w) notFound();
  const others = works.filter((x) => x.slug !== w.slug);
  const group = (g: "experience" | "projects") => others.filter((x) => x.group === g);

  return (
    <>
      <article className="section case" style={{ paddingBlock: "calc(var(--header-h) + 2.5rem) clamp(2rem, 4vw, 3rem)" }}>
        <p className="meta m-0" data-reveal="fade">
          {w.group === "experience" ? sections.experience.title : sections.projects.title} · {w.year}
        </p>
        <h1 className="case-title" data-reveal="fade">{w.fullName}</h1>
        <p className="case-sub">
          {w.role} · {w.dates}
          {w.sector ? <> · {w.sector}</> : null}
          {" · "}
          {w.website ? (
            <a href={w.website} target="_blank" rel="noopener noreferrer" className="u" data-cursor="Visit" style={{ backgroundSize: "100% 2px", backgroundPosition: "0 100%" }}>
              {w.websiteLabel ?? "Visit site ↗"}
            </a>
          ) : (
            <Marker>website URL</Marker>
          )}
        </p>

        <div className="case-grid">
          <section aria-labelledby="ctx">
            <h2 id="ctx" className="meta m-0">{sections.context}</h2>
            <p className="case-text">{w.context ?? <Marker>{w.contextTodo}</Marker>}</p>
          </section>

          <section aria-labelledby="did" className="case-did theme-cream" data-surface="light">
            <h2 id="did" className="meta m-0">{sections.did}</h2>
            <ul className="case-list">
              {w.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="hl">
            <h2 id="hl" className="meta m-0">Highlight</h2>
            <p className="case-text case-hl">{w.metric}</p>
          </section>
        </div>

        {w.gallery && (
          <section aria-labelledby="gal" className="case-gal">
            <h2 id="gal" className="meta m-0 mb-4">{sections.gallery}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {gallerySlots(w.slug).map((id) => (
                <GLImage key={id} slot={id} sizes="(min-width:768px) 50vw, 100vw" />
              ))}
            </div>
          </section>
        )}
      </article>

      <section className="section case-more" style={{ paddingBlock: "clamp(1.5rem, 3vw, 2.5rem) clamp(3rem, 6vw, 5rem)" }} aria-label="More work">
        {(["experience", "projects"] as const).map((g) =>
          group(g).length ? (
            <div key={g}>
              <h2 className="meta m-0">{g === "experience" ? sections.experience.kicker : sections.projects.title}</h2>
              <ul className="case-rows">
                {group(g).map((x) => (
                  <li key={x.slug}>
                    <Link href={`/work/${x.slug}`} className="hl" data-cursor="View" data-transition-label={x.name}>
                      <span className="case-row-name">{x.name}</span>
                      <span className="case-row-meta">{x.role} · {x.year} →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null,
        )}
      </section>
    </>
  );
}
