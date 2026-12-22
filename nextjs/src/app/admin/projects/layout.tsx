"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStaffLoggedIn } from "@/lib/admin-session";
import { useHydrated } from "@/lib/storage";

/** Sends visitors who are not logged in to the staff log-in. PROTOTYPE: check this on the server. */
export default function StaffOnlyLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const loggedIn = useStaffLoggedIn();

  useEffect(() => {
    if (hydrated && !loggedIn) router.replace("/admin");
  }, [hydrated, loggedIn, router]);

  return loggedIn ? children : null;
}
