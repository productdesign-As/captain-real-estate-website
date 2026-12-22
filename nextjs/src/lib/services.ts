import { site } from "@/config/site";
import { text } from "./validation";

/*
 * The one place where forms leave the page. Every function here is a stand-in: nothing is sent or stored.
 * Replace each body with a Server Action or a call to your API and keep the return shape. docs/forms.md lists the
 * fields, rules and destinations.
 */

export interface Result {
  ok: boolean;
  /** Shown to the visitor under the form. */
  message: string;
}

export interface ContactInquiry {
  first: string;
  last: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  project: string;
  consent: boolean;
}

export interface ProjectRegistration {
  projectSlug: string;
  first: string;
  last: string;
  email: string;
  phone: string;
  who: "broker" | "buyer";
  consent: boolean;
}

const reachUs = `To reach Captain now, call ${site.phone.label} or email ${site.email.label}.`;

export function toContactInquiry(data: FormData): ContactInquiry {
  return {
    first: text(data, "first"),
    last: text(data, "last"),
    company: text(data, "company"),
    email: text(data, "email"),
    phone: text(data, "phone"),
    interest: text(data, "interest"),
    project: text(data, "project"),
    consent: data.has("consent"),
  };
}

export function toProjectRegistration(projectSlug: string, data: FormData): ProjectRegistration {
  return {
    projectSlug,
    first: text(data, "first"),
    last: text(data, "last"),
    email: text(data, "email"),
    phone: text(data, "phone"),
    who: data.get("who") === "broker" ? "broker" : "buyer",
    consent: data.has("consent"),
  };
}

export async function sendContactInquiry(inquiry: ContactInquiry): Promise<Result> {
  void inquiry;
  return {
    ok: true,
    message: `Thank you. This prototype is not connected to an inbox yet, so your message was not sent. ${reachUs}`,
  };
}

export async function registerForProject(
  registration: ProjectRegistration,
  projectName: string,
): Promise<Result> {
  void registration;
  return {
    ok: true,
    message: `Thank you. This prototype is not connected yet, so your registration for ${projectName} was not sent. ${reachUs}`,
  };
}

/** Will return a short-lived download link once files exist. */
export async function requestDocument(label: string): Promise<Result> {
  return { ok: false, message: `Sample file: ${label}. Downloads are not connected in this prototype.` };
}
