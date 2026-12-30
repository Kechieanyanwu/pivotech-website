import { z } from "zod";

const answer = (max: number, missing: string) =>
  z
    .string()
    .trim()
    .min(1, missing)
    .max(max, `Please keep this under ${max} characters`);
const name = answer(120, "Add your name so we know what to call you");
const email = answer(200, "Add your email so we can write back").pipe(
  z.email("Check your email address, it doesn’t look quite right"),
);

const optionalAnswer = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters`);
const linkedin = z
  .string()
  .trim()
  .max(300, "Please keep this under 300 characters")
  .transform((value) =>
    value && !/^https?:\/\//i.test(value) ? `https://${value}` : value,
  )
  .refine(
    (value) => !value || /^https?:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(value),
    "Paste the full link to your LinkedIn profile, or leave this empty",
  );

export const joinSchema = z.object({
  name,
  email,
  linkedin,
  building: answer(2000, "Tell us a little about what you’ve been up to"),
  skills: answer(2000, "Tell us what you do, in a few words"),
});

export const talkOfferSchema = z.object({
  name,
  email,
  linkedin,
  location: answer(120, "Tell us where you’re based, for example London or Lagos"),
  sharing: answer(3000, "Tell us a little about what you’d share"),
  why: answer(3000, "Tell us why it matters to you, in a sentence or two"),
  visuals: optionalAnswer(300),
});

export const FIELD_NOTE_THEMES = {
  relationships: "Technology that brings us together in real life",
  money: "Money and fintech",
  home: "Home assistants and hardware",
  other: "Something else",
};
export const fieldNoteSchema = z.object({
  name,
  email,
  theme: z.enum(
    Object.keys(FIELD_NOTE_THEMES) as (keyof typeof FIELD_NOTE_THEMES)[],
    "Choose the closest one",
  ),
  note: answer(3000, "Tell us a little about what you’re finding"),
  link: optionalAnswer(500),
});

export const enquirySchema = z.object({
  name,
  email,
  build: answer(3000, "Tell us a little about what you’d like to build"),
});

export type FormState = {
  status: "idle" | "sent" | "error";
  message: string;
  errors: Record<string, string>;
  values: Record<string, string>;
};
export const emptyForm: FormState = {
  status: "idle",
  message: "",
  errors: {},
  values: {},
};

export function readForm<T extends z.ZodObject>(schema: T, form: FormData) {
  const values = Object.fromEntries(
    Object.keys(schema.shape).map((key) => {
      const value = form.get(key);
      return [key, typeof value === "string" ? value : ""];
    }),
  );
  const result = schema.safeParse(values);
  if (result.success)
    return { ok: true as const, values, data: result.data as z.output<T> };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues)
    errors[String(issue.path[0])] ??= issue.message;
  return { ok: false as const, values, errors };
}
