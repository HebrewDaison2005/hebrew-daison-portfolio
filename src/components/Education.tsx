import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Education.css';

export function Education() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Undergraduate engineering studies in Computer Science, Artificial Intelligence, and Machine Learning.
          </p>
        </div>

        <article className="education-card card">
          <div className="education-icon-wrap" aria-hidden="true">
            <GraduationCap size={26} />
          </div>

          <div className="education-content">
            <div className="education-top">
              <div>
                <h3 className="education-degree">{EDUCATION.degree}</h3>
                <p className="education-school">{EDUCATION.institution}</p>
              </div>

              <span className="education-years">
                <Calendar size={14} aria-hidden="true" />
                <span>{EDUCATION.duration}</span>
              </span>
            </div>

            <p className="education-focus">{EDUCATION.focus}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
