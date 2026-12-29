import type { Metadata } from "next";
import { EnquiryForm } from "@/components/site/Forms";
import Header from "@/components/site/Header";
import Picture from "@/components/site/Picture";
import PreviewNotice from "@/components/site/PreviewNotice";
import SiteLink from "@/components/site/SiteLink";
import { getNewSite } from "@/lib/sanity/new-site-content";

export const revalidate = 300;

const title = "Work with us | Pivotech";
const description =
  "Build days, innovation days and new products, made with an ambitious group of technologists.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work-with-us" },
  openGraph: { title, description, url: "/work-with-us" },
};

export default async function WorkWithUsPage() {
  const site = await getNewSite();
  const { work } = site;
  return (
    <>
      <Header current="/work-with-us" />
      <PreviewNotice {...site} />
      <main id="main">
        <section className="page-opening gutter">
          <h1>{work.heading}</h1>
          <div>
            <p className="lead">{work.intro}</p>
            <SiteLink href={work.introLink.href} className="button">
              {work.introLink.label}
            </SiteLink>
          </div>
          <Picture photo={work.photo} className="page-photo" sizes="100vw" eager />
        </section>

        <section className="section quiet gutter">
          <h2 className="section-title">{work.offersHeading}</h2>
          <div className="offers">
            {work.offers.map((offer) => (
              <article key={offer.title} className="offer">
                <div>
                  <h3 className="title-large">{offer.title}</h3>
                  <p className="label">{offer.audience}</p>
                </div>
                <div>
                  <p className="lead">{offer.lead}</p>
                  <p>{offer.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section gutter">
          <h2 className="section-title">{work.stepsHeading}</h2>
          <ol className="steps">
            {work.steps.map((step) => (
              <li key={step.title}>
                <h3 className="title">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="talk" className="section bold gutter">
          {work.closingLink.href === "#talk" ? (
            // Works before, or without, JavaScript.
            <details className="closing">
              <summary>
                <h2 className="section-title">{work.closingHeading}</h2>
                <span className="button">{work.closingLink.label}</span>
              </summary>
              <EnquiryForm />
            </details>
          ) : (
            <div className="closing-line">
              <h2 className="section-title">{work.closingHeading}</h2>
              <SiteLink href={work.closingLink.href} className="button">
                {work.closingLink.label}
              </SiteLink>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
