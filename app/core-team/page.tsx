import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import InterestForm from "@/components/InterestForm";
import { coreTeam, roleIds, type RoleId } from "@/content/core-team";

const description = "There’s a world of interesting things waiting to be built.";

// Unlisted: shared by direct link only. Not in the nav or sitemap, and not indexed.
export const metadata: Metadata = {
  title: "Build with us — Pivotech",
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/core-team" },
  openGraph: {
    title: "Build with us — Pivotech",
    description,
    url: "https://pivotech.io/core-team",
    siteName: "Pivotech",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build with us — Pivotech",
    description,
  },
};

function parseInterests(value: string | string[] | undefined): RoleId[] {
  const raw = Array.isArray(value) ? value.join(",") : value || "";
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is RoleId => roleIds.includes(item as RoleId));
}

export default async function CoreTeamPage({
  searchParams,
}: PageProps<"/core-team">) {
  const params = await searchParams;
  const initialInterests = parseInterests(params.interest);
  const { hero, roles, together, images } = coreTeam;

  return (
    <>
      <Nav />
      <main id="top">
        {/* 1 — Opening positioning */}
        <section className="join-hero px-5 md:px-12">
          <div className="join-hero__inner mx-auto max-w-6xl">
            <p className="join-eyebrow">{hero.eyebrow}</p>
            <h1 className="join-hero__title font-serif">
              Build <em>with</em> us.
            </h1>
            <div className="ct-hero__grid">
              <div className="join-hero__body">
                <p className="join-hero__lede">{hero.subhead}</p>
                {hero.paragraphs.map((text) => (
                  <p className="join-copy" key={text}>
                    {text}
                  </p>
                ))}
                <a
                  href="#instincts"
                  className="join-button join-button--primary mt-7"
                >
                  Find your way in <span aria-hidden="true">↓</span>
                </a>
              </div>
              <HeroVisual images={images} />
            </div>
          </div>
        </section>

        {/* Sometimes… + proof */}
        <section
          className="join-section ct-story px-5 md:px-12"
          aria-label="What we do"
        >
          <div className="mx-auto max-w-6xl">
            <ul className="ct-sometimes">
              {coreTeam.sometimes.map((text) => (
                <li key={text} className="font-serif">
                  {text}
                </li>
              ))}
            </ul>
            <p className="ct-along font-serif">{coreTeam.alongTheWay}</p>
            <div className="ct-proof">
              <p className="join-eyebrow">{coreTeam.proofIntro}</p>
              <dl className="ct-proof__grid">
                {coreTeam.proof.map((item) => (
                  <div key={item.stat}>
                    <dt>{item.stat}</dt>
                    <dd>{item.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="ct-proof__outro font-serif">{coreTeam.proofOutro}</p>
            </div>
          </div>
        </section>

        {/* 2 — Instincts */}
        <section
          id="instincts"
          className="ct-instincts px-5 md:px-12"
          aria-labelledby="instincts-heading"
        >
          <div className="mx-auto max-w-6xl">
            <p className="join-eyebrow">Three ways in</p>
            <h2 id="instincts-heading" className="join-heading font-serif">
              Interesting people with <em>complementary instincts.</em>
            </h2>
            <ol className="ct-instincts__list">
              {roles.map((role) => (
                <li key={role.id}>
                  <a
                    href={`#${role.id}`}
                    className={`ct-instinct ct-instinct--${role.id}`}
                  >
                    <span className="ct-instinct__num">{role.number}</span>
                    <q className="ct-instinct__quote font-serif">
                      {role.instinct}
                    </q>
                    <span className="ct-instinct__role">
                      {role.title} {role.accent}{" "}
                      <span aria-hidden="true">↓</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="join-copy ct-instincts__intro">
              {coreTeam.instinctsIntro}
            </p>
          </div>
        </section>

        {/* 3 — Roles */}
        <section
          className="join-section join-opportunities px-5 md:px-12"
          aria-label="The three opportunities"
        >
          <div className="mx-auto max-w-6xl ct-roles">
            {roles.map((role) => (
              <article
                key={role.id}
                id={role.id}
                className={`ct-role ct-role--${role.id}`}
                aria-labelledby={`${role.id}-title`}
              >
                <header className="ct-role__head">
                  <p className="ct-role__meta">
                    <span>{role.number}</span>
                    <a href={`#${role.id}`} aria-label={`Link to ${role.title} ${role.accent}`}>
                      #
                    </a>
                  </p>
                  <q className="ct-role__instinct font-serif">{role.instinct}</q>
                  <h3 id={`${role.id}-title`} className="font-serif">
                    {role.title} <em>{role.accent}</em>
                  </h3>
                  <p className="join-role-tagline">{role.forWho}</p>
                  <p className="join-copy ct-role__what">{role.what}</p>
                </header>
                <div className="ct-role__body">
                  <h4>What you could take ownership of</h4>
                  <ul className="join-list">
                    {role.ownership.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <aside className="ct-imagine">
                    <p className="font-serif">{role.imagine}</p>
                  </aside>
                  <p className="join-role-why">{role.closing}</p>
                  <a
                    className="join-text-link"
                    href={`?interest=${role.id}#interest`}
                  >
                    This sounds like me <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4 — How we'll work together */}
        <section
          className="join-section ct-together px-5 md:px-12"
          aria-labelledby="together-heading"
        >
          <div className="mx-auto max-w-6xl">
            <div className="ct-together__layout">
              <div>
                <p className="join-eyebrow">How we’ll work together</p>
                <h2 id="together-heading" className="join-heading font-serif">
                  Thinking together. <em>Building freely.</em>
                </h2>
              </div>
              <div>
                {together.paragraphs.map((text) => (
                  <p className="join-copy ct-together__copy" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </div>

            <figure className="ct-example">
              <p className="ct-example__label">{together.example.label}</p>
              <h3 className="font-serif">{together.example.title}</h3>
              <p className="join-copy ct-example__setup">{together.example.setup}</p>
              <ol className="ct-steps">
                {together.example.steps.map((step, index) => (
                  <li
                    key={step.who}
                    className={`ct-step${step.role ? ` ct-step--${step.role}` : " ct-step--all"}`}
                  >
                    <span className="ct-step__num">0{index + 1}</span>
                    <p>
                      <strong>
                        {step.role ? `Our ${step.who} person` : step.who}
                      </strong>{" "}
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="ct-outcomes">
                <p className="font-serif">{together.example.outcomesIntro}</p>
                <ul>
                  {together.example.outcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
                <p className="ct-outcomes__note">{together.example.outcomesNote}</p>
              </div>
            </figure>
            <p className="ct-together__closing font-serif">{together.closing}</p>
          </div>
        </section>

        {/* 5 — The kind of people */}
        <section
          className="join-section join-culture px-5 md:px-12"
          aria-labelledby="people-heading"
        >
          <div className="mx-auto max-w-6xl join-culture__layout">
            <div>
              <p className="join-eyebrow">The kind of people we’re looking for</p>
              <h2 id="people-heading" className="join-heading font-serif">
                Help shape <em>the vision.</em>
              </h2>
              <p className="join-copy mt-5">{coreTeam.traitsNote}</p>
              <p className="join-unpaid">{coreTeam.voluntary}</p>
              <p className="join-copy mt-4">{coreTeam.multiArea}</p>
            </div>
            <ul className="join-values ct-traits">
              {coreTeam.traits.map(([title, text], index) => (
                <li className="join-value" key={title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6 — What's in it for you */}
        <section
          className="join-section ct-benefits px-5 md:px-12"
          aria-labelledby="benefits-heading"
        >
          <div className="mx-auto max-w-6xl ct-benefits__layout">
            <div>
              <p className="join-eyebrow">What’s in it for you?</p>
              <h2 id="benefits-heading" className="join-heading font-serif">
                Time well <em>spent.</em>
              </h2>
            </div>
            <div>
              <ul className="ct-benefits__list">
                {coreTeam.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <p className="ct-benefits__closing font-serif">
                {coreTeam.benefitsClosing}
              </p>
            </div>
          </div>
        </section>

        {/* 7 — Expression of interest */}
        <section
          id="interest"
          className="join-section join-interest px-5 md:px-12"
          aria-labelledby="interest-heading"
        >
          <div className="mx-auto max-w-6xl join-interest__layout">
            <div className="join-interest__intro">
              <p className="join-eyebrow">Start a conversation</p>
              <h2 id="interest-heading" className="join-heading font-serif">
                {coreTeam.cta.heading} <em>{coreTeam.cta.accent}</em>
              </h2>
              <p className="join-copy mt-5">{coreTeam.cta.intro}</p>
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
            <InterestForm
              key={initialInterests.join(",")}
              initialInterests={initialInterests}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function HeroVisual({ images }: { images: { src: string; alt: string }[] }) {
  if (images.length > 0) {
    return (
      <div className="ct-collage">
        {images.slice(0, 3).map((image, index) => (
          <div key={image.src} className={`ct-collage__item ct-collage__item--${index + 1}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 850px) 90vw, 30vw"
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
    );
  }
  // Typographic fallback until real photos are added to content/core-team.ts.
  return (
    <div className="ct-collage ct-collage--fallback" aria-hidden="true">
      <span className="ct-chip ct-chip--venture font-serif">explore</span>
      <span className="ct-chip ct-chip--media font-serif">tell</span>
      <span className="ct-chip ct-chip--community font-serif">connect</span>
      <span className="ct-chip ct-chip--make">build →</span>
    </div>
  );
}
