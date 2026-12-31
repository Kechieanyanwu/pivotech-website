"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { sessionCount, shortDate } from "@/lib/build-dates";
import {
  BUILD_SETUP,
  BUYING_KIT,
  emptyForm,
  FIELD_NOTE_THEMES,
  HARDWARE_EXPERIENCE,
  type FormState,
} from "@/lib/website-forms";
import {
  joinPivotech,
  joinTheBuild,
  offerTalk,
  shareFieldNote,
  startConversation,
} from "@/app/(site)/actions";

type FieldProps = {
  name: string;
  label: string;
  state: FormState;
  type?: string;
  autoComplete?: string;
  rows?: number;
  max: number;
  hint?: string;
  required?: boolean;
};

function Field({
  name,
  label,
  state,
  type = "text",
  autoComplete,
  rows,
  max,
  hint,
  required = true,
}: FieldProps) {
  const id = useId();
  const error = state.errors[name];
  const shared = {
    id,
    name,
    required,
    maxLength: max,
    defaultValue: state.values[name] ?? "",
    "aria-invalid": Boolean(error),
    "aria-describedby":
      [error && `${id}-error`, hint && `${id}-hint`]
        .filter(Boolean)
        .join(" ") || undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? (
        <textarea rows={rows} {...shared} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...shared} />
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
      {hint && (
        <p className="small" id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

function Choices({
  name,
  label,
  options,
  state,
  hint,
  many = false,
}: {
  name: string;
  label: string;
  options: Record<string, string>;
  state: FormState;
  hint?: string;
  many?: boolean;
}) {
  const id = useId();
  const error = state.errors[name];
  const chosen = (state.values[name] ?? "").split(", ");
  return (
    <fieldset
      className="field choices"
      aria-describedby={
        [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") ||
        undefined
      }
    >
      <legend>{label}</legend>
      {hint && <p className="small" id={`${id}-hint`}>{hint}</p>}
      {Object.entries(options).map(([value, words]) => (
        <label key={value}>
          <input type={many ? "checkbox" : "radio"} name={name} value={value} defaultChecked={chosen.includes(value)} data-invalid={Boolean(error)} />
          {words}
        </label>
      ))}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </fieldset>
  );
}

function FormShell({
  action,
  button,
  children,
}: {
  action: typeof joinPivotech;
  button: string;
  children: (state: FormState) => React.ReactNode;
}) {
  const [state, submit, pending] = useActionState(action, emptyForm);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state.status === "sent") thanks.current?.focus();
    if (state.status === "error")
      form.current
        ?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid=true]")
        ?.focus();
  }, [state]);
  if (state.status === "sent")
    return (
      <div className="panel">
        <p className="lead" ref={thanks} tabIndex={-1} role="status">
          {state.message}
        </p>
      </div>
    );
  return (
    <form className="panel" action={submit} ref={form} noValidate>
      {children(state)}
      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="form-end">
        <button className="button" disabled={pending}>
          {pending ? "Sending" : button}
        </button>
        <p role="status">{pending ? "" : state.message}</p>
      </div>
    </form>
  );
}

export function JoinForm() {
  return (
    <FormShell action={joinPivotech} button="Join us">
      {(state) => (
        <>
          <div className="field-pair">
            <Field name="name" label="Your name" autoComplete="name" max={120} state={state} />
            <Field name="email" label="Email" type="email" autoComplete="email" max={200} state={state} />
          </div>
          <Field name="linkedin" label="LinkedIn (optional)" autoComplete="url" max={300} required={false} state={state} />
          <Field name="building" label="What have you been building, learning about, or geeking out over lately?" rows={2} max={2000} state={state} />
          <Field name="skills" label="What do you do, and what are you particularly good at?" rows={2} max={2000} state={state} hint="List as many roles and skills as you like. It helps us know who’s in the room and make thoughtful connections." />
        </>
      )}
    </FormShell>
  );
}

export function TalkForm() {
  return (
    <FormShell action={offerTalk} button="Offer a talk">
      {(state) => (
        <>
          <div className="field-pair">
            <Field name="name" label="Your name" autoComplete="name" max={120} state={state} />
            <Field name="email" label="Email" type="email" autoComplete="email" max={200} state={state} />
          </div>
          <div className="field-pair">
            <Field name="location" label="Where are you based?" autoComplete="address-level2" max={120} state={state} />
            <Field name="linkedin" label="LinkedIn (optional)" autoComplete="url" max={300} required={false} state={state} />
          </div>
          <Field name="sharing" label="What would you share, and what would people take away from it?" rows={3} max={3000} state={state} />
          <Field name="why" label="Why does it matter to you?" rows={2} max={3000} state={state} />
          <Field name="visuals" label="Will you use slides or show something? (optional)" max={300} required={false} state={state} />
        </>
      )}
    </FormShell>
  );
}

export function FieldNoteForm() {
  return (
    <FormShell action={shareFieldNote} button="Share your note">
      {(state) => (
        <>
          <div className="field-pair">
            <Field name="name" label="Your name" autoComplete="name" max={120} state={state} />
            <Field name="email" label="Email" type="email" autoComplete="email" max={200} state={state} />
          </div>
          <Choices name="theme" label="What is it about?" options={FIELD_NOTE_THEMES} state={state} />
          <Field name="note" label="What are you researching, building or noticing?" rows={4} max={3000} state={state} />
          <Field name="link" label="A link we should see (optional)" max={500} required={false} state={state} />
        </>
      )}
    </FormShell>
  );
}

export function EnquiryForm() {
  return (
    <FormShell action={startConversation} button="Send">
      {(state) => (
        <>
          <div className="field-pair">
            <Field name="name" label="Your name" autoComplete="name" max={120} state={state} />
            <Field name="email" label="Email" type="email" autoComplete="email" max={200} state={state} />
          </div>
          <Field name="build" label="What would you like to build, and when do you need it?" rows={4} max={3000} state={state} />
        </>
      )}
    </FormShell>
  );
}

export function BuildInterestForm({
  dates,
  kitPrice,
}: {
  dates: string[];
  kitPrice: string;
}) {
  const count = sessionCount(dates.length);
  return (
    <FormShell action={joinTheBuild} button="Tell us you’re interested">
      {(state) => (
        <>
          <div className="field-pair">
            <Field name="name" label="Your name" autoComplete="name" max={120} state={state} />
            <Field name="email" label="Email" type="email" autoComplete="email" max={200} state={state} />
          </div>
          <Choices name="experience" label="Have you made anything with hardware before?" hint="Any answer is fine. We’ll use it to pair people up." options={HARDWARE_EXPERIENCE} state={state} />
          <Choices many name="have" label="What do you have already?" hint="Tick any that apply." options={BUILD_SETUP} state={state} />
          <Field name="setup" label="Tell us about your setup (optional)" rows={2} max={1000} required={false} state={state} hint="Which Raspberry Pi, for example, or what your home already runs on." />
          <Choices name="buying" label="Will you be buying the hardware?" hint={`The kit is ${kitPrice} and yours to keep. Please don’t buy anything yet.`} options={BUYING_KIT} state={state} />
          <div className="commit">
            <Choices name="commit" label={`Can you commit to all ${count} Saturdays?`} options={{ all: `Yes, all ${count}`, some: "Not all of them", unsure: "Not sure yet" }} state={state} />
            <Choices many name="dates" label="Which could you make?" options={Object.fromEntries(dates.map((date) => [date, shortDate(date)]))} state={state} />
          </div>
          <Field name="want" label="What would you want yours to do? (optional)" rows={3} max={2000} required={false} state={state} hint="A rough idea is fine. It helps us plan the sessions around what people want to make." />
        </>
      )}
    </FormShell>
  );
}
