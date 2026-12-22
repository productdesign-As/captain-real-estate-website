import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminProjectsProvider } from "@/components/admin/AdminProjects";
import { BackgroundGlow } from "@/components/motion/BackgroundGlow";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** PROTOTYPE: a mock-up of the project editor, for desktop. A CMS replaces everything under /admin. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BackgroundGlow />
      <AdminHeader />
      <main id="main">
        <AdminProjectsProvider>{children}</AdminProjectsProvider>
      </main>
      <footer className="footer adm-foot">
        <div className="wrap">
          <div className="footer-base">
            <span>© 2026 Captain Real Estate. Project Admin, design direction.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
