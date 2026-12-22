import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BackgroundGlow } from "@/components/motion/BackgroundGlow";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BackgroundGlow />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
