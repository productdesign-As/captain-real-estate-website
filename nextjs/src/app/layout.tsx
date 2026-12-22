import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ToastProvider } from "@/components/ui/Toast";
import { DEFAULT_HOME_HERO } from "@/config/prototype";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/pages.css";

const geist = localFont({ src: "../fonts/geist.woff2", weight: "100 900", variable: "--font-geist" });
const caslon = localFont({
  src: "../fonts/libre-caslon-text.woff2",
  weight: "400",
  variable: "--font-caslon",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Captain Real Estate", template: "%s · Captain Real Estate" },
  description:
    "Captain Real Estate is a specialized pre-construction sales and marketing brokerage working with builders and developers to bring new residential communities to market.",
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#0A0A0B" };

/*
 * Runs before the page paints:
 * - marks that scripts are available, so blocks waiting to be revealed only hide when something can reveal them;
 * - on a refresh of the homepage, stops the browser from returning to the last scroll position (it opens at the top).
 */
const boot = `document.documentElement.classList.add("js");try{if(location.pathname==="/"&&performance.getEntriesByType("navigation")[0].type==="reload")history.scrollRestoration="manual"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      className={`${geist.variable} ${caslon.variable}`}
      data-hero={DEFAULT_HOME_HERO}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body id="top">
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <a className="skip" href="#main">
          Skip To Content
        </a>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
