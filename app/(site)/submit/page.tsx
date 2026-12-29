import type { Metadata } from "next";
import Header from "@/components/site/Header";
import SiteLink from "@/components/site/SiteLink";
import { TALK_FORM } from "@/app/config";

export const metadata: Metadata = {
  title: "Give a talk | Pivotech",
  description:
    "Share what you’re building, learning, or curious about at Conversations with Technologists. Propose a talk for a future Pivotech salon.",
  alternates: { canonical: "/submit" },
};

// Both /submit and /submit?type=talk show the single active form. A selector is
// deliberately deferred until there is a second approved form (issue #7).
export default function SubmitPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="page-opening page-opening-long gutter">
          <h1>What would you share with the room?</h1>
          <div>
            <p className="lead">
              Propose a talk about something you’re building, learning, or
              curious about. Our salons bring technologists together for
              15-minute presentations, questions, and conversation.
            </p>
          </div>
        </section>
        <section className="section quiet gutter">
          <p className="form-note">
            A product, a research question, a side project, or a lesson from your
            work: tell us what you’d like to share and why it matters to you.
            This form is hosted by Google Forms, and your answers go to the
            Pivotech team.
          </p>
          <SiteLink href={TALK_FORM.href}>Open the form in its own window</SiteLink>
          <iframe
            src={TALK_FORM.embedUrl}
            title="Pivotech talk submission form"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="form-frame"
          />
        </section>
      </main>
    </>
  );
}
