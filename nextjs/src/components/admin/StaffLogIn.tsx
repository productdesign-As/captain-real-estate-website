"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { Field } from "@/components/forms/Field";
import { FormSummary } from "@/components/forms/FormMessages";
import { PasswordField } from "@/components/forms/PasswordField";
import { Reveal } from "@/components/motion/Reveal";
import { PROTOTYPE_TOOLS } from "@/config/prototype";
import { useFormCheck } from "@/hooks/useFormCheck";
import { useReveal } from "@/hooks/useReveal";
import { logInStaff } from "@/lib/admin-session";
import { staffLogInRules } from "@/lib/validation";

const included = [
  "Add and edit projects",
  "Brochures, price sheets and floorplans",
  "Hero image and gallery",
  "Starting price",
  "Publish or keep as draft",
];

export function StaffLogIn() {
  const router = useRouter();
  const ref = useReveal<HTMLFormElement>();
  const { errors, summary, check, clearFixed } = useFormCheck(staffLogInRules);

  function open() {
    logInStaff();
    router.push("/admin/projects");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (check(event.currentTarget)) open();
  }

  return (
    <section className="wrap auth" aria-labelledby="auth-h">
      <Reveal className="auth-copy">
        <span className="label">Project Admin</span>
        <h1 className="serif" id="auth-h">
          Manage Every Project Page.
        </h1>
        <p className="lead">
          For Captain staff. Add new project listings, keep details current and post the documents buyers ask
          for.
        </p>
        <ul className="inc" aria-label="In the admin">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
      <form ref={ref} className="form auth-card rv" noValidate onSubmit={submit} onInput={clearFixed}>
        <h2 className="serif">Staff Log In</h2>
        <FormSummary>{summary}</FormSummary>
        <Field
          id="staff-email"
          name="email"
          label="Email"
          type="email"
          autoComplete="username"
          aria-required
          error={errors.email}
        />
        <PasswordField id="staff-password" error={errors.password} />
        <button className="btn btn--primary" type="submit">
          Log In
        </button>
        {PROTOTYPE_TOOLS && (
          <button className="btn btn--secondary btn--proto" type="button" onClick={open}>
            Sample Admin · Prototype Only
          </button>
        )}
      </form>
    </section>
  );
}
