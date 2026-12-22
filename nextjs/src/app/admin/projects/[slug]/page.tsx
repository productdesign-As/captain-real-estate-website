import type { Metadata } from "next";
import { EditProject } from "@/components/admin/EditProject";
import { getProjects } from "@/content/projects";

export const metadata: Metadata = { title: "Edit Project · Project Admin" };

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export default async function EditProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return <EditProject slug={(await params).slug} />;
}
