import Link from "next/link";
import { OfficeAddress, PhoneAndEmail } from "@/components/ui/ContactItems";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { SectionLink } from "@/components/ui/SectionLink";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer-top">
          <SectionLink
            section="top"
            className="logo footer-logo"
            aria-label="Captain Real Estate, back to top"
          >
            <Logo />
          </SectionLink>
          <ul className="footer-social" aria-label="Follow Captain Real Estate">
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener"
                aria-label="Instagram (opens in a new tab)"
              >
                <Icon name="instagram" size={20} />
              </a>
            </li>
            <li>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener"
                aria-label="Facebook (opens in a new tab)"
              >
                <Icon name="facebook" size={20} />
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-main">
          <div className="footer-office">
            <h2 className="footer-org">{site.legalName}</h2>
            <div className="ci footer-addr-item">
              <OfficeAddress className="footer-addr" />
            </div>
          </div>
          <ul className="footer-contact">
            <PhoneAndEmail />
          </ul>
          <div className="footer-signin">
            <span className="label">Log In</span>
            <ul>
              <li>
                <Link href="/broker-portal">
                  <Icon name="lock" size={18} className="ico" />
                  Broker Portal
                </Link>
              </li>
              <li>
                <Link href="/admin">
                  <Icon name="admin_panel_settings" size={18} className="ico" />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>
            © 2026 Captain Real Estate. Brampton, Ontario. All illustrations are artist&apos;s impressions.
          </span>
          <nav className="footer-legal" aria-label="Legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
