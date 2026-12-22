"use client";

import Link from "next/link";
import { useState } from "react";
import { FilterButtons } from "@/components/ui/FilterButtons";
import { StatusTag } from "@/components/ui/StatusTag";
import { statusLabels } from "@/content/projects";
import type { ProjectStatus } from "@/types";
import { AdminPicture } from "./AdminPicture";
import { useAdminProjects, type AdminProject } from "./AdminProjects";

type Filter = "all" | ProjectStatus | "draft";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "now", label: statusLabels.now },
  { value: "soon", label: statusLabels.soon },
  { value: "past", label: statusLabels.past },
  { value: "draft", label: "Drafts" },
];

function matches(project: AdminProject, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "draft") return !project.published;
  return project.status === filter;
}

export function ProjectList() {
  const { projects, savedSlug } = useAdminProjects();
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((project) => matches(project, filter));

  return (
    <section className="wrap dash" aria-labelledby="list-h">
      <div className="dash-head">
        <div>
          <span className="label">Project Admin</span>
          <h1 className="serif" id="list-h">
            Projects
          </h1>
          <p>Add, edit and publish the project pages on the website.</p>
        </div>
        <Link className="btn btn--primary" href="/admin/projects/new">
          Add Project
        </Link>
      </div>
      <FilterButtons options={filters} value={filter} onChange={setFilter} />
      <p className="sample adm-proto">
        Design direction: changes stay in this browser tab and are not saved. Reloading the page resets the
        list.
      </p>
      <div className="adm-list">
        {shown.map((project) => (
          <ProjectRow key={project.slug} project={project} isNew={project.slug === savedSlug} />
        ))}
        {!shown.length && <p className="adm-empty">No projects here yet.</p>}
      </div>
    </section>
  );
}

function ProjectRow({ project, isNew }: { project: AdminProject; isNew: boolean }) {
  const { slug, liveSlug, name, documents, published, featured } = project;
  return (
    <article className={isNew ? "adm-row is-new" : "adm-row"}>
      <div className="res-pic">
        <AdminPicture src={project.image} width={800} height={534} sizes="160px" />
      </div>
      <div className="adm-row-body">
        <div className="res-top">
          <h2 className="serif">{name}</h2>
          <StatusTag status={project.status} />
        </div>
        <span className="meta">
          {project.city} · {project.builder}
        </span>
        <span className="adm-facts">
          <span>
            {documents.length} {documents.length === 1 ? "Document" : "Documents"}
          </span>
          <span>{published ? (featured ? "Published · Featured" : "Published") : "Draft"}</span>
        </span>
      </div>
      <div className="adm-row-act">
        <Link
          className="btn btn--secondary btn--sm"
          href={`/admin/projects/${slug}`}
          aria-label={`Edit ${name}`}
        >
          Edit
        </Link>
        {published && liveSlug && (
          <Link className="text-link" href={`/projects/${liveSlug}`} aria-label={`View the ${name} page`}>
            View Page
          </Link>
        )}
      </div>
    </article>
  );
}
