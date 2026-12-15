import { ArrowUpRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './GitHubSection.css';

export function GitHubSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="profiles"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">07 / GitHub &amp; LinkedIn</span>
          <h2 className="section-title">Developer Profiles</h2>
          <p className="section-subtitle">
            Connect via GitHub and LinkedIn to follow ongoing Unity builds, code experiments, and engineering updates.
          </p>
        </div>

        <div className="profiles-grid">
          <article className="profile-card card">
            <div className="profile-card-head">
              <div className="profile-icon-box" aria-hidden="true">
                <GitHubIcon size={22} />
              </div>
              <div>
                <h3 className="profile-card-title">GitHub</h3>
                <p className="profile-card-handle">@{PROFILE.githubUsername}</p>
              </div>
            </div>

            <p className="profile-card-desc">
              Source repositories, coding experiments, and upcoming Unity and software development projects on GitHub.
            </p>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary profile-card-btn"
            >
              <span>Visit GitHub Profile</span>
              <ArrowUpRight size={16} />
            </a>
          </article>

          <article className="profile-card card">
            <div className="profile-card-head">
              <div className="profile-icon-box" aria-hidden="true">
                <LinkedInIcon size={22} />
              </div>
              <div>
                <h3 className="profile-card-title">LinkedIn</h3>
                <p className="profile-card-handle">hebrew-daison-0597a9335</p>
              </div>
            </div>

            <p className="profile-card-desc">
              Professional network profile covering education at DMI College of Engineering, internship experience, and game development updates.
            </p>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary profile-card-btn"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
