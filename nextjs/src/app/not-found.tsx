import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BackgroundGlow } from "@/components/motion/BackgroundGlow";

/** NOT DESIGNED YET: the prototype has no 404 page. Built from existing styles until one is designed. */
export default function NotFound() {
  return (
    <>
      <BackgroundGlow />
      <SiteHeader />
      <main id="main">
        <div className="wrap page-top legal-head">
          <span className="label">Page Not Found</span>
          <h1 className="serif">This Page Is Not Available.</h1>
          <p>The address may have changed. Go back to the homepage to find what you need.</p>
          <div>
            <Link className="btn btn--primary" href="/">
              Go to the Homepage
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
