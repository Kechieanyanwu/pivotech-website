"use server";

import {
  BUILD_SETUP,
  buildInterestSchema,
  BUYING_KIT,
  emptyForm,
  enquirySchema,
  FIELD_NOTE_THEMES,
  fieldNoteSchema,
  HARDWARE_EXPERIENCE,
  joinSchema,
  readForm,
  talkOfferSchema,
  type FormState,
} from "@/lib/website-forms";
import { appendWebsiteResponse, TALK_QUESTIONS } from "@/lib/member-admin/sheets";
import { sessionCount, shortDate } from "@/lib/build-dates";
import { getNewSite } from "@/lib/sanity/new-site-content";
import { CONVERSATIONS_LINK } from "@/app/config";

const sent = (message: string): FormState => ({
  ...emptyForm,
  status: "sent",
  message,
});

async function save(
  tab: Parameters<typeof appendWebsiteResponse>[0],
  answers: Record<string, string>,
  values: Record<string, string>,
  thanks: string,
): Promise<FormState> {
  // Previews share the live spreadsheet's settings, so never write from one.
  if (process.env.VERCEL_ENV === "preview")
    return sent("This is a preview of the site, so nothing was sent.");
  try {
    await appendWebsiteResponse(tab, answers);
    return sent(thanks);
  } catch {
    // Never log what someone wrote.
    console.error(`A “${tab}” form could not be saved.`);
    return {
      status: "error",
      message: `Sorry, that didn’t go through. Your answers are still here, so please try again. You can also find us at ${CONVERSATIONS_LINK}`,
      errors: {},
      values,
    };
  }
}

const fix = (
  values: Record<string, string>,
  errors: Record<string, string>,
): FormState => ({
  status: "error",
  message: "Nearly there. Please check the answers marked above.",
  errors,
  values,
});

export async function joinPivotech(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const thanks = "Thank you! We’ll read this properly and be in touch.";
  if (form.get("website")) return sent(thanks); // Only bots see this field.
  const result = readForm(joinSchema, form);
  if (!result.ok) return fix(result.values, result.errors);
  const { name, email, linkedin, building, skills } = result.data;
  return save(
    "Website: join us",
    {
      Name: name,
      Email: email,
      LinkedIn: linkedin,
      "Building, learning or geeking out over": building,
      "What they do and are good at": skills,
    },
    result.values,
    thanks,
  );
}

export async function offerTalk(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const thanks = "Thank you! We’ll read this properly and be in touch about your talk.";
  if (form.get("website")) return sent(thanks); // Only bots see this field.
  const result = readForm(talkOfferSchema, form);
  if (!result.ok) return fix(result.values, result.errors);
  const { data } = result;
  return save(
    "Website: give a talk",
    {
      [TALK_QUESTIONS.name]: data.name,
      [TALK_QUESTIONS.email]: data.email,
      [TALK_QUESTIONS.linkedin]: data.linkedin,
      [TALK_QUESTIONS.location]: data.location,
      [TALK_QUESTIONS.sharing]: data.sharing,
      [TALK_QUESTIONS.why]: data.why,
      [TALK_QUESTIONS.visuals]: data.visuals,
    },
    result.values,
    thanks,
  );
}

export async function shareFieldNote(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const thanks = "Thank you! We’ll read your note properly and be in touch.";
  if (form.get("website")) return sent(thanks); // Only bots see this field.
  const result = readForm(fieldNoteSchema, form);
  if (!result.ok) return fix(result.values, result.errors);
  const { name, email, theme, note, link } = result.data;
  return save(
    "Website: field notes",
    {
      Name: name,
      Email: email,
      Theme: FIELD_NOTE_THEMES[theme],
      "What they’re researching, building or noticing": note,
      Link: link,
    },
    result.values,
    thanks,
  );
}

export async function startConversation(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const thanks = "Thank you! We’ll read this properly and be in touch.";
  if (form.get("website")) return sent(thanks); // Only bots see this field.
  const result = readForm(enquirySchema, form);
  if (!result.ok) return fix(result.values, result.errors);
  const { name, email, build } = result.data;
  return save(
    "Website: work with us",
    { Name: name, Email: email, "What they would like to build": build },
    result.values,
    thanks,
  );
}

export async function joinTheBuild(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const thanks =
    "Thank you, we’ve got it. We’ll write to you when dates and places are confirmed.";
  if (form.get("website")) return sent(thanks); // Only bots see this field.
  const result = readForm(buildInterestSchema, form);
  if (!result.ok) return fix(result.values, result.errors);
  const { data } = result;
  // The dates can change, so each answer keeps the ones that were on offer.
  const offered = (await getNewSite()).build.sessions.map(({ date }) => date);
  const dates = offered.filter((date) => data.dates.includes(date));
  if (data.commit === "some" && dates.length === 0)
    return fix(result.values, { dates: "Tick the ones you could make" });
  return save(
    "Website: home assistant build",
    {
      Name: data.name,
      Email: data.email,
      "Hardware experience": HARDWARE_EXPERIENCE[data.experience],
      "What they have already": data.have.map((item) => BUILD_SETUP[item]).join("; "),
      "Their setup": data.setup,
      "Buying the hardware": BUYING_KIT[data.buying],
      "Can they commit to every session": {
        all: `Yes, all ${sessionCount(offered.length)}`,
        some: "Not all of them",
        unsure: "Not sure yet",
      }[data.commit],
      "Dates they could make": (data.commit === "all" ? offered : data.commit === "some" ? dates : [])
        .map(shortDate)
        .join(", "),
      "Dates offered when they answered": offered.map(shortDate).join(", "),
      "What they would want theirs to do": data.want,
    },
    result.values,
    thanks,
  );
}
