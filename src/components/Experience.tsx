import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Experience.css';

export function Experience() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Experience</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Verified industry experience in game development.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <div className="timeline-card card">
                <div className="timeline-card-head">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-org">{exp.organization}</p>
                  </div>
                  <span className="timeline-badge">{exp.statusNote}</span>
                </div>

                <ul className="timeline-highlights">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
