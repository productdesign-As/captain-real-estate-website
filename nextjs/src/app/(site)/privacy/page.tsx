import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Captain Real Estate collects, uses and protects the information you share with us.",
};

/* DRAFT: plain-language summaries. Replace with the approved legal wording before launch. */
const sections: LegalSection[] = [
  {
    id: "our-commitment",
    title: "Our Commitment",
    body: (
      <p>
        Captain Real Estate does not sell, rent, lease or share the personal information of its customers with
        third parties, unless the law requires it or you have given your consent.
      </p>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <p>
        We collect the information you choose to give us on this website, for example when you send an enquiry
        or register for a project. By submitting it, you consent to us using it to provide the services you
        asked for.
      </p>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How We Use It",
    body: (
      <>
        <p>
          Your information is used only within Captain Real Estate. Beyond replying to you, we use it mainly
          to send newsletters and notices, and only to people who have opted in to receive them.
        </p>
        <p>
          On this website, consent to marketing is always a separate, optional choice from your enquiry or
          registration.
        </p>
      </>
    ),
  },
  {
    id: "how-we-protect-it",
    title: "How We Protect It",
    body: (
      <p>
        Information is kept on password-protected servers, and access is limited. Contractors who help us,
        such as email and graphic design providers, receive only the information they need for their work, may
        not use it for anything else and must keep it confidential.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your Choices",
    body: (
      <>
        <p>
          You can review, correct or remove your information by writing to us at{" "}
          <a href={site.address.mapUrl}>2510 Countryside Dr., Unit 5, Brampton, ON L6R 3T4</a>.
        </p>
        <p>
          To withdraw your consent, unsubscribe or ask a question about privacy, email{" "}
          <a href={site.email.href}>{site.email.label}</a> or call{" "}
          <a href={site.phone.href}>{site.phone.label}</a>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How Captain Real Estate collects, uses and protects the information you share with us."
      note="Draft layout. Each section summarises Captain's current privacy policy on captainrealestate.ca in plain language. Paste the approved legal wording before launch. Last updated: to be confirmed."
      sections={sections}
    />
  );
}
