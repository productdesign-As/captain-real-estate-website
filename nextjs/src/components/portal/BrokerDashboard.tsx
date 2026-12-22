"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { FilterButtons } from "@/components/ui/FilterButtons";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { StatusTag } from "@/components/ui/StatusTag";
import { useToast } from "@/components/ui/Toast";
import { site } from "@/config/site";
import { sampleUpdates, statusResources } from "@/content/portal";
import { projectAlt, projectImage, statusLabels } from "@/content/projects";
import { logOutBroker, useBroker } from "@/lib/broker";
import { requestDocument } from "@/lib/services";
import { useHydrated } from "@/lib/storage";
import type { Project, ProjectStatus } from "@/types";

type Filter = "all" | ProjectStatus;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "now", label: statusLabels.now },
  { value: "soon", label: statusLabels.soon },
  { value: "past", label: statusLabels.past },
];

/** The logged-in portal: every project with its resources. PROTOTYPE: protect this page on the server instead. */
export function BrokerDashboard({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const loggedIn = useBroker() !== null;
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (hydrated && !loggedIn) router.replace("/broker-portal");
  }, [hydrated, loggedIn, router]);

  if (!loggedIn) return null;

  return (
    <section className="wrap dash" aria-labelledby="dash-h">
      <div className="dash-head">
        <div>
          <span className="label">Broker Portal</span>
          <h1 className="serif" id="dash-h">
            Welcome Back.
          </h1>
          <p>Resources for every Captain project, in one place.</p>
        </div>
        <button className="btn btn--secondary" type="button" onClick={logOutBroker}>
          Log Out
        </button>
      </div>
      <div className="dash-grid">
        <div>
          <FilterButtons options={filters} value={filter} onChange={setFilter} />
          <div className="res-list">
            {projects
              .filter((project) => filter === "all" || project.status === filter)
              .map((project) => (
                <ProjectResources key={project.slug} project={project} />
              ))}
          </div>
        </div>
        <aside className="side">
          <div className="panel">
            <h2 className="serif">Latest Updates</h2>
            <p className="sample">Sample updates.</p>
            <ul className="updates">
              {sampleUpdates.map((update) => (
                <li key={update.title}>
                  <b>{update.title}</b>
                  <span>{update.project}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel support">
            <h2 className="serif">Broker Support</h2>
            <p>
              Questions about a project or your access? <a href={site.phone.href}>{site.phone.label}</a> ·{" "}
              <a href={site.email.href}>{site.email.label}</a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ProjectResources({ project }: { project: Project }) {
  const say = useToast();
  return (
    <Reveal as="article" className="res">
      <div className="res-pic">
        <Photo
          src={projectImage(project.image)}
          width={800}
          height={534}
          sizes="(max-width:599px) 92vw, 260px"
          alt={projectAlt(project)}
        />
      </div>
      <div className="res-body">
        <div className="res-top">
          <h2 className="serif">{project.name}</h2>
          <StatusTag status={project.status} />
        </div>
        <span className="meta">
          {project.city} · {project.builder}
        </span>
        <ul className="files" aria-label={`${project.name} resources`}>
          {statusResources[project.status].map((name) => (
            <li key={name}>
              <button
                type="button"
                onClick={async () => say((await requestDocument(`${project.name} · ${name}`)).message)}
              >
                <Icon name="download" />
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link className="tile-link" href={`/projects/${project.slug}`}>
          View Project Page
        </Link>
      </div>
    </Reveal>
  );
}
