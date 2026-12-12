import { ArrowRight, ArrowUpRight, Boxes, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { personalProjects, projects } from "../../data/projects";
import type { PortfolioProject } from "../../types/content";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article className={`project-card ${index === 0 ? "project-card-featured" : ""}`}>
      <div className="project-card-top">
        <div className="project-symbol"><Boxes size={22} strokeWidth={1.5} /></div>
        <span className="project-status">{project.status}</span>
      </div>
      <p className="project-type">{project.type}</p>
      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>
      <ul className="tag-list">
        {project.technologies.slice(0, 7).map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <div className="project-card-footer">
        <Link to={`/projects/${project.slug}`} className="project-details-link">
          Explore project <ArrowRight size={15} />
        </Link>
        <div className="project-external-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}>
              <Github size={17} />
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>
              <ExternalLink size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const allProjects = [...projects, ...personalProjects];

  return (
    <section className="content-section section-wrap" id="projects">
      <Reveal>
        <SectionHeading
          number="04"
          label="Selected work"
          title="Projects & applied work."
          description="Data engineering, telemetry analysis and software work—clearly distinguished by context."
        />
      </Reveal>
      <div className="project-grid">
        {allProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.06}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
      {personalProjects.length === 0 && (
        <p className="projects-note">
          Personal project entries can be added in <code>src/data/projects.ts</code>.
          Repository and demo links appear only when configured.
          <ArrowUpRight size={15} />
        </p>
      )}
    </section>
  );
}
