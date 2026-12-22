import { site } from "@/config/site";
import { Icon } from "./Icon";

/** Phone and email as list items. Goes inside a <ul>. */
export function PhoneAndEmail() {
  return (
    <>
      <li className="ci">
        <Icon name="call" size={16} className="ico ico--phone" />
        <span className="label">Phone</span>
        <a href={site.phone.href}>{site.phone.label}</a>
      </li>
      <li className="ci">
        <Icon name="mail" size={16} className="ico ico--mail" />
        <span className="label">Email</span>
        <a href={site.email.href}>{site.email.label}</a>
      </li>
    </>
  );
}

/** The office address, linked to the map. Goes inside an element with the class "ci". */
export function OfficeAddress({ className }: { className?: string }) {
  return (
    <>
      <Icon name="location_on" size={16} className="ico ico--pin" />
      <span className="label">Office</span>
      <a className={className} href={site.address.mapUrl}>
        {site.address.line1}
        <br />
        {site.address.line2}
      </a>
    </>
  );
}
