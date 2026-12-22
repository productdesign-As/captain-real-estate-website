export type ProjectStatus = "now" | "soon" | "past";
export type HomeType = "town" | "condo" | "single" | "mixed";

export interface ProjectDocument {
  name: string;
  /** File name or URL. Empty in the prototype: no real files exist yet. */
  file?: string;
}

export interface Project {
  /** Page address: /projects/<slug>. Lowercase letters, numbers and hyphens. */
  slug: string;
  name: string;
  city: string;
  builder: string;
  status: ProjectStatus;
  type: HomeType;
  /** Free text, for example "From the low $800s". Leave out to show "To Be Announced". Past projects show "Sold Out". */
  price?: string;
  /** Image name in /public/img/p. Becomes an uploaded image once a CMS is in place. */
  image: string;
  /** Describes the image; the project name and city are added in front of it. */
  imageAlt: string;
  /** Paragraphs from the builder. Without them the page shows sample copy for the home type. */
  overview?: string[];
  /** Without a list, the project shows the sample documents for its status. */
  documents?: ProjectDocument[];
  /** Shown in Featured Projects on the homepage. */
  featured: boolean;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  /** True for invented profiles. Replace every one before launch. */
  placeholder?: boolean;
}
