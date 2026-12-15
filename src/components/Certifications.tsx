import { Award, Calendar, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

export function Certifications() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="certifications"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Certifications</span>
          <h2 className="section-title">Certificates &amp; Credentials</h2>
          <p className="section-subtitle">
            Dedicated gallery ready for verified course certificates, credentials, and badge images.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="cert-card card">
              <div className="cert-image-slot">
                <Award size={28} strokeWidth={1.6} aria-hidden="true" />
                <span className="cert-slot-label">Certificate Image Placeholder</span>
              </div>

              <div className="cert-body">
                <span className="cert-status-tag">
                  {cert.isPlaceholder ? 'Placeholder Slot' : 'Verified'}
                </span>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>

                <div className="cert-footer">
                  <span className="cert-date">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{cert.date}</span>
                  </span>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                    >
                      <span>Credential</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="cert-link-muted">Link Pending</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
