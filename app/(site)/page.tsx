import type { Metadata } from "next";
import Carousel from "@/components/site/Carousel";
import { JoinForm } from "@/components/site/Forms";
import Header from "@/components/site/Header";
import Picture from "@/components/site/Picture";
import PreviewNotice from "@/components/site/PreviewNotice";
import SiteLink from "@/components/site/SiteLink";
import Statements from "@/components/site/Statements";
import TalkCard from "@/components/site/TalkCard";
import Themes from "@/components/site/Themes";
import { eventLabel } from "@/lib/events";
import { getUpcomingEvents } from "@/lib/get-events";
import { getLatestPosts } from "@/lib/get-posts";
import { getSiteContent } from "@/lib/sanity/content";
import { getNewSite } from "@/lib/sanity/new-site-content";

// Re-check event expiry independently of the feed's 12-hour refresh interval.
export const revalidate = 300;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [site, { annotations, settings }, posts] = await Promise.all([
    getNewSite(),
    getSiteContent(),
    getLatestPosts(),
  ]);
  const [event] = await getUpcomingEvents(
    Object.fromEntries(
      annotations.map(({ eventUid, ...location }) => [eventUid, location]),
    ),
  );
  const { home, talks } = site;
  const [firstSeries, ...otherSeries] = home.inspired;
  const [post] = posts;

  return (
    <>
      <Header />
      <PreviewNotice {...site} />
      <main id="main">
        <section className="opening gutter">
          <h1 className="hidden-words">
            Pivotech. {home.doorways.map(({ title }) => title).join(", ")}.
          </h1>
          <Statements items={home.doorways} />
          <div className="opening-end">
            <p className="lead">{home.intro}</p>
            <SiteLink href={home.introLink.href} className="button">
              {home.introLink.label}
            </SiteLink>
          </div>
        </section>

        <section id="on" className="section quiet gutter">
          <h2 className="section-title">{home.nowHeading}</h2>
          <div className="cards">
            <article className="card">
              <Picture photo={home.salonPhoto} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
              <p className="label">
                {event ? eventLabel(event) : "Next date coming soon"}
              </p>
              <h3 className="title">
                {event?.title ?? "Conversations with Technologists"}
              </h3>
              <p>{home.salonBody}</p>
              <SiteLink href={event?.href ?? settings.calendar}>
                {event ? "Come along" : "See our events"}
              </SiteLink>
            </article>
            {home.nowCards.map((card) => (
              <article key={card.title} className="card">
                <Picture photo={card.photo} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
                <p className="label">{card.label}</p>
                <h3 className="title">{card.title}</h3>
                <p>{card.body}</p>
                <SiteLink href={card.link.href}>{card.link.label}</SiteLink>
              </article>
            ))}
          </div>
        </section>

        <section id="themes" className="section gutter">
          <div className="section-top">
            <h2 className="section-title">{home.themesHeading}</h2>
            <p className="lead">{home.themesIntro}</p>
          </div>
          <Themes items={home.themes} />
        </section>

        {talks.length > 0 && (
          <section id="talks" className="section quiet">
            <Carousel
              label="talks"
              heading={
                <div>
                  <h2 className="section-title">{home.talksHeading}</h2>
                  <p className="lead">{home.talksIntro}</p>
                </div>
              }
            >
              {talks.map((talk) => (
                <TalkCard key={talk.id} talk={talk} />
              ))}
            </Carousel>
          </section>
        )}

        <section className="invitation" data-photo={Boolean(home.invitePhoto)}>
          <div className="invitation-words gutter">
            <h2 className="section-title">{home.inviteHeading}</h2>
            <p className="lead">{home.inviteBody}</p>
            <SiteLink href={home.inviteLink.href} className="button">
              {home.inviteLink.label}
            </SiteLink>
          </div>
          <Picture photo={home.invitePhoto} className="invitation-photo" sizes="(max-width: 760px) 100vw, 50vw" />
        </section>

        <section id="inspired" className="section gutter">
          <h2 className="section-title">{home.inspiredHeading}</h2>
          <div className="inspired">
            <article className="lead-series">
              <Picture photo={firstSeries.photo} className="series-photo" sizes="(max-width: 760px) 100vw, 50vw" />
              <p className="label">{firstSeries.label}</p>
              <h3 className="title-large">{firstSeries.title}</h3>
              <p className="lead">{firstSeries.body}</p>
              {firstSeries.link && (
                <SiteLink href={firstSeries.link.href}>
                  {firstSeries.link.label}
                </SiteLink>
              )}
            </article>
            <div>
              {otherSeries.map((series) => (
                <article key={series.title} className="series">
                  <p className="label">{series.label}</p>
                  <h3 className="title">{series.title}</h3>
                  <p>{series.body}</p>
                  {series.link && (
                    <SiteLink href={series.link.href}>
                      {series.link.label}
                    </SiteLink>
                  )}
                </article>
              ))}
              <article className="series">
                <p className="label">Read the latest</p>
                <h3 className="title">
                  {post?.title ?? "Essays, conversations and stories"}
                </h3>
                {post && (
                  <p className="note">
                    <time dateTime={post.publishedAt}>
                      {new Intl.DateTimeFormat("en-GB", {
                        dateStyle: "long",
                        timeZone: "Europe/London",
                      }).format(new Date(post.publishedAt))}
                    </time>
                  </p>
                )}
                <SiteLink href={post?.href ?? settings.substack}>
                  {post ? "Read the essay" : "Read on Substack"}
                </SiteLink>
              </article>
            </div>
          </div>
        </section>

        {home.yearHighlights.length > 0 && (
          <section id="year" className="section quiet gutter">
            <h2 className="section-title">{home.yearHeading}</h2>
            <div className="highlights">
              {home.yearHighlights.map((moment) => (
                <article key={moment.title} className="highlight">
                  <Picture photo={moment.photo} className="highlight-photo" sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                  <p className="note">{moment.label}</p>
                  <h3 className="title-small">{moment.title}</h3>
                  <p className="small">{moment.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section id="join" className="section bold gutter" data-crowd={Boolean(home.crowd?.length)}>
          <div className="join">
            <div>
              <h2 className="section-title">{home.joinHeading}</h2>
              <p className="lead">{home.joinBody}</p>
            </div>
            <JoinForm />
          </div>
          {home.crowd && home.crowd.length > 0 && (
            <div className="crowd" aria-hidden="true">
              {home.crowd.map((person) => {
                // Sanity puts the size in the address, for example -575x760.webp.
                const [, width, height] =
                  person.url.match(/-(\d+)x(\d+)\.\w+$/) ?? [];
                // Cut-outs keep their own shape, so they are not cropped to a frame.
                return (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={person.url}
                    src={`${person.url}?h=620&auto=format`}
                    width={width}
                    height={height}
                    alt=""
                    loading="lazy"
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
