"use client";

import { useActionState, useEffect, useId, useRef } from "react";
import { emptyForm, type FormState } from "@/lib/website-forms";
import {
  joinPivotech,
  offerTalk,
  shareFieldNote,
  startConversation,
} from "@/app/(site)/actions";
import { FIELD_NOTE_THEMES } from "@/lib/website-forms";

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
          <fieldset className="field choices" aria-describedby={state.errors.theme && "theme-error"}>
            <legend>What is it about?</legend>
            {Object.entries(FIELD_NOTE_THEMES).map(([value, label]) => (
              <label key={value}>
                <input type="radio" name="theme" value={value} defaultChecked={state.values.theme === value} data-invalid={Boolean(state.errors.theme)} />
                {label}
              </label>
            ))}
            {state.errors.theme && (
              <p className="field-error" id="theme-error">{state.errors.theme}</p>
            )}
          </fieldset>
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
