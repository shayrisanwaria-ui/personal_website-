import type { Metadata } from "next";
import { AppLink as Link } from "@/components/AppLink";
import { notFound } from "next/navigation";
import { getWork, nextWork, works } from "@/content/works";
import { gallerySlots, heroSlot } from "@/content/images";
import { sections, site } from "@/content/site";
import { GLImage } from "@/components/GLImage";
import { FitText } from "@/components/FitText";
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

export default async function WorkPage({ params }: Props) {
  const w = getWork((await params).slug);
  if (!w) notFound();
  const next = nextWork(w);

  return (
    <>
      <article>
        {/* 1. Giant title on the flat blue; meta along the bottom, like a poster */}
        <header className="section flex min-h-svh flex-col justify-between !pb-0 !pt-[calc(var(--header-h)+1rem)]">
          <div className="flex items-start justify-between gap-6">
            <p className="meta m-0" data-reveal="fade">
              {w.group === "experience" ? sections.experience.title : sections.projects.title} · {w.year}
            </p>
            <p className="meta m-0 max-w-[18rem] text-right" data-reveal="fade" data-delay="0.1">
              {w.fullName}
            </p>
          </div>

          <div className="py-8 md:py-0">
            <FitText text={w.name} />
          </div>

          {/* Round 4: the facts sit on a full-width Warm White band, Bluebonnet text */}
          <dl className="theme-cream -mx-[var(--pad)] m-0 grid grid-cols-2 gap-x-6 gap-y-5 px-[var(--pad)] py-6 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end" data-surface="light" data-reveal="fade" data-delay="0.4" data-start="top bottom">
            <div><dt className="meta">Role</dt><dd className="m-0 mt-1 text-[clamp(1.05rem,1.4vw,1.3rem)] font-bold">{w.role}</dd></div>
            <div><dt className="meta">Dates</dt><dd className="m-0 mt-1 text-[clamp(1.05rem,1.4vw,1.3rem)] font-bold">{w.dates}</dd></div>
            <div>
              <dt className="meta">Sector</dt>
              <dd className="m-0 mt-1 text-[clamp(1.05rem,1.4vw,1.3rem)] font-bold">{w.sector ?? <Marker>sector</Marker>}</dd>
            </div>
            <div className="col-span-2 md:col-span-1 md:text-right">
              {w.website ? (
                <a href={w.website} target="_blank" rel="noopener noreferrer" className="u text-[clamp(1.1rem,1.6vw,1.5rem)] font-bold" data-cursor="Visit" style={{ backgroundSize: "100% 2px", backgroundPosition: "0 100%" }}>
                  {w.websiteLabel ?? "Visit site ↗"}
                </a>
              ) : (
                <Marker>website URL</Marker>
              )}
            </div>
          </dl>
        </header>

        {/* 2. Wide image (none for a place with no picture; "blank" = an empty picture space without a label) */}
        {w.hero !== "none" && (
          <div className="mt-2">
            <GLImage slot={heroSlot(w.slug)} priority sizes="100vw" blank={w.hero === "blank"} />
          </div>
        )}

        <div className="section grid gap-12 pt-12 md:gap-16 md:pt-16">
          {/* 3. Context */}
          <section aria-labelledby="ctx" className="grid gap-6 md:grid-cols-12">
            <h2 id="ctx" className="meta m-0 md:col-span-3">{sections.context}</h2>
            <p className="m-0 text-[clamp(1.5rem,2.8vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] md:col-span-9" data-reveal="lines">
              {w.context ?? <Marker>{w.contextTodo}</Marker>}
            </p>
          </section>

          {/* 4. What I did */}
          <section aria-labelledby="did" className="theme-cream grid gap-6 rounded-[1.1rem] p-5 md:grid-cols-12 md:p-8" data-surface="light">
            <h2 id="did" className="meta m-0 md:col-span-3">{sections.did}</h2>
            <ol className="m-0 list-none p-0 md:col-span-9">
              {w.bullets.map((b, i) => (
                <li key={i} data-reveal="fade" className="rule grid grid-cols-[2.5rem_1fr] gap-2 py-4 text-[clamp(1.1rem,1.6vw,1.5rem)] font-bold leading-snug">
                  <span className="meta pt-1 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>{b}</span>
                </li>
              ))}
              <li className="rule" aria-hidden />
            </ol>
          </section>

          {/* 5. Gallery (only where there are pictures to show) */}
          {w.gallery && (
            <section aria-labelledby="gal">
              <h2 id="gal" className="meta m-0 mb-6">{sections.gallery}</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {gallerySlots(w.slug).map((id) => (
                  <GLImage key={id} slot={id} sizes="(min-width:768px) 50vw, 100vw" />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      {/* 6. Next: the next project */}
      <section className="section" style={{ paddingBlock: "clamp(3rem, 7vw, 6rem)" }}>
        <p className="meta m-0">{sections.next[w.group]}</p>
        <Link href={`/work/${next.slug}`} className="hl mt-4 block" data-cursor="View" data-transition-label={next.name}>
          <span className="display t-case mt-3 block text-balance">{next.name}</span>
          <span className="meta mt-6 block">{next.role} · {next.year} →</span>
        </Link>
      </section>
    </>
  );
}
