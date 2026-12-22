"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { getDocuments, getGallery, getProjects, projectImage } from "@/content/projects";
import { slugify } from "@/lib/slug";
import type { HomeType, ProjectStatus } from "@/types";

/*
 * PROTOTYPE: Project Admin's working copy of the projects. It lives in memory, so a reload resets it and nothing
 * reaches the public pages. A CMS replaces this whole section; the fields show what it needs to hold.
 */

export interface AdminDocument {
  id: string;
  name: string;
  file: string;
  sample: boolean;
}

export interface AdminImage {
  id: string;
  src: string;
}

export interface AdminProject {
  slug: string;
  /** Address of the public page, once there is one. */
  liveSlug?: string;
  name: string;
  city: string;
  builder: string;
  status: ProjectStatus;
  type: HomeType;
  price: string;
  image: string;
  imageAlt: string;
  overview: string;
  documents: AdminDocument[];
  gallery: AdminImage[];
  published: boolean;
  featured: boolean;
}

export const newId = () => crypto.randomUUID();

function loadProjects(): AdminProject[] {
  return getProjects().map((project) => ({
    slug: project.slug,
    liveSlug: project.slug,
    name: project.name,
    city: project.city,
    builder: project.builder,
    status: project.status,
    type: project.type,
    price: project.price ?? "",
    image: projectImage(project.image),
    imageAlt: project.imageAlt,
    overview: project.overview?.join("\n\n") ?? "",
    documents: getDocuments(project).map(({ name, file }) => ({
      id: slugify(name),
      name,
      file: file ?? `${project.slug}-${slugify(name)}.pdf`,
      sample: !file,
    })),
    gallery: getGallery(project).map(({ name, src }) => ({ id: name, src })),
    published: true,
    featured: project.featured,
  }));
}

interface AdminProjects {
  projects: AdminProject[];
  /** The project saved last, highlighted in the list. */
  savedSlug: string | null;
  /** Replaces the project at `slug`, or adds a new one at the top when `slug` is null. */
  save: (slug: string | null, project: AdminProject) => void;
  remove: (slug: string) => void;
}

const AdminContext = createContext<AdminProjects | null>(null);

export function useAdminProjects() {
  const value = use(AdminContext);
  if (!value) throw new Error("useAdminProjects must be used inside <AdminProjectsProvider>");
  return value;
}

export function AdminProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState(loadProjects);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  function save(slug: string | null, project: AdminProject) {
    setProjects((current) =>
      slug === null ? [project, ...current] : current.map((item) => (item.slug === slug ? project : item)),
    );
    setSavedSlug(project.slug);
  }

  function remove(slug: string) {
    setProjects((current) => current.filter((item) => item.slug !== slug));
  }

  return <AdminContext value={{ projects, savedSlug, save, remove }}>{children}</AdminContext>;
}
