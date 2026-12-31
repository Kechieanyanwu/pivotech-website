import { z } from "zod";
import {
  defaultAboutPage,
  defaultHomeAssistantPage,
  defaultNewHomepage,
  defaultWorkWithUs,
} from "../../content/new-site";

const text = (max: number) => z.string().trim().min(1).max(max);
const optional = <T extends z.ZodType>(schema: T) =>
  schema
    .nullish()
    .transform((value) => value ?? undefined)
    .optional();

const httpsUrl = z.url({ protocol: /^https$/ });
const link = z.object({
  label: text(40),
  href: z
    .string()
    .regex(/^(#[a-z][a-z0-9-]*|\/(?!\/)[a-z0-9/#-]*|https:\/\/\S+)$/),
});
const photo = z
  .object({
    url: httpsUrl.refine((url) => new URL(url).hostname === "cdn.sanity.io"),
    alt: optional(text(200)),
    hotspot: optional(z.object({ x: z.number(), y: z.number() })),
  })
  .transform(({ url, alt, hotspot }) => ({
    url,
    alt: alt ?? "",
    position: hotspot
      ? `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%`
      : undefined,
  }));
const maybePhoto = optional(photo);

export const newHomepageSchema = z.object({
  doorways: z
    .array(
      z.object({
        title: text(40),
        body: optional(text(150)),
        link,
        photo: maybePhoto,
      }),
    )
    .min(1)
    .max(4),
  intro: text(300),
  nowHeading: text(120),
  salonBody: text(300),
  salonPhoto: maybePhoto,
  nowCards: z
    .array(
      z.object({
        label: text(60),
        title: text(80),
        body: text(300),
        link,
        photo: maybePhoto,
      }),
    )
    .max(4),
  themesHeading: text(120),
  themesIntro: text(300),
  themes: z
    .array(
      z.object({
        title: text(60),
        question: text(150),
        body: text(400),
        link,
        photo: maybePhoto,
      }),
    )
    .min(1)
    .max(6),
  talksHeading: text(120),
  talksIntro: text(300),
  inviteHeading: text(120),
  inviteBody: text(300),
  inviteLink: link,
  invitePhoto: maybePhoto,
  inspiredHeading: text(120),
  inspired: z
    .array(
      z.object({
        label: text(60),
        title: text(80),
        body: text(300),
        link: optional(link),
        photo: maybePhoto,
      }),
    )
    .min(1)
    .max(6),
  yearHeading: text(120),
  yearHighlights: z
    .array(
      z.object({
        label: text(60),
        title: text(80),
        body: text(150),
        photo: maybePhoto,
      }),
    )
    .max(8),
  joinHeading: text(120),
  joinBody: text(300),
  crowd: optional(z.array(photo).max(16)),
});

export const workWithUsSchema = z.object({
  heading: text(120),
  intro: text(300),
  introLink: link,
  photo: maybePhoto,
  offersHeading: text(120),
  offers: z
    .array(
      z.object({
        title: text(80),
        audience: text(80),
        lead: text(150),
        body: text(300),
      }),
    )
    .min(1)
    .max(6),
  stepsHeading: text(120),
  steps: z
    .array(z.object({ title: text(80), body: text(200) }))
    .min(1)
    .max(5),
  closingHeading: text(120),
  closingLink: link,
});

export const aboutPageSchema = z.object({
  heading: text(120),
  intro: text(300),
  photo: maybePhoto,
  storyHeading: text(120),
  story: z
    .array(z.object({ title: text(80), body: text(300), photo: maybePhoto }))
    .min(1)
    .max(6),
  beliefsHeading: text(120),
  beliefs: z
    .array(z.object({ title: text(80), body: text(200) }))
    .min(1)
    .max(6),
  founderHeading: text(120),
  founderBody: text(1200),
  founderName: text(100),
  founderPhoto: maybePhoto,
  founderLink: link,
  closingHeading: text(120),
  closingLink: link,
});

export const homeAssistantPageSchema = z.object({
  heading: text(120),
  intro: text(300),
  photo: maybePhoto,
  examplesHeading: text(120),
  examples: z
    .array(z.object({ title: text(80), body: text(200) }))
    .min(1)
    .max(6),
  // The page and form count these, so adding or removing one changes both.
  sessions: z
    .array(z.object({ date: z.iso.date(), title: text(80), body: text(200) }))
    .min(1)
    .max(8)
    .transform((all) => all.toSorted((a, b) => a.date.localeCompare(b.date)))
    .refine((all) => new Set(all.map(({ date }) => date)).size === all.length),
  sessionsTime: text(40),
  sessionsNote: text(300),
  kitHeading: text(120),
  kitIntro: text(300),
  kitPrice: text(40),
  kit: z
    .array(z.object({ title: text(120), price: text(20) }))
    .min(1)
    .max(8),
  kitNote: text(300),
  kitPhoto: maybePhoto,
  interestHeading: text(120),
  interestIntro: text(300),
  interestNote: text(300),
});

export const talkSchema = z.object({
  id: text(150),
  speaker: text(100),
  speakerUrl: optional(httpsUrl),
  title: text(150),
  event: text(100),
  city: text(80),
  date: z.iso.date(),
  photo: maybePhoto,
  aboutLabel: z.enum(["building", "built", "idea"]),
  projectName: optional(text(80)),
  projectUrl: optional(httpsUrl),
  about: text(160),
  recordingUrl: optional(httpsUrl),
});

export type Photo = z.output<typeof photo>;
export type SiteLink = z.output<typeof link>;
export type NewHomepage = z.output<typeof newHomepageSchema>;
export type WorkWithUs = z.output<typeof workWithUsSchema>;
export type AboutPage = z.output<typeof aboutPageSchema>;
export type HomeAssistantPage = z.output<typeof homeAssistantPageSchema>;
export type Talk = z.output<typeof talkSchema>;

/**
 * Each page stands alone: a missing or unfinished page uses the approved words,
 * and one unfinished talk never hides the others.
 */
export function normalizeNewSite(value: unknown) {
  const data = z
    .object({
      home: z.unknown().optional(),
      work: z.unknown().optional(),
      about: z.unknown().optional(),
      build: z.unknown().optional(),
      talks: z.array(z.unknown()).nullish(),
    })
    .parse(value);
  const home = newHomepageSchema.safeParse(data.home);
  const work = workWithUsSchema.safeParse(data.work);
  const about = aboutPageSchema.safeParse(data.about);
  const build = homeAssistantPageSchema.safeParse(data.build);
  const talks = (data.talks ?? []).map((talk) => talkSchema.safeParse(talk));
  return {
    home: home.success ? home.data : defaultNewHomepage,
    work: work.success ? work.data : defaultWorkWithUs,
    about: about.success ? about.data : defaultAboutPage,
    build: build.success ? build.data : defaultHomeAssistantPage,
    talks: talks.flatMap((talk) => (talk.success ? [talk.data] : [])),
    unfinished: [
      ...(data.home && !home.success ? ["New homepage"] : []),
      ...(data.work && !work.success ? ["Work with us"] : []),
      ...(data.about && !about.success ? ["About"] : []),
      ...(data.build && !build.success ? ["Home assistant build"] : []),
      ...(talks.some((talk) => !talk.success) ? ["a talk"] : []),
    ],
  };
}

/** “Ideas worth building, London, September”, without saying the city twice. */
export function talkEvent({ event, city, date }: Talk) {
  const month = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
  return [event, ...(event.includes(city) ? [] : [city]), month].join(", ");
}
