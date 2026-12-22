import type { Metadata } from "next";
import { StaffLogIn } from "@/components/admin/StaffLogIn";

export const metadata: Metadata = { title: "Log In · Project Admin" };

export default function AdminPage() {
  return <StaffLogIn />;
}
