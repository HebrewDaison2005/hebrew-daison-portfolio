import { CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / About Me</span>
          <h2 className="section-title">Bridging Game Craft and AI Engineering</h2>
          <p className="section-subtitle">
            Computer Science &amp; Engineering student focused on Unity game systems, clean code, and continuous learning.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-narrative card">
            <p className="about-lead">{PROFILE.aboutSummary}</p>
            <p className="about-body">
              Through hands-on Unity development and C# scripting, I enjoy designing responsive player controls, 2D environments, and structured user interfaces while building a foundation in Artificial Intelligence and Machine Learning.
            </p>

            <div className="about-edu-inline">
              <div className="about-edu-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </div>
              <div>
                <div className="about-edu-degree">{EDUCATION.degree}</div>
                <div className="about-edu-school">
                  {EDUCATION.institution} &middot; {EDUCATION.duration}
                </div>
              </div>
            </div>
          </div>

          <div className="about-interests card">
            <div className="interests-header">
              <Sparkles size={18} className="interests-icon" aria-hidden="true" />
              <h3>Core Technical Interests</h3>
            </div>
            <ul className="interests-list">
              {PROFILE.interests.map((interest) => (
                <li key={interest} className="interest-item">
                  <CheckCircle2 size={16} className="interest-check" aria-hidden="true" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
