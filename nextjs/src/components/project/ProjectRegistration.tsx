"use client";

import { useState, type FormEvent } from "react";
import { FormDone, FormSummary } from "@/components/forms/FormMessages";
import { RegistrationFields } from "@/components/forms/RegistrationFields";
import { MetalOutline } from "@/components/motion/MetalOutline";
import { Reveal } from "@/components/motion/Reveal";
import { PhoneAndEmail } from "@/components/ui/ContactItems";
import { statusLabels } from "@/content/projects";
import { useFormCheck } from "@/hooks/useFormCheck";
import { useReveal } from "@/hooks/useReveal";
import { registerForProject, toProjectRegistration } from "@/lib/services";
import { registrationRules } from "@/lib/validation";
import { useProjectAccess } from "./ProjectAccess";

/** Registration for projects that are selling now or coming soon. Sending it opens the project's documents. */
export function ProjectRegistration() {
  const { project, isOpen, unlock } = useProjectAccess();
  const ref = useReveal<HTMLFormElement>();
  const { errors, summary, setSummary, check, clearFixed } = useFormCheck(registrationRules);
  const [done, setDone] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setDone("");
    const data = check(form);
    if (!data || sending) return;
    setSending(true);
    const result = await registerForProject(toProjectRegistration(project.slug, data), project.name);
    setSending(false);
    if (!result.ok) return setSummary(result.message);
    setDone(
      isOpen
        ? result.message
        : `${result.message} To show the flow, the project documents above are now unlocked.`,
    );
    unlock();
    form.reset();
  }

  return (
    <section className="sec" id="register" aria-labelledby="reg-h">
      <div className="wrap reg">
        <Reveal className="reg-copy">
          <span className="label">{statusLabels[project.status]}</span>
          <h2 className="serif" id="reg-h">
            Register For Project Details
          </h2>
          <p>
            Whether you&apos;re a broker seeking project information or a purchaser exploring your next home,
            register below and our team will connect with you to help you take the next step.
          </p>
          <ul className="contact-list reg-contact">
            <PhoneAndEmail />
          </ul>
        </Reveal>
        <form ref={ref} className="form rv" noValidate onSubmit={submit} onInput={clearFixed}>
          <FormSummary>{summary}</FormSummary>
          <RegistrationFields prefix="r" errors={errors} />
          <div className="form-actions">
            <button className="metal-btn metal-btn--lg" type="submit">
              <MetalOutline />
              <span className="mb-label">
                {project.status === "soon" ? "Register for Updates" : "Register Now"}
              </span>
            </button>
          </div>
          <FormDone>{done}</FormDone>
        </form>
      </div>
    </section>
  );
}
