"use client";

import { useState, type FormEvent } from "react";
import type { RoleId } from "@/content/core-team";

type Area = RoleId | "other";
type Props = { initialInterests: RoleId[] };

const areas: { id: Area; label: string }[] = [
  { id: "venture", label: "Innovation & Venture Building" },
  { id: "media", label: "Media & Creative Direction" },
  { id: "community", label: "Community & Experiences" },
  { id: "other", label: "Something else" },
];

const emptyText = { name: "", email: "", profile: "", about: "", curious: "", contribute: "", built: "", website: "" };
type TextField = keyof typeof emptyText;

export default function InterestForm({ initialInterests }: Props) {
  const [form, setForm] = useState(emptyText);
  const [interests, setInterests] = useState<Area[]>(initialInterests);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const update = (field: TextField, value: string) => setForm((previous) => ({ ...previous, [field]: value }));
  const toggle = (area: Area) =>
    setInterests((previous) => (previous.includes(area) ? previous.filter((item) => item !== area) : [...previous, area]));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (interests.length === 0) {
      setStatus("error");
      setMessage("Choose at least one area you’re interested in.");
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/team-interest", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, interests }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn’t send your response. Please try again.");
      setStatus("success");
      setMessage("Thank you. We’ve got your note and we’ll be in touch.");
      setForm(emptyText);
      setInterests(initialInterests);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We couldn’t send your response. Please try again.");
    }
  }

  const fieldClass = "join-field";
  return (
    <form className="join-form" onSubmit={submit} aria-describedby="interest-privacy interest-status">
      <div className="join-form__top"><span>EXPRESS YOUR INTEREST</span><span>NO CV REQUIRED</span></div>
      <div className="join-form__grid">
        <label className={fieldClass}><span className="join-field__label">Name <span aria-hidden="true">*</span></span><input required maxLength={120} autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label className={fieldClass}><span className="join-field__label">Email <span aria-hidden="true">*</span></span><input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}><span className="join-field__label">LinkedIn or portfolio <span className="join-optional">(optional)</span></span><input type="url" maxLength={500} autoComplete="url" placeholder="https://" value={form.profile} onChange={(event) => update("profile", event.target.value)} /></label>
        <fieldset className="ct-areas join-form__wide">
          <legend className="join-field__label ct-areas__legend">Area(s) of interest <span aria-hidden="true">*</span> <span className="join-optional">(choose any)</span></legend>
          <div className="ct-areas__grid">
            {areas.map((area) => (
              <label key={area.id} className={`ct-area${interests.includes(area.id) ? " ct-area--on" : ""}`}>
                <input type="checkbox" name="interests" value={area.id} checked={interests.includes(area.id)} onChange={() => toggle(area.id)} />
                <span>{area.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={`${fieldClass} join-form__wide`}><span className="join-field__label">Tell us a little about yourself <span aria-hidden="true">*</span></span><textarea required maxLength={2400} rows={3} value={form.about} onChange={(event) => update("about", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}><span className="join-field__label">What are you curious about at the moment? <span aria-hidden="true">*</span></span><textarea required maxLength={2400} rows={3} value={form.curious} onChange={(event) => update("curious", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}><span className="join-field__label">What would you love to explore, create or contribute through Pivotech? <span aria-hidden="true">*</span></span><textarea required maxLength={2400} rows={3} value={form.contribute} onChange={(event) => update("contribute", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}><span className="join-field__label">Something you’ve built, created or taken ownership of <span className="join-optional">(optional, links welcome)</span></span><textarea maxLength={2400} rows={3} value={form.built} onChange={(event) => update("built", event.target.value)} /></label>
        <div className="join-honeypot" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} /></label></div>
      </div>
      <p id="interest-privacy" className="join-form__privacy">We’ll use your answers to consider how we might build together and to contact you about your expression of interest. Please share only information you’re comfortable sending.</p>
      <button className="join-button join-button--primary join-form__submit" disabled={status === "sending"} type="submit">{status === "sending" ? "Sending…" : "Start the conversation"} <span aria-hidden="true">→</span></button>
      <p id="interest-status" className={`join-form__status join-form__status--${status}`} role="status" aria-live="polite">{message}</p>
    </form>
  );
}
