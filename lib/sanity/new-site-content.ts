import "server-only";
import { cache } from "react";
import { draftMode } from "next/headers";
import { unstable_cache } from "next/cache";
import { sanityClient } from "./client";
import { normalizeNewSite } from "./new-site";

const image = `"url": asset->url, alt, hotspot{x, y}`;
const photo = (name = "photo") =>
  `"${name}": select(defined(${name}.asset) => ${name}{${image}})`;

const query = `{
  "home": *[_type == "newHomepage" && _id == "newHomepage"][0]{
    doorways[]{title, body, link, ${photo()}},
    intro, nowHeading, salonBody, ${photo("salonPhoto")},
    nowCards[]{label, title, body, link, ${photo()}},
    themesHeading, themesIntro, themes[]{title, question, body, link, ${photo()}},
    talksHeading, talksIntro, inviteHeading, inviteBody, inviteLink, ${photo("invitePhoto")},
    inspiredHeading, inspired[]{label, title, body, link, ${photo()}},
    yearHeading, yearHighlights[]{label, title, body, ${photo()}},
    joinHeading, joinBody, "crowd": crowd[defined(asset)]{"url": asset->url}
  },
  "work": *[_type == "workWithUs" && _id == "workWithUs"][0]{
    heading, intro, introLink, ${photo()}, offersHeading,
    offers[]{title, audience, lead, body}, stepsHeading, steps[]{title, body},
    closingHeading, closingLink
  },
  "about": *[_type == "aboutPage" && _id == "aboutPage"][0]{
    heading, intro, ${photo()}, storyHeading, story[]{title, body, ${photo()}},
    beliefsHeading, beliefs[]{title, body},
    founderHeading, founderBody, founderName, ${photo("founderPhoto")}, founderLink,
    closingHeading, closingLink
  },
  "build": *[_type == "homeAssistantPage" && _id == "homeAssistantPage"][0]{
    heading, intro, ${photo()}, examplesHeading, examples[]{title, body},
    sessions[]{date, title, body}, sessionsTime, sessionsNote,
    kitHeading, kitIntro, kitPrice, kit[]{title, price}, kitNote, ${photo("kitPhoto")},
    interestHeading, interestIntro, interestNote
  },
  "talks": *[_type == "talk" && visible == true] | order(displayOrder asc, date desc, _id asc){
    "id": _id, speaker, speakerUrl, title, event, city, date, ${photo()},
    aboutLabel, projectName, projectUrl, about, recordingUrl
  }
}`;

const readPublished = unstable_cache(
  async () =>
    normalizeNewSite(
      await sanityClient!.fetch(
        query,
        {},
        { perspective: "published", cache: "no-store" },
      ),
    ),
  [
    "sanity-new-site-v5",
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
    process.env.NEXT_PUBLIC_SANITY_DATASET ?? "",
  ],
  // The webhook refreshes this at once; this is for anything it does not cover.
  { revalidate: 300, tags: ["site-content"] },
);

export const getNewSite = cache(async () => {
  const fallback = normalizeNewSite({});
  if (!sanityClient) return { ...fallback, preview: false, available: true };
  const preview = (await draftMode()).isEnabled;
  try {
    if (!preview)
      return { ...(await readPublished()), preview, available: true };
    if (!process.env.SANITY_API_READ_TOKEN)
      throw new Error("Preview requires a read token");
    const drafts = await sanityClient
      .withConfig({ token: process.env.SANITY_API_READ_TOKEN })
      .fetch(query, {}, { perspective: "drafts", cache: "no-store" });
    return { ...normalizeNewSite(drafts), preview, available: true };
  } catch {
    console.error("Sanity content unavailable or invalid; using local content.");
    return { ...fallback, preview, available: false };
  }
});
