"use client";

import { MetalOutline } from "@/components/motion/MetalOutline";
import { Reveal } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { SectionLink } from "@/components/ui/SectionLink";
import { StatusTag } from "@/components/ui/StatusTag";
import {
  getGallery,
  getPrice,
  homeTypeLabels,
  projectAlt,
  projectImage,
  statusLabels,
} from "@/content/projects";
import type { Project } from "@/types";
import { ImageCarousel } from "./ImageCarousel";
import { useProjectAccess } from "./ProjectAccess";
import { useProjectHeroLayout } from "./useProjectHeroLayout";

/**
 * Three layouts under review. V1: photo across the top, details below. V2: photo 70%, details panel 30%.
 * V3: the same panel beside an image carousel. Keep the chosen one and delete the others.
 */
export function ProjectHero() {
  const { project } = useProjectAccess();
  const [layout] = useProjectHeroLayout();
  if (layout === "1") return <HeroAcross project={project} />;
  return <HeroWithPanel key={layout} project={project} carousel={layout === "3"} />;
}

function HeroAcross({ project }: { project: Project }) {
  return (
    <section className="wrap p-hero" aria-labelledby="p-h">
      <Reveal className="p-media">
        <StatusTag status={project.status} />
        <Photo
          eager
          src={projectImage(project.image)}
          width={1400}
          height={934}
          sizes="(max-width:1360px) 92vw, 1360px"
          alt={projectAlt(project)}
        />
      </Reveal>
      <div className="p-head">
        <Reveal>
          <h1 className="serif" id="p-h">
            {project.name}
          </h1>
          <p className="p-meta">
            {project.city}, Ontario · {project.builder}
          </p>
        </Reveal>
        <Reveal as="dl" className="facts">
          <Fact label="Location">{project.city}, Ontario</Fact>
          <Fact label="Builder">{project.builder}</Fact>
          <Fact label="Status">{statusLabels[project.status]}</Fact>
          <Fact label="Home Type">{homeTypeLabels[project.type]}</Fact>
          <Fact label="Starting Price" className="fact-price">
            {getPrice(project)}
          </Fact>
        </Reveal>
      </div>
    </section>
  );
}

function HeroWithPanel({ project, carousel }: { project: Project; carousel: boolean }) {
  const { askForAccess } = useProjectAccess();
  const sizes = "(max-width:1023px) 92vw, 66vw";
  return (
    <section className={`wrap p-hero p-hero--side p-hero--v${carousel ? 3 : 2}`} aria-labelledby="p-h">
      {carousel ? (
        <ImageCarousel label={`${project.name} images`} images={getGallery(project)} sizes={sizes} />
      ) : (
        <Reveal className="p-media">
          <Photo
            eager
            src={projectImage(project.image)}
            width={1400}
            height={934}
            sizes={sizes}
            alt={projectAlt(project)}
          />
        </Reveal>
      )}
      <Reveal as="aside" className="p-info">
        <StatusTag status={project.status} />
        <div>
          <h1 className="serif" id="p-h">
            {project.name}
          </h1>
          <p className="p-meta">{project.city}, Ontario</p>
        </div>
        <dl className="p-facts">
          <Fact label="Starting Price" className="p-fact-price">
            {getPrice(project)}
          </Fact>
          <Fact label="Status">{statusLabels[project.status]}</Fact>
          <Fact label="Builder">{project.builder}</Fact>
          <Fact label="Home Type">{homeTypeLabels[project.type]}</Fact>
        </dl>
        <div className="p-info-cta">
          {project.status === "past" ? (
            <SectionLink section="projects" className="btn btn--secondary">
              Explore Current Projects
            </SectionLink>
          ) : (
            <button
              className="metal-btn"
              type="button"
              aria-haspopup="dialog"
              onClick={() => askForAccess("register")}
            >
              <MetalOutline />
              <span className="mb-label">Register For Project Details</span>
            </button>
          )}
        </div>
      </Reveal>
    </section>
  );
}

function Fact({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
