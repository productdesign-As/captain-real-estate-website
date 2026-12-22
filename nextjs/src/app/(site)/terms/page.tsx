import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use the Captain Real Estate website.",
};

/* DRAFT: plain-language summaries. Replace with the approved legal wording before launch. */
const sections: LegalSection[] = [
  {
    id: "accepting-these-terms",
    title: "Accepting These Terms",
    body: <p>By using this website, you accept these terms.</p>,
  },
  {
    id: "ownership-of-content",
    title: "Ownership of Content",
    body: (
      <p>
        Everything on this website belongs to Captain Real Estate or its licensors. Copying, framing or
        posting it elsewhere needs written permission, though you may print parts of it for your own use when
        buying a home.
      </p>
    ),
  },
  {
    id: "information-you-share",
    title: "Information You Share",
    body: (
      <p>
        Information you send through the website is not treated as confidential, and Captain Real Estate may
        use it broadly, including for marketing. Personal information is handled as described in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: <p>The website uses cookies and similar technologies to personalize what you see.</p>,
  },
  {
    id: "equal-housing",
    title: "Equal Housing",
    body: <p>Captain Real Estate provides housing without discrimination on any ground protected by law.</p>,
  },
  {
    id: "project-and-listing-information",
    title: "Project and Listing Information",
    body: (
      <p>
        Prices, features, availability and images can change without notice. Images and floorplans are
        approximate, and base prices do not include options. Nothing on this website is legal, accounting or
        tax advice.
      </p>
    ),
  },
  {
    id: "copyright-concerns",
    title: "Copyright Concerns",
    body: (
      <p>
        Notices about possible copyright infringement can be sent to Captain Real Estate at 2510 Countryside
        Dr., Unit 5, Brampton, ON L6R 3T4.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This website is not directed at children under 13, and Captain Real Estate does not knowingly collect
        their information.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: (
      <p>
        These terms are governed by the laws of Ontario, and the courts of Ontario have exclusive
        jurisdiction. Any claim must be brought within one year of when it arises.
      </p>
    ),
  },
  {
    id: "ending-these-terms",
    title: "Ending These Terms",
    body: (
      <p>
        These terms remain in force until Captain Real Estate ends them. Disclaimers, waivers and limits of
        liability continue after that.
      </p>
    ),
  },
  {
    id: "where-these-terms-apply",
    title: "Where These Terms Apply",
    body: (
      <p>
        Products and services may not be available everywhere. Nothing on this website is an offer where
        Captain Real Estate does not do business or where an offer is not allowed.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms that apply when you use the Captain Real Estate website."
      note="Draft layout. Each section summarises Captain's current terms and conditions on captainrealestate.ca in plain language. Paste the approved legal wording before launch. Last updated: to be confirmed."
      sections={sections}
    />
  );
}
