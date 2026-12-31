import type { Metadata } from "next";
import { BuildInterestForm } from "@/components/site/Forms";
import Header from "@/components/site/Header";
import Picture from "@/components/site/Picture";
import PreviewNotice from "@/components/site/PreviewNotice";
import SiteLink from "@/components/site/SiteLink";
import { allDates, longDate, sessionCount, withCount } from "@/lib/build-dates";
import { getNewSite } from "@/lib/sanity/new-site-content";

export const revalidate = 300;

const title = "Build your own home assistant | Pivotech";
const description =
  "Spend a few Saturday afternoons in London with a small group, building your own home assistant. Tell us if you’re interested.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/home-assistant" },
  openGraph: { title, description, url: "/home-assistant" },
};

export default async function HomeAssistantPage() {
  const site = await getNewSite();
  const { build, work, home } = site;
  const dates = build.sessions.map(({ date }) => date);
  const count = sessionCount(dates.length);
  // Until the page has photos of its own in Sanity, borrow published ones.
  const photo = build.photo ?? work.photo;
  const kitPhoto =
    build.kitPhoto ?? home.themes.find((theme) => theme.link.href === "/home-assistant")?.photo ?? home.themes[0].photo;

  return (
    <>
      <Header />
      <PreviewNotice {...site} />
      <main id="main">
        <section className="build-opening gutter">
          <h1>{build.heading}</h1>
          <div className="build-start">
            <div>
              <p className="lead">{withCount(build.intro, dates.length)}</p>
              <div>
                <p className="label">Planned for {allDates(dates)}, {build.sessionsTime}</p>
                <SiteLink href="#interest" className="button">I’m interested</SiteLink>
              </div>
            </div>
            <Picture photo={photo} className="build-photo" sizes="(max-width: 860px) 100vw, 50vw" eager />
          </div>
        </section>

        <section className="section quiet gutter">
          <h2 className="section-title">{build.examplesHeading}</h2>
          <ul className="steps">
            {build.examples.map((example) => (
              <li key={example.title} className="example" data-spoken={example.title.startsWith("“")}>
                <h3 className="title-large">{example.title}</h3>
                <p>{example.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section gutter">
          <h2 className="section-title">
            {count[0].toUpperCase() + count.slice(1)} Saturday afternoon{dates.length === 1 ? "" : "s"}
          </h2>
          <ol className="sessions">
            {build.sessions.map((session) => (
              <li key={session.date}>
                <p className="label">{longDate(session.date)}</p>
                <h3 className="title">{session.title}</h3>
                <p>{session.body}</p>
              </li>
            ))}
          </ol>
          {dates.length > 1 && <p className="lead">{withCount(build.sessionsNote, dates.length)}</p>}
        </section>

        <section className="section quiet gutter">
          <div className="kit">
            <div>
              <h2 className="section-title">{build.kitHeading}</h2>
              <p className="lead">{build.kitIntro}</p>
              <ul>
                {build.kit.map((item) => (
                  <li key={item.title}>
                    {item.title} <span className="label">{item.price}</span>
                  </li>
                ))}
              </ul>
              <p className="small">{build.kitNote}</p>
            </div>
            <Picture photo={kitPhoto} className="kit-photo" sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </section>

        <section id="interest" className="section bold gutter build-interest">
          <div className="join">
            <div>
              <h2 className="section-title">{build.interestHeading}</h2>
              <p className="lead">{build.interestIntro}</p>
              <p className="join-note">{build.interestNote}</p>
            </div>
            <BuildInterestForm dates={dates} kitPrice={build.kitPrice} />
          </div>
        </section>
      </main>
    </>
  );
}
