"use client";

import { Segmented } from "@/components/ui/Segmented";
import { useProjectHeroLayout } from "./useProjectHeroLayout";

/** REVIEW ONLY: V1 / V2 / V3 control in the breadcrumb bar. */
export function ProjectHeroSwitch() {
  const [layout, setLayout] = useProjectHeroLayout();
  return (
    <div className="hero-opt">
      <span className="label" id="project-hero-switch">
        Hero
      </span>
      <Segmented
        labelledBy="project-hero-switch"
        value={layout}
        onChange={setLayout}
        options={[
          { value: "1", label: "V1", title: "V1: image across the top, details below" },
          { value: "2", label: "V2", title: "V2: image 70%, details 30% on the right" },
          { value: "3", label: "V3", title: "V3: image carousel 70%, details 30% on the right" },
        ]}
      />
    </div>
  );
}
