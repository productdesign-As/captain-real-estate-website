"use client";

import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { StatusTag } from "@/components/ui/StatusTag";
import { projectAlt, projectImage, statusLabels } from "@/content/projects";
import { useReveal } from "@/hooks/useReveal";
import type { Project } from "@/types";

interface ProjectTileProps {
  project: Project;
  /** The large first tile on the homepage. */
  feature?: boolean;
  /** Adds "Illustrative rendering for" to the image description. */
  illustrative?: boolean;
}

export function ProjectTile({ project, feature, illustrative }: ProjectTileProps) {
  const ref = useReveal<HTMLAnchorElement>();
  const { name, city, builder, status } = project;
  return (
    <Link
      ref={ref}
      className={feature ? "tile tile--feature rv" : "tile rv"}
      href={`/projects/${project.slug}`}
      aria-label={`${name}, ${city}. ${builder}. ${statusLabels[status]}. View project`}
    >
      <Photo
        src={projectImage(project.image)}
        width={1400}
        height={934}
        sizes={
          feature ? "(max-width:1000px) 92vw, 60vw" : "(max-width:600px) 92vw, (max-width:1000px) 46vw, 30vw"
        }
        alt={`${illustrative ? "Illustrative rendering for " : ""}${projectAlt(project)}`}
      />
      <span className="tile-top">
        <StatusTag status={status} />
      </span>
      <span className="tile-body">
        <span className="serif tile-name">{name}</span>
        <span className="tile-meta">
          {city} · {builder}
        </span>
        <span className="tile-link">View Project</span>
      </span>
    </Link>
  );
}
