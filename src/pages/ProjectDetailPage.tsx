import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { personalProjects, projects } from "../data/projects";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = [...projects, ...personalProjects].find((item) => item.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <article className="project-detail section-wrap">
      <Link className="back-link" to="/#projects"><ArrowLeft size={16} /> Back to projects</Link>
      <header className="project-detail-header">
        <p className="eyebrow">{project.type}</p>
        <h1>{project.name}</h1>
        <p className="project-detail-summary">{project.summary}</p>
        <span className="project-status">{project.status}</span>
      </header>

      <div className="project-detail-grid">
        <div className="project-detail-main">
          <section>
            <p className="eyebrow">Overview</p>
            <p className="detail-copy">{project.details}</p>
          </section>
          <section>
            <p className="eyebrow">Scope & capabilities</p>
            <ul className="detail-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
          {project.architecture && (
            <section>
              <p className="eyebrow">Data flow</p>
              <ol className="architecture-flow">
                {project.architecture.map((step, index) => (
                  <li key={step}>
                    <span>0{index + 1}</span>
                    <strong>{step}</strong>
                    {index < project.architecture!.length - 1 && <ArrowUpRight size={15} />}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
        <aside className="project-detail-aside">
          <h2>Technologies</h2>
          <ul className="tag-list">
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          {(project.githubUrl || project.demoUrl) && (
            <div className="project-resource-links">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={16} /> Repository <ExternalLink size={14} />
                </a>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} /> Live demo <ExternalLink size={14} />
                </a>
              )}
            </div>
          )}
          {project.professionalExperience && (
            <p className="context-note">
              This describes professional technical experience, not a standalone commercial product.
            </p>
          )}
        </aside>
      </div>
    </article>
  );
}
