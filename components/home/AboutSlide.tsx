import { GLImage } from "@/components/GLImage";
import { Roll } from "@/components/Roll";
import { about, site } from "@/content/site";
import { DEMO } from "@/lib/demo";
import { SlideTitle } from "./SlideTitle";

const join = (...p: (string | false | undefined)[]) => p.filter(Boolean).join(", ");

/**
 * Slide 2 · About: who I am (the second stacked section: it slides over the name, and Experience slides over it).
 * Round 4 layout, built to leave no empty blue: the portrait fills the whole left column (4:5 photo, cover-cropped), and the right
 * column stacks the title (ABOUT, fitted to the column), the bio in Blaze Orange (Satoshi Bold, 24px or larger) and one Warm White
 * card (Bluebonnet text) holding what I'm studying, languages, the resume button and skills. No work history here: that is Slide 3.
 * The portrait is a plain DOM image (`gl={false}`): this section is opaque, so a WebGL plane behind it would never show.
 */
export function AboutSlide() {
  const studying = about.education.filter((e) => e.studying);
  const previously = about.education.filter((e) => !e.studying);
  const L = about.labels;

  return (
    <section id="about" className="slide about" aria-labelledby="about-title" data-cover>
      <div className="about-grid">
        <div className="about-fig">
          <div className="about-portrait" data-reveal="fade">
            <GLImage slot="about-portrait" fill gl={false} sizes="(min-width:900px) 42vw, 92vw" />
          </div>
        </div>

        <div className="about-body">
          <SlideTitle id="about-title" text={about.portraitHeading} fit className="about-title" />
          <p className="about-bio" data-reveal="lines">{about.bio}</p>

          <div className="about-card theme-cream" data-surface="light" data-reveal="fade">
            <div className="about-top">
              <section aria-labelledby="about-studying">
                <h3 id="about-studying" className="meta label">{L.studying}</h3>
                <ul className="study">
                  {studying.map((e) => (
                    <li key={e.id}>
                      <span>{join(e.school, e.detail)}</span>
                      <span className="study-years">{e.dates}</span>
                    </li>
                  ))}
                </ul>
                <h4 className="meta label label-sub">{L.previously}</h4>
                <ul className="prev">
                  {previously.map((e) => (
                    <li key={e.id}>{join(e.school, e.detail, e.dates)}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="about-lang" className="about-lang">
                <h3 id="about-lang" className="meta label">{L.languages}</h3>
                <ul className="langs">
                  {about.languages.map((l) => (
                    <li key={l.name}>{l.name}, <span className="lvl">{l.level}</span></li>
                  ))}
                </ul>
                {!DEMO && (
                  <a href={site.resume} download data-cursor="Download" data-magnetic className="btn-ink roll-host">
                    <Roll>{about.download}</Roll> <span aria-hidden>↓</span>
                  </a>
                )}
              </section>
            </div>

            <section aria-labelledby="about-skills">
              <h3 id="about-skills" className="meta label">{L.skills}</h3>
              <dl className="skills">
                {about.skills.map((g) => (
                  <div key={g.group}>
                    <dt className="meta">{g.group}</dt>
                    <dd>{g.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
