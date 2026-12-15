import { Check, Layers, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/portfolioData';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="project-modal card" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-top">
          <div>
            <div className="project-modal-meta">
              <span className="modal-num">PROJECT {project.number}</span>
              <span className="modal-dot" aria-hidden="true">&middot;</span>
              <span>{project.type}</span>
              <span className="modal-dot" aria-hidden="true">&middot;</span>
              <span className="modal-status">{project.status}</span>
            </div>
            <h2 id="project-modal-title" className="project-modal-title">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="project-modal-preview">
          <div className="modal-preview-badge">
            <Layers size={15} />
            <span>{project.placeholderLabel}</span>
          </div>
        </div>

        <div className="project-modal-body">
          <div className="modal-section">
            <h3>Overview</h3>
            <p>{project.detailedDescription}</p>
          </div>

          <div className="modal-section">
            <h3>
              {project.id === 'the-night'
                ? 'Systems & Planned / Showcased Features'
                : 'Core Scope & Mechanics'}
            </h3>
            <ul className="modal-features-grid">
              {project.features.map((feature) => (
                <li key={feature} className="modal-feature-item">
                  <Check size={15} className="modal-feature-icon" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>Engine &amp; Technologies</h3>
            <div className="modal-tech-list">
              <span className="modal-tech-chip is-engine">Engine: {project.engine}</span>
              {project.technologies.map((tech) => (
                <span key={tech} className="modal-tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-modal-footer">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon size={16} />
              <span>View on GitHub</span>
            </a>
          ) : (
            <span className="modal-repo-note">
              GitHub repository link not yet added to portfolio data.
            </span>
          )}

          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
