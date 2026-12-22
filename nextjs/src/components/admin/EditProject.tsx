"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAdminProjects } from "./AdminProjects";
import { ProjectEditor } from "./ProjectEditor";

/** Opens one project in the editor, or returns to the list when it does not exist. */
export function EditProject({ slug }: { slug: string }) {
  const router = useRouter();
  const { projects } = useAdminProjects();
  // Taken once: saving a new address or deleting must not swap the form while the list is opening.
  const [project] = useState(() => projects.find((item) => item.slug === slug));

  useEffect(() => {
    if (!project) router.replace("/admin/projects");
  }, [project, router]);

  return project ? <ProjectEditor original={project} /> : null;
}
