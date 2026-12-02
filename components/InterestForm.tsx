"use client";

import { useState, type FormEvent } from "react";

type Props = { initialInterest: "strategy" | "growth" | "" };

const emptyState = { name: "", email: "", profile: "", location: "", interest: "", about: "", ownership: "", motivation: "", contribution: "", availability: "", website: "" };

export default function InterestForm({ initialInterest }: Props) {
  const [form, setForm] = useState({ ...emptyState, interest: initialInterest });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const update = (field: keyof typeof emptyState, value: string) => setForm((previous) => ({ ...previous, [field]: value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/team-interest", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn’t send your response. Please try again.");
      setStatus("success");
      setMessage("Thanks for sharing your interest. We’ll be in touch.");
      setForm({ ...emptyState, interest: initialInterest });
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
        <label className={fieldClass}>Full name <span aria-hidden="true">*</span><input required maxLength={120} autoComplete="name" value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
        <label className={fieldClass}>Email address <span aria-hidden="true">*</span><input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}>LinkedIn, personal website or portfolio <span className="join-optional">(optional)</span><input type="url" maxLength={500} autoComplete="url" placeholder="https://" value={form.profile} onChange={(event) => update("profile", event.target.value)} /></label>
        <label className={fieldClass}>Current location <span className="join-optional">(optional)</span><input maxLength={100} autoComplete="address-level2" placeholder="City or region" value={form.location} onChange={(event) => update("location", event.target.value)} /></label>
        <label className={fieldClass}>Area you’re interested in <span aria-hidden="true">*</span><select required value={form.interest} onChange={(event) => update("interest", event.target.value)}><option value="">Choose an area</option><option value="strategy">Strategy &amp; Ecosystem Development</option><option value="growth">Growth &amp; Community</option><option value="both">Both areas</option><option value="other">Another way to contribute</option></select></label>
        <label className={`${fieldClass} join-form__wide`}>Tell us a little about yourself and what you’re doing now <span aria-hidden="true">*</span><textarea required maxLength={2400} rows={4} value={form.about} onChange={(event) => update("about", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}>Tell us about something you’ve built, created, led or taken ownership of. What was your contribution? <span aria-hidden="true">*</span><textarea required maxLength={2400} rows={4} value={form.ownership} onChange={(event) => update("ownership", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}>What interests you about Pivotech, and what would you love to explore or create here? <span aria-hidden="true">*</span><textarea required maxLength={2400} rows={4} value={form.motivation} onChange={(event) => update("motivation", event.target.value)} /></label>
        <label className={`${fieldClass} join-form__wide`}>What does your availability look like at the moment? <span className="join-optional">(optional)</span><textarea maxLength={1000} rows={3} placeholder="We haven’t set a fixed time commitment." value={form.availability} onChange={(event) => update("availability", event.target.value)} /></label>
        <div className="join-honeypot" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} /></label></div>
      </div>
      <p id="interest-privacy" className="join-form__privacy">We’ll use your answers to consider how we might build together and to contact you about your expression of interest. Please share only information you’re comfortable sending.</p>
      <button className="join-button join-button--primary join-form__submit" disabled={status === "sending"} type="submit">{status === "sending" ? "Sending…" : "Send your interest"} <span aria-hidden="true">→</span></button>
      <p id="interest-status" className={`join-form__status join-form__status--${status}`} role="status" aria-live="polite">{message}</p>
    </form>
  );
}
