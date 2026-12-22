"use client";

import { useState, type FormEvent } from "react";
import { MetalOutline } from "@/components/motion/MetalOutline";
import { useFormCheck } from "@/hooks/useFormCheck";
import { useReveal } from "@/hooks/useReveal";
import { sendContactInquiry, toContactInquiry } from "@/lib/services";
import { contactRules } from "@/lib/validation";
import { ConsentCheck } from "./ConsentCheck";
import { Field, FieldShell } from "./Field";
import { FormDone, FormSummary } from "./FormMessages";

const interests = ["Pre-Construction Sales & Marketing", "Land Acquisition", "Land Sales", "Other"];

export function ContactForm() {
  const ref = useReveal<HTMLFormElement>();
  const { errors, summary, setSummary, check, clearFixed } = useFormCheck(
    contactRules,
    " before you can send this",
  );
  const [done, setDone] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setDone("");
    const data = check(form);
    if (!data || sending) return;
    setSending(true);
    const result = await sendContactInquiry(toContactInquiry(data));
    setSending(false);
    if (!result.ok) return setSummary(result.message);
    setDone(result.message);
    form.reset();
  }

  return (
    <form ref={ref} className="form rv" id="contact-form" noValidate onSubmit={submit} onInput={clearFixed}>
      <FormSummary>{summary}</FormSummary>
      <div className="form-row">
        <Field
          id="f-first"
          name="first"
          label="First Name"
          autoComplete="given-name"
          required
          error={errors.first}
        />
        <Field
          id="f-last"
          name="last"
          label="Last Name"
          autoComplete="family-name"
          required
          error={errors.last}
        />
      </div>
      <Field id="f-company" name="company" label="Company" autoComplete="organization" />
      <div className="form-row">
        <Field
          id="f-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
        <Field id="f-phone" name="phone" label="Phone" type="tel" autoComplete="tel" />
      </div>
      <FieldShell id="f-interest" label="I'm Interested In">
        <select id="f-interest" name="interest" defaultValue="">
          <option value="">Select One</option>
          {interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
      </FieldShell>
      <FieldShell id="f-project" label="Tell Us About Your Project">
        <textarea id="f-project" name="project" rows={4} />
      </FieldShell>
      <ConsentCheck id="f-consent" error={errors.consent} />
      <div className="form-actions">
        <button className="metal-btn metal-btn--lg" type="submit">
          <MetalOutline />
          <span className="mb-label">Contact Us Today</span>
        </button>
      </div>
      <FormDone>{done}</FormDone>
    </form>
  );
}
