import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectAccessProvider } from "@/components/project/ProjectAccess";
import { ProjectDocuments } from "@/components/project/ProjectDocuments";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectHeroSwitch } from "@/components/project/ProjectHeroSwitch";
import { ProjectRegistration } from "@/components/project/ProjectRegistration";
import { ProjectTile } from "@/components/project/ProjectTile";
import { Photo } from "@/components/ui/Photo";
import { SectionLink } from "@/components/ui/SectionLink";
import { PROTOTYPE_TOOLS } from "@/config/prototype";
import {
  getGallery,
  getMoreProjects,
  getOverview,
  getProject,
  getProjects,
  homeTypeLabels,
  projectImage,
  statusLabels,
} from "@/content/projects";
import type { Project } from "@/types";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: `${project.name} by ${project.builder}: ${homeTypeLabels[project.type].toLowerCase()} in ${project.city}, Ontario. ${statusLabels[project.status]}.`,
    openGraph: { images: [projectImage(project.image)] },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    // The key starts every project with fresh forms and scroll reveals.
    <Fragment key={project.slug}>
      <div className="wrap page-top page-top--bar">
        <nav className="crumbs" aria-label="Breadcrumb">
          <SectionLink section="projects">Projects</SectionLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>
        {PROTOTYPE_TOOLS && <ProjectHeroSwitch />}
      </div>
      <ProjectAccessProvider project={project}>
        <ProjectHero />
        <Overview project={project} />
        <ProjectDocuments />
        <Gallery project={project} />
        {project.status === "past" ? <RegistrationClosed project={project} /> : <ProjectRegistration />}
      </ProjectAccessProvider>
      <MoreProjects project={project} />
    </Fragment>
  );
}

function Overview({ project }: { project: Project }) {
  return (
    <section className="sec" aria-labelledby="ov-h">
      <div className="wrap p-split">
        <Reveal className="sec-head-title">
          <span className="label">Overview</span>
          <h2 className="serif" id="ov-h">
            About {project.name}
          </h2>
        </Reveal>
        <Reveal className="p-copy">
          {getOverview(project).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Gallery({ project }: { project: Project }) {
  return (
    <section className="sec" aria-labelledby="gal-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="label">Gallery</span>
          <h2 className="serif" id="gal-h">
            {project.name} Gallery
          </h2>
        </Reveal>
        <div className="gallery">
          {getGallery(project).map((image, index) => (
            <Reveal as="figure" key={image.name}>
              <Photo
                src={image.src}
                width={1400}
                height={934}
                sizes={
                  index
                    ? "(max-width:600px) 92vw, (max-width:1000px) 46vw, 30vw"
                    : "(max-width:600px) 92vw, 60vw"
                }
                alt={image.alt}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RegistrationClosed({ project }: { project: Project }) {
  return (
    <section className="sec" aria-labelledby="reg-h">
      <div className="wrap">
        <Reveal className="panel closed">
          <span className="label">Past Project</span>
          <h2 className="serif" id="reg-h">
            Registration Is Closed.
          </h2>
          <p>
            {project.name} is one of Captain&apos;s past projects. Explore the communities selling now, or
            contact us about upcoming releases.
          </p>
          <SectionLink section="projects" className="btn btn--secondary">
            Explore Current Projects
          </SectionLink>
        </Reveal>
      </div>
    </section>
  );
}

function MoreProjects({ project }: { project: Project }) {
  return (
    <section className="sec p-more" aria-labelledby="more-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="label">More Projects</span>
          <h2 className="serif" id="more-h">
            Explore Other Communities
          </h2>
        </Reveal>
        <div className="tiles">
          {getMoreProjects(project).map((other) => (
            <ProjectTile key={other.slug} project={other} />
          ))}
        </div>
      </div>
    </section>
  );
}
