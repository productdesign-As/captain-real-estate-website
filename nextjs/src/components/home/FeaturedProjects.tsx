import { Reveal } from "@/components/motion/Reveal";
import { ProjectTile } from "@/components/project/ProjectTile";
import { SectionHead } from "@/components/ui/SectionHead";
import { getProjects } from "@/content/projects";

export function FeaturedProjects() {
  const projects = getProjects().filter((project) => project.featured);
  return (
    <section className="sec" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <SectionHead
          id="projects-h"
          label="Featured Projects"
          title="Projects That Bring Communities to Life."
        >
          <Reveal as="p">
            From new home communities to residential developments, Captain works alongside builders and
            developers to bring projects to market.
          </Reveal>
          <Reveal as="p">
            Explore a selection of the communities and developments we have been proud to represent.
          </Reveal>
        </SectionHead>
        <div className="tiles">
          {projects.map((project, index) => (
            <ProjectTile key={project.slug} project={project} feature={index === 0} illustrative />
          ))}
        </div>
      </div>
    </section>
  );
}
