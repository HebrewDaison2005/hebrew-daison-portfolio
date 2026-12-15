import { ArrowUpRight, Eye, Image } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { ProjectModal } from './ProjectModal';
import './Projects.css';

function ProjectThumbnailGraphic({ variant }: { variant: ProjectItem['visualVariant'] }) {
  if (variant === 'metroidvania') {
    return (
      <svg viewBox="0 0 320 160" className="project-svg" aria-hidden="true">
        <rect x="20" y="118" width="280" height="8" rx="3" fill="currentColor" opacity="0.22" />
        <rect x="44" y="88" width="70" height="8" rx="3" fill="currentColor" opacity="0.28" />
        <rect x="196" y="72" width="76" height="8" rx="3" fill="currentColor" opacity="0.28" />
        <rect x="128" y="48" width="52" height="8" rx="3" fill="var(--accent)" opacity="0.55" />
        <circle cx="76" cy="74" r="9" stroke="var(--accent)" strokeWidth="2.2" fill="none" />
        <path d="M90 74h22" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="224" y="96" width="18" height="22" rx="3" stroke="currentColor" strokeWidth="1.8" opacity="0.45" fill="none" />
      </svg>
    );
  }

  if (variant === 'armory') {
    return (
      <svg viewBox="0 0 320 160" className="project-svg" aria-hidden="true">
        <rect x="30" y="24" width="260" height="112" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.28" fill="none" />
        <rect x="44" y="38" width="74" height="84" rx="4" stroke="var(--accent)" strokeWidth="1.6" opacity="0.65" fill="none" />
        <rect x="132" y="38" width="44" height="36" rx="4" fill="currentColor" opacity="0.16" />
        <rect x="184" y="38" width="44" height="36" rx="4" fill="currentColor" opacity="0.16" />
        <rect x="236" y="38" width="40" height="36" rx="4" fill="var(--accent)" opacity="0.22" />
        <rect x="132" y="84" width="144" height="12" rx="3" fill="currentColor" opacity="0.18" />
        <rect x="132" y="104" width="98" height="12" rx="3" fill="var(--accent)" opacity="0.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 160" className="project-svg" aria-hidden="true">
      <rect x="24" y="122" width="110" height="10" rx="3" fill="currentColor" opacity="0.24" />
      <rect x="156" y="122" width="140" height="10" rx="3" fill="currentColor" opacity="0.24" />
      <rect x="92" y="88" width="52" height="10" rx="3" fill="var(--accent)" opacity="0.55" />
      <rect x="188" y="68" width="52" height="10" rx="3" fill="currentColor" opacity="0.3" />
      <rect x="52" y="102" width="18" height="20" rx="3" stroke="var(--accent)" strokeWidth="2" fill="none" />
      <path d="M64 98 Q96 58 116 84" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="4 4" fill="none" />
    </svg>
  );
}

export function Projects() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">03 / Featured Projects</span>
          <h2 className="section-title">Selected Unity &amp; Game Projects</h2>
          <p className="section-subtitle">
            Active builds, UI prototypes, and learning projects presented with their current development status.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card card">
              <div className="project-thumb">
                <ProjectThumbnailGraphic variant={project.visualVariant} />
                <div className="project-thumb-overlay">
                  <span className="thumb-badge">
                    <Image size={13} aria-hidden="true" />
                    <span>Placeholder Preview</span>
                  </span>
                  <span className="thumb-engine">{project.engine}</span>
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-number">PROJECT {project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-type">{project.type}</p>
                <p className="project-summary">{project.summary}</p>

                <div className="project-tech-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary project-action-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={16} />
                    <span>View Details</span>
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary project-action-btn"
                    >
                      <GitHubIcon size={16} />
                      <span>GitHub</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span
                      className="project-repo-pending"
                      title="GitHub repository link will be added once published"
                    >
                      <GitHubIcon size={15} />
                      <span>Repo Pending</span>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
