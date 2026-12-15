import { ArrowRight, Download, Mail, User, X } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { useEffect, useState } from 'react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import './Hero.css';

export function Hero() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    if (!resumeModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeModalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [resumeModalOpen]);

  const handleResumeClick = () => {
    if (PROFILE.resumePath) {
      window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content hero-enter">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>{EDUCATION.degree} &middot; {EDUCATION.duration}</span>
          </div>

          <h1 className="hero-name">{PROFILE.fullName.toUpperCase()}</h1>

          <p className="hero-role">{PROFILE.roleLine}</p>

          <p className="hero-tagline">
            &ldquo;{PROFILE.heroTagline}&rdquo;
          </p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleResumeClick}
            >
              <Download size={17} />
              <span>Download Resume</span>
            </button>

            <a href="#contact" className="btn btn-ghost">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="hero-visual hero-enter-delayed">
          <div className="portrait-card card">
            <div className="portrait-frame">
              <div className="portrait-placeholder" role="img" aria-label="Profile photograph placeholder for Hebrew Daison A">
                <div className="portrait-avatar-ring">
                  <User size={44} strokeWidth={1.5} />
                </div>
                <span className="portrait-initials">{PROFILE.initials}</span>
                <span className="portrait-placeholder-tag">Profile Photo Placeholder</span>
                <span className="portrait-placeholder-hint">
                  Replace with portrait image in src/assets
                </span>
              </div>
            </div>

            <div className="portrait-meta">
              <div className="portrait-meta-row">
                <span className="meta-label">Focus</span>
                <span className="meta-value">Unity &middot; C# &middot; AI &amp; ML</span>
              </div>
              <div className="portrait-meta-row">
                <span className="meta-label">Institution</span>
                <span className="meta-value">{EDUCATION.institution}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {resumeModalOpen && (
        <div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setResumeModalOpen(false)}
        >
          <div className="resume-modal card" onClick={(e) => e.stopPropagation()}>
            <div className="resume-modal-header">
              <h2 id="resume-modal-title">Resume PDF Placeholder</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setResumeModalOpen(false)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <p className="resume-modal-body">
              No resume PDF file has been attached yet. To enable direct downloading, place your
              PDF inside <code>public/resume.pdf</code> and set <code>resumePath</code> to{' '}
              <code>&apos;./resume.pdf&apos;</code> in <code>src/data/portfolioData.ts</code>.
            </p>
            <div className="resume-modal-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setResumeModalOpen(false)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
