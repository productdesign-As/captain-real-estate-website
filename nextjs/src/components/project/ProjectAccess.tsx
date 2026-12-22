"use client";

import { createContext, use, useCallback, useMemo, useState, type ReactNode } from "react";
import { useBroker } from "@/lib/broker";
import { unlockProject, useUnlocked } from "@/lib/unlock";
import type { Project } from "@/types";
import { AccessDialog, type AccessTab } from "./AccessDialog";

interface ProjectAccess {
  project: Project;
  /** Documents are open: this visitor registered for the project, or a broker is logged in. */
  isOpen: boolean;
  unlock: () => void;
  askForAccess: (tab: AccessTab) => void;
}

const AccessContext = createContext<ProjectAccess | null>(null);

export function useProjectAccess() {
  const access = use(AccessContext);
  if (!access) throw new Error("useProjectAccess must be used inside <ProjectAccessProvider>");
  return access;
}

/** Shares one project's document access between the hero, documents panel, registration form and pop-up. */
export function ProjectAccessProvider({ project, children }: { project: Project; children: ReactNode }) {
  const broker = useBroker();
  const unlocked = useUnlocked(project.slug);
  const [tab, setTab] = useState<AccessTab | null>(null);
  const isOpen = unlocked || broker !== null;

  const unlock = useCallback(() => unlockProject(project.slug), [project.slug]);
  const value = useMemo(() => ({ project, isOpen, unlock, askForAccess: setTab }), [project, isOpen, unlock]);

  return (
    <AccessContext value={value}>
      {children}
      {tab && (
        <AccessDialog project={project} initialTab={tab} onUnlock={unlock} onClose={() => setTab(null)} />
      )}
    </AccessContext>
  );
}
