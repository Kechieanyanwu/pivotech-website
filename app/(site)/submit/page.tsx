import type { Metadata } from "next";
import { TalkForm } from "@/components/site/Forms";
import Header from "@/components/site/Header";

export const metadata: Metadata = {
  title: "Give a talk | Pivotech",
  description:
    "Share what you’re building, learning, or curious about at Conversations with Technologists. Propose a talk for a future Pivotech salon.",
  alternates: { canonical: "/submit" },
};

// The same form opens under “Give a talk” at the bottom of the homepage.
export default function SubmitPage() {
  return (
    <>
      <Header current="/submit" />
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
        <section className="section bold gutter talk-offer">
          <p className="lead">
            A product, a research question, a side project, or a lesson from your
            work: tell us what you’d like to share and why it matters to you.
          </p>
          <TalkForm />
        </section>
      </main>
    </>
  );
}
