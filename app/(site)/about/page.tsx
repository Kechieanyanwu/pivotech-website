import type { Metadata } from "next";
import Header from "@/components/site/Header";
import Picture from "@/components/site/Picture";
import PreviewNotice from "@/components/site/PreviewNotice";
import SiteLink from "@/components/site/SiteLink";
import { getNewSite } from "@/lib/sanity/new-site-content";

export const revalidate = 300;

const title = "About | Pivotech";
const description =
  "A community of curious and ambitious technologists in London and Lagos, turning ideas into products together.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
};

export default async function AboutPage() {
  const site = await getNewSite();
  const { about, home, talks } = site;
  // Until the page has photos of its own in Sanity, borrow published ones.
  const photo = about.photo ?? home.yearHighlights[0]?.photo;
  const storyPhotos = about.story.some((part) => part.photo)
    ? about.story.map((part) => part.photo)
    : [home.salonPhoto, ...home.yearHighlights.slice(1, 3).map((moment) => moment.photo)];
  const founderPhoto =
    about.founderPhoto ?? talks.find(({ id }) => id === "talk-nkechi-anyanwu")?.photo;

  return (
    <>
      <Header current="/about" />
      <PreviewNotice {...site} />
      <main id="main">
        <section className="page-opening page-opening-long gutter">
          <h1>{about.heading}</h1>
          <div>
            <p className="lead">{about.intro}</p>
          </div>
          <Picture photo={photo} className="page-photo" sizes="100vw" eager />
        </section>

        <section className="section quiet gutter">
          <h2 className="section-title">{about.storyHeading}</h2>
          <div className="cards">
            {about.story.map((part, index) => (
              <article key={part.title} className="card">
                <Picture photo={storyPhotos[index]} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
                <h3 className="title">{part.title}</h3>
                <p>{part.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section gutter">
          <h2 className="section-title">{about.beliefsHeading}</h2>
          <ul className="steps">
            {about.beliefs.map((belief) => (
              <li key={belief.title}>
                <h3 className="title">{belief.title}</h3>
                <p>{belief.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="founder" className="founder quiet" data-photo={Boolean(founderPhoto)}>
          <Picture photo={founderPhoto} className="founder-photo" sizes="(max-width: 760px) 100vw, 50vw" />
          <div className="founder-words gutter">
            <h2 className="section-title">{about.founderHeading}</h2>
            {about.founderBody.split(/\n\s*\n/).map((paragraph) => (
              <p key={paragraph} className="lead">{paragraph}</p>
            ))}
            <p className="label">{about.founderName}</p>
            <SiteLink href={about.founderLink.href}>{about.founderLink.label}</SiteLink>
          </div>
        </section>

        <section className="section bold gutter closing-line">
          <h2 className="section-title">{about.closingHeading}</h2>
          <SiteLink href={about.closingLink.href} className="button">
            {about.closingLink.label}
          </SiteLink>
        </section>
      </main>
    </>
  );
}
