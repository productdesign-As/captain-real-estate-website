import type { HomeType, Project, ProjectDocument, ProjectStatus } from "@/types";

/*
 * Project content. Stands in for a CMS: replace the functions at the bottom with CMS queries and the pages keep working.
 *
 * Real: name, city, builder and status (from the current Captain website).
 * Placeholder: prices (illustrative), overview copy, galleries and documents. Replace before launch.
 */

const projects: Project[] = [
  {
    slug: "belmont",
    name: "Belmont",
    city: "Newcastle",
    builder: "Treasure Hill",
    status: "now",
    type: "town",
    price: "From the low $800s",
    image: "town-a",
    imageAlt: "three-storey brick and stone townhomes on a tree-lined street in evening light",
    featured: true,
  },
  {
    slug: "weber-yards-circuit",
    name: "Weber Yards - Circuit",
    city: "Kitchener",
    builder: "ELM Developments",
    status: "soon",
    type: "condo",
    price: "From the mid $400s",
    image: "condo-a",
    imageAlt: "mid-rise condominium with glass balconies and street-level shops at dusk",
    featured: true,
  },
  {
    slug: "greystone-village",
    name: "Greystone Village",
    city: "Owen Sound",
    builder: "FLATO Developments",
    status: "now",
    type: "mixed",
    price: "From the high $500s",
    image: "mixed-a",
    imageAlt: "aerial view of a new community of townhomes and detached homes around a pond",
    featured: true,
  },
  {
    slug: "eversley-estates",
    name: "Eversley Estates",
    city: "King City",
    builder: "Treasure Hill",
    status: "now",
    type: "single",
    price: "From $2.4M",
    image: "single-a",
    imageAlt: "two-storey stone detached home with a double garage and landscaped front garden",
    featured: true,
  },
  {
    slug: "lindsay-heights",
    name: "Lindsay Heights",
    city: "Lindsay",
    builder: "Tribute Communities",
    status: "now",
    type: "single",
    price: "From the high $700s",
    image: "single-b",
    imageAlt: "street of brick and stone detached homes at sunset",
    featured: true,
  },
  {
    slug: "46-on-main",
    name: "46 on Main",
    city: "Markham",
    builder: "Eringate Homes",
    status: "now",
    type: "condo",
    price: "From the mid $600s",
    image: "condo-b",
    imageAlt: "condominium tower above a podium beside a landscaped park",
    featured: true,
  },
  {
    slug: "urban-green",
    name: "Urban Green",
    city: "Kleinburg",
    builder: "Pine Valley Estates",
    status: "now",
    type: "town",
    price: "From $1.1M",
    image: "town-b",
    imageAlt: "row of stone townhomes with covered porches and lit windows at sunset",
    featured: true,
  },
  {
    slug: "spring-valley-estates",
    name: "Spring Valley Estates",
    city: "Brampton",
    builder: "Pearl Valley Homes",
    status: "soon",
    type: "single",
    price: "From $1.4M",
    image: "single-c",
    imageAlt: "white detached home with a dark metal roof and timber porch beside open fields",
    featured: true,
  },
  {
    slug: "the-treasury",
    name: "The Treasury",
    city: "Oakville",
    builder: "Treasure Hill",
    status: "past",
    type: "mixed",
    image: "mixed-b",
    imageAlt: "brick townhomes and detached homes along a quiet street in soft evening light",
    featured: true,
  },
];

export const statusLabels: Record<ProjectStatus, string> = {
  now: "Now Selling",
  soon: "Coming Soon",
  past: "Past",
};

export const homeTypeLabels: Record<HomeType, string> = {
  town: "Townhomes",
  condo: "Condominium",
  single: "Detached Homes",
  mixed: "Townhomes and Detached Homes",
};

/* Placeholder: the project's own image first, then two from this pool that suit its home type. */
const galleryPool: Record<HomeType, string[]> = {
  town: ["town-a", "town-b", "town-c"],
  condo: ["condo-a", "condo-b", "mixed-a"],
  single: ["single-a", "single-b", "single-c"],
  mixed: ["mixed-a", "mixed-b", "town-c"],
};

/* Placeholder document lists by status. Every file needs registration or a broker log-in. */
const sampleDocuments: Record<ProjectStatus, ProjectDocument[]> = {
  now: [
    { name: "Brochure" },
    { name: "Feature Sheet" },
    { name: "Site Plan" },
    { name: "Amenities Map" },
    { name: "Floorplans" },
    { name: "Price Sheet" },
    { name: "Deposit Structure" },
  ],
  soon: [{ name: "Brochure" }, { name: "Launch Details" }],
  past: [{ name: "Brochure" }],
};

/* Placeholder overview copy by home type. */
const sampleOverview: Record<HomeType, string[]> = {
  town: [
    "A collection of contemporary townhomes designed for everyday living, with thoughtful layouts, private outdoor space and a streetscape that feels established from day one.",
    "Close to schools, parks, shopping and commuter routes, the community suits first-time buyers, growing families and downsizers alike.",
  ],
  condo: [
    "A boutique condominium with a considered mix of suites, shared amenity spaces and street-level retail that connects residents to the neighbourhood.",
    "Steps from transit, dining and daily essentials, it brings a walkable, low-maintenance lifestyle to a growing urban centre.",
  ],
  single: [
    "A community of detached homes on generous lots, with classic architecture, quality finishes and room for families to grow.",
    "Set close to parks, trails and local amenities, it pairs a quieter setting with easy access to the wider region.",
  ],
  mixed: [
    "A master-planned community offering a range of home types, from townhomes to detached homes, around green space and walkable streets.",
    "Designed to grow into a complete neighbourhood, it gives buyers at every stage a place to put down roots.",
  ],
};

export const projectImage = (name: string) => `/img/p/${name}.webp`;

export const projectAlt = (project: Project) => `${project.name}, ${project.city}: ${project.imageAlt}`;

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getPrice(project: Project): string {
  if (project.status === "past") return "Sold Out";
  return project.price || "To Be Announced";
}

export function getOverview(project: Project): string[] {
  return project.overview?.length ? project.overview : sampleOverview[project.type];
}

export function getDocuments(project: Project): ProjectDocument[] {
  return project.documents ?? sampleDocuments[project.status];
}

export interface GalleryImage {
  name: string;
  src: string;
  alt: string;
}

export function getGallery(project: Project): GalleryImage[] {
  const names = [project.image, ...galleryPool[project.type].filter((name) => name !== project.image)].slice(
    0,
    3,
  );
  return names.map((name) => ({
    name,
    src: projectImage(name),
    alt: projects.find((other) => other.image === name)?.imageAlt ?? homeTypeLabels[project.type],
  }));
}

/** The next three projects in the list, starting again from the first after the last. */
export function getMoreProjects(project: Project): Project[] {
  const index = projects.indexOf(project);
  return [1, 2, 3].map((step) => projects[(index + step) % projects.length]);
}
