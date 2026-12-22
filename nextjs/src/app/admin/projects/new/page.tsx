import type { Metadata } from "next";
import { ProjectEditor } from "@/components/admin/ProjectEditor";

export const metadata: Metadata = { title: "New Project · Project Admin" };

export default function NewProjectPage() {
  return <ProjectEditor />;
}
