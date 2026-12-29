import { talkEvent, type Talk } from "@/lib/sanity/new-site";
import Picture from "./Picture";
import SiteLink from "./SiteLink";

const labels = {
  building: "What they’re building",
  built: "What they built",
  idea: "The idea",
};

export default function TalkCard({ talk }: { talk: Talk }) {
  const product = talk.aboutLabel !== "idea" && talk.projectName;
  return (
    <article className="talk">
      <Picture
        photo={talk.photo}
        className="talk-photo"
        sizes="(max-width: 520px) 82vw, 430px"
      />
      <div className="talk-words">
        <p className="note">{talkEvent(talk)}</p>
        <h3 className="title">
          {talk.speakerUrl ? (
            <SiteLink href={talk.speakerUrl} className="quiet-link">
              {talk.speaker}
            </SiteLink>
          ) : (
            talk.speaker
          )}
        </h3>
        <p className="talk-title">“{talk.title}”</p>
        <div className="talk-about">
          <p className="note">{labels[talk.aboutLabel]}</p>
          {product && (
            <p className="title-small">
              {talk.projectUrl ? (
                <SiteLink href={talk.projectUrl} className="quiet-link">
                  {product}
                </SiteLink>
              ) : (
                product
              )}
            </p>
          )}
          <p className="small">{talk.about}</p>
          {talk.recordingUrl && (
            <SiteLink href={talk.recordingUrl}>
              Watch or read {talk.speaker}’s talk
            </SiteLink>
          )}
        </div>
      </div>
    </article>
  );
}
