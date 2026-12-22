"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { PROTOTYPE_TOOLS } from "@/config/prototype";
import { useFormCheck } from "@/hooks/useFormCheck";
import { brokerLogInRules, text } from "@/lib/validation";
import { Field } from "./Field";
import { FormSummary } from "./FormMessages";
import { PasswordField } from "./PasswordField";

interface LogInFormProps {
  idPrefix: string;
  className: string;
  onLogIn: (email?: string) => void;
  /** Shows "Keep me logged in" (Broker Portal page only). */
  remember?: boolean;
  heading?: ReactNode;
  /** The line under the buttons. */
  children?: ReactNode;
}

/**
 * Broker log-in form, used on the Broker Portal page and in the access pop-up.
 * PROTOTYPE: any email and password work. "Forgot Password?" only shows a note.
 */
export function LogInForm({ idPrefix, className, onLogIn, remember, heading, children }: LogInFormProps) {
  const { errors, summary, check, clearFixed } = useFormCheck(brokerLogInRules);
  const [forgot, setForgot] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = check(event.currentTarget);
    if (data) onLogIn(text(data, "email"));
  }

  return (
    <form className={className} noValidate onSubmit={submit} onInput={clearFixed}>
      {heading}
      <FormSummary>{summary}</FormSummary>
      <Field
        id={`${idPrefix}-login-email`}
        name="email"
        label="Email"
        type="email"
        autoComplete="username"
        aria-required
        error={errors.email}
      />
      <PasswordField id={`${idPrefix}-login-password`} error={errors.password} />
      <div className="auth-row">
        {remember ? (
          <div className="check">
            <input id={`${idPrefix}-remember`} name="remember" type="checkbox" />
            <label htmlFor={`${idPrefix}-remember`}>Keep me logged in</label>
          </div>
        ) : (
          <span />
        )}
        <button className="link-btn" type="button" onClick={() => setForgot(true)}>
          Forgot Password?
        </button>
      </div>
      <div className="note" role="status" hidden={!forgot}>
        {forgot &&
          "Password reset is not connected in this prototype. Brokers would receive a reset link by email."}
      </div>
      <button className="btn btn--primary" type="submit">
        Log In
      </button>
      {PROTOTYPE_TOOLS && (
        <button className="btn btn--secondary btn--proto" type="button" onClick={() => onLogIn()}>
          Sample Broker · Prototype Only
        </button>
      )}
      {children}
    </form>
  );
}
