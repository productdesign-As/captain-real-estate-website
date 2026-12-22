"use client";

import { useState, type FormEvent } from "react";
import type { Rule } from "@/lib/validation";

type Errors = Record<string, string>;

/**
 * Checks a form when it is submitted: a message under each field, a summary above the form, and focus on the first
 * problem. A message clears as soon as its field is right. `ending` finishes the summary sentence.
 */
export function useFormCheck(rules: Rule[], ending = "") {
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState("");

  function clearFixed(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name;
    if (!errors[field]) return;
    const data = new FormData(event.currentTarget);
    const fixed = rules.filter((rule) => rule.field === field).every((rule) => rule.test(data));
    if (fixed) setErrors((current) => ({ ...current, [field]: "" }));
  }

  /** Returns the form's data when every field passes, otherwise null. */
  function check(form: HTMLFormElement): FormData | null {
    const data = new FormData(form);
    const failed = rules.filter((rule) => !rule.test(data));
    setErrors(Object.fromEntries(failed.map((rule) => [rule.field, rule.message])));
    if (!failed.length) {
      setSummary("");
      return data;
    }
    setSummary(
      failed.length === 1
        ? `One field needs attention${ending}.`
        : `${failed.length} fields need attention${ending}.`,
    );
    const first = form.elements.namedItem(failed[0].field);
    const element = first instanceof RadioNodeList ? first[0] : first;
    if (element instanceof HTMLElement) element.focus();
    return null;
  }

  return { errors, summary, setSummary, check, clearFixed };
}
