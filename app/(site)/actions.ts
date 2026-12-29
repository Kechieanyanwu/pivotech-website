"use server";

import {
  emptyForm,
  enquirySchema,
  joinSchema,
  readForm,
  type FormState,
} from "@/lib/website-forms";
import { appendWebsiteResponse } from "@/lib/member-admin/sheets";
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
