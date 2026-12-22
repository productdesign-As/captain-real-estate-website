import type { ProjectStatus } from "@/types";

/* PLACEHOLDER: which resources the broker dashboard lists for each status. Real files come from the CMS. */
export const statusResources: Record<ProjectStatus, string[]> = {
  now: ["Pricing and Availability", "Floorplans", "Feature Sheet", "Brochure", "Renderings", "Incentives"],
  soon: ["Brochure", "Renderings", "Launch Details"],
  past: ["Renderings", "Closing Notes"],
};

/* PLACEHOLDER: invented updates. */
export const sampleUpdates = [
  { title: "New floorplans posted", project: "Belmont" },
  { title: "Launch details coming soon", project: "Spring Valley Estates" },
  { title: "Updated pricing and availability", project: "Urban Green" },
  { title: "Broker incentive extended", project: "Greystone Village" },
];
