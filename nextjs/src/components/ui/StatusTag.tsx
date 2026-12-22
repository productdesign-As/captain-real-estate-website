import { statusLabels } from "@/content/projects";
import type { ProjectStatus } from "@/types";

export function StatusTag({ status }: { status: ProjectStatus }) {
  return <span className={`tag tag--${status}`}>{statusLabels[status]}</span>;
}
