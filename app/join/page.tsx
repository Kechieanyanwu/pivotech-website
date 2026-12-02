import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import InterestForm from "@/components/InterestForm";

export const metadata: Metadata = {
  title: "Build with us — Pivotech",
  description:
    "Help shape Pivotech's next chapter. Explore our voluntary core team opportunities in strategy and ecosystem development, and growth and community.",
  alternates: { canonical: "/join" },
  openGraph: {
    title: "Build with us — Pivotech",
    description:
      "Help shape the next chapter of Pivotech. Explore, connect and build alongside a curious community of technologists.",
    url: "https://pivotech.io/join",
    siteName: "Pivotech",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/join/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Build with us — Help shape the next chapter of Pivotech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build with us — Pivotech",
    description: "Help shape the next chapter of Pivotech.",
    images: ["/join/opengraph-image"],
  },
};

const pillars = [
  {
    number: "01",
    title: "Connect",
    description:
      "Salons in London and Lagos bring builders together for generous, idea-filled conversations.",
    link: "https://www.instagram.com/conversationswithtechnologists",
    action: "Explore the conversations",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Build Sessions turn shared curiosity into experiments, prototypes and products made by the community.",
    link: "https://lnkd.in/p/eVbwZwKD",
    action: "See our latest salon",
  },
  {
    number: "03",
    title: "Accelerate",
    description:
      "We help promising ideas find their next step through product thinking, venture exploration and collaboration.",
    link: "https://pivotech.substack.com/",
    action: "Read what we're exploring",
  },
  {
    number: "04",
    title: "Inspire",
    description:
      "Conversations, interviews and writing share what builders are making, learning and imagining.",
    link: "https://pivotech.substack.com/",
    action: "Read our stories",
  },
];

const values = [
  [
    "Curiosity",
    "Follow a question far enough to find something worth building.",
  ],
  [
    "Ownership",
    "Bring your perspective, make a plan and help move it forward.",
  ],
  ["Ambition", "Take seriously what this ecosystem could become."],
  ["Collaboration", "Think generously with people who see things differently."],
  ["Execution", "Give promising ideas a real next step."],
  [
    "Craft & integrity",
    "Care about the quality of the work and the way we work together.",
  ],
];

