import type { Metadata } from "next";
import { ProjectList } from "@/components/admin/ProjectList";

export const metadata: Metadata = { title: "Projects · Project Admin" };

export default function AdminProjectsPage() {
  return <ProjectList />;
}
