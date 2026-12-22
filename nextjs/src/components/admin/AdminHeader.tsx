"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { logOutStaff, useStaffLoggedIn } from "@/lib/admin-session";
import { onScrollFrame } from "@/lib/scroll-frame";

export function AdminHeader() {
  const router = useRouter();
  const onLogIn = usePathname() === "/admin";
  const loggedIn = useStaffLoggedIn();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => onScrollFrame(() => setScrolled(window.scrollY > 8)), []);

  function logOut() {
    logOutStaff();
    router.push("/admin");
  }

  return (
    <header className={scrolled ? "hdr scrolled" : "hdr"}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Captain Real Estate homepage">
          <Logo />
        </Link>
        <span className="adm-badge">Project Admin</span>
        <div className="adm-hdr-tools">
          <Link className="text-link adm-site" href="/">
            View Site
          </Link>
          {loggedIn && !onLogIn && (
            <button className="btn btn--secondary btn--sm" type="button" onClick={logOut}>
              Log Out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