export default async function JoinPage({ searchParams }: PageProps<"/join">) {
  const params = await searchParams;
  const initialInterest =
    params.interest === "strategy" || params.interest === "growth"
      ? params.interest
      : "";

  return (
    <>
      <Nav />
      <main id="top">
        <section className="join-hero px-5 md:px-12">
          <div className="join-hero__inner mx-auto max-w-6xl">
            <p className="join-eyebrow">PIVOTECH · CORE TEAM · 2027</p>
            <h1 className="join-hero__title font-serif">
              Build <em>with</em> us.
            </h1>
            <div className="join-hero__body">
              <p className="join-hero__lede">
                Help shape the next chapter of Pivotech.
              </p>
              <p className="join-copy">
                We bring ambitious technologists together to explore ideas and
                turn them into impactful, commercially viable products. Now
                we’re building a small, multidisciplinary core team to help
                decide what we explore, who we bring together and what we
                build next.
              </p>
              <p className="join-copy">
                This is a place to follow your curiosity beyond the boundaries
                of your day job, bring your own ideas and take ownership of
                meaningful initiatives.
              </p>
              <p className="join-unpaid">
                These are voluntary, unpaid core team opportunities. We
                recognise that everyone has their own careers, ambitions and
                responsibilities, and we want to build together in a way that is
                flexible, sustainable and mutually meaningful.
              </p>
              <a
                href="#opportunities"
                className="join-button join-button--primary mt-7"
              >
                Explore the opportunities <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="join-hero__foot">
              <span>London ↔ Lagos ↔ everywhere</span>
            </div>
          </div>
        </section>

        <section
          className="join-section join-building px-5 md:px-12"
          aria-labelledby="building-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div>
              <p className="join-eyebrow">Our journey so far</p>
              <p className="join-copy join-section-intro mt-4">
                In 2026 we brought builders together in London and Lagos, and
                our Build Sessions supported six builders to demo three
                products. Our next chapter is focused on digging deep, and
                building creative experiments for turning ideas into things.
              </p>
            </div>
            <div className="join-pillar-grid">
              {pillars.map((pillar) => (
                <article className="join-pillar" key={pillar.number}>
                  <div className="join-pillar__top">
                    <span>{pillar.number}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <h3 className="font-serif">{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <a
                    href={pillar.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pillar.action} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <div className="join-proof">
              <div>
                <strong>London + Lagos</strong>
                <span>salons for builders</span>
              </div>
              <div>
                <strong>6 builders</strong>
                <span>at our Demo Day</span>
              </div>
              <div>
                <strong>3 products</strong>
                <span>shared with the room</span>
              </div>
              <a
                href="https://www.linkedin.com/company/pivotech-io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow Pivotech on LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="opportunities"
          className="join-section join-opportunities px-5 md:px-12"
          aria-labelledby="opportunities-heading"
        >
          <div className="mx-auto max-w-6xl">
            <p className="join-eyebrow">Two ways in · shared ownership</p>
            <div className="join-section-head join-section-head--compact">
              <h2
                id="opportunities-heading"
                className="join-heading font-serif"
              >
                What could <em>you shape?</em>
              </h2>
              <p className="join-copy">
                These are complementary areas, not boxes to stay inside. Both
                people will bring ideas, use their judgement and take real
                ownership.
              </p>
            </div>
            <div className="join-role-grid">
              <article
                className="join-role-card join-role-card--strategy"
                id="strategy"
              >
                <div className="join-role-card__meta">
                  <span>01 / Venture building</span>
                  <Link
                    href="/join?interest=strategy#interest"
                    aria-label="Express interest in Strategy and Ecosystem Development"
                  >
                    ↗
                  </Link>
                </div>
                <h3 className="font-serif">
                  Strategy &amp;
                  <br />
                  <em>Ecosystem Development</em>
                </h3>
                <p className="join-role-tagline">
                  Explore technologies. Connect people and ideas. Build what
                  comes next.
                </p>
                <p className="join-copy">
                  For someone who enjoys the space between technology,
                  innovation and commercial possibility. Work with the founder
                  and community to decide what’s worth exploring, develop
                  promising ideas and make initiatives real.
                </p>
                <h4>What you could take ownership of</h4>
                <ul className="join-list">
                  <li>
                    Researching new technologies, industries, founders and
                    problem spaces, then turning that curiosity into
                    experiments.
                  </li>
                  <li>
                    Shaping Build Sessions and programmes with builders,
                    companies, accelerators or innovation hubs.
                  </li>
                  <li>
                    Connecting people in the community whose skills, interests
                    or ideas could unlock something together.
                  </li>
                  <li>
                    Developing partnerships and exploring sustainable ways for
                    valuable initiatives to grow.
                  </li>
                  <li>
                    Taking an idea from a first conversation through a plan, a
                    pilot and a thoughtful next step.
                  </li>
                </ul>
                <h4>You might feel at home here if…</h4>
                <p className="join-copy">
                  You’re entrepreneurial, commercially curious and comfortable
                  moving between independent research and practical action. You
                  could be a technologist, founder, product thinker or simply
                  someone who sees connections and follows through.
                </p>
                <p className="join-role-why">
                  A chance to explore beyond your day-to-day, build with
                  ambitious people and help turn a community’s capabilities into
                  meaningful products and ventures.
                </p>
                <Link
                  className="join-text-link"
                  href="/join?interest=strategy#interest"
                >
                  Express interest in this area{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>

              <article
                className="join-role-card join-role-card--growth"
                id="growth"
              >
                <div className="join-role-card__meta">
                  <span>02 / Stories &amp; community</span>
                  <Link
                    href="/join?interest=growth#interest"
                    aria-label="Express interest in Growth and Community"
                  >
                    ↗
                  </Link>
                </div>
                <h3 className="font-serif">
                  Growth &amp;
                  <br />
                  <em>Community</em>
                </h3>
                <p className="join-role-tagline">
                  Tell interesting stories. Bring people together. Inspire
                  curiosity.
                </p>
                <p className="join-copy">
                  For someone who wants to help shape how Pivotech tells its
                  stories, nurtures its community and grows its presence.
                  Develop Conversations with Technologists as both a gathering
                  and a media platform.
                </p>
                <h4>What you could take ownership of</h4>
                <ul className="join-list">
                  <li>
                    Finding the human story in what builders are making,
                    learning and trying to solve.
                  </li>
                  <li>
                    Developing interviews, short videos, essays, event recaps
                    and a thoughtful editorial rhythm.
                  </li>
                  <li>
                    Extending the life of a salon through good questions,
                    moments captured and ideas carried into the community.
                  </li>
                  <li>
                    Helping members share what they’re building and find ways to
                    connect between events.
                  </li>
                  <li>
                    Trying creative formats and channels, then learning what
                    resonates with the people we hope to reach.
                  </li>
                </ul>
                <h4>You might feel at home here if…</h4>
                <p className="join-copy">
                  You’re a natural storyteller, creative thinker and thoughtful
                  host. You care about craft and consistency, enjoy meeting
                  people and can turn an observation into something others want
                  to read, watch or discuss.
                </p>
                <p className="join-role-why">
                  A chance to develop a distinctive media voice, make visible
                  creative work and bring interesting builders and ideas into
                  one another’s orbit.
                </p>
                <Link
                  className="join-text-link"
                  href="/join?interest=growth#interest"
                >
                  Express interest in this area{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            </div>
            <p className="join-other-path">
              Have a different way you’d love to contribute? Tell us about it.
              The shape of the team can grow from the people who join it.
            </p>
          </div>
        </section>

        <section
          className="join-section join-culture px-5 md:px-12"
          aria-labelledby="culture-heading"
        >
          <div className="mx-auto max-w-6xl join-culture__layout">
            <div>
              <p className="join-eyebrow">How we want to build</p>
              <h2 id="culture-heading" className="join-heading font-serif">
                A team of
                <br />
                <em>active makers.</em>
              </h2>
              <p className="join-copy mt-5">
                We’re not looking for people to wait for tasks. We want to think
                together, share our own perspectives and take responsibility for
                making promising things happen.
              </p>
              <p className="join-copy mt-4">
                Ownership here means initiative and responsibility: bringing
                ideas forward and helping carry them into the world.
              </p>
            </div>
            <div className="join-values">
              {values.map(([title, text], index) => (
                <div className="join-value" key={title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="interest"
          className="join-section join-interest px-5 md:px-12"
          aria-labelledby="interest-heading"
        >
          <div className="mx-auto max-w-6xl join-interest__layout">
            <div className="join-interest__intro">
              <p className="join-eyebrow">Start a conversation</p>
              <h2 id="interest-heading" className="join-heading font-serif">
                Let’s build
                <br />
                <em>something together.</em>
              </h2>
              <p className="join-copy mt-5">
                Tell us what you’re curious about, something you’ve taken
                ownership of, and what you’d love to explore through Pivotech.
                No CV needed—links to work you’re proud of are welcome.
              </p>
              <p className="join-small-note">
                We’ll use your answers to understand how you might want to
                contribute and to follow up with you. Please don’t include
                sensitive personal information.
              </p>
              <a
                className="join-social-link"
                href="https://www.linkedin.com/company/pivotech-io/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prefer a conversation? Find Pivotech on LinkedIn{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <InterestForm initialInterest={initialInterest} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
