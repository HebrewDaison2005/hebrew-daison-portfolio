import { BrainCircuit, Code2, Gamepad2, Globe } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

function renderCategoryIcon(name: SkillCategory['iconName']) {
  switch (name) {
    case 'gamepad':
      return <Gamepad2 size={22} />;
    case 'code':
      return <Code2 size={22} />;
    case 'globe':
      return <Globe size={22} />;
    case 'brain':
      return <BrainCircuit size={22} />;
  }
}

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section reveal${isVisible ? ' is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Technical Skills</span>
          <h2 className="section-title">Tools, Engines &amp; Foundations</h2>
          <p className="section-subtitle">
            Technologies and fundamentals applied across Unity game development, software programming, web interfaces, and AI/ML coursework.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <article key={category.id} className="skill-card card">
              <div className="skill-card-head">
                <div className="skill-icon-box" aria-hidden="true">
                  {renderCategoryIcon(category.iconName)}
                </div>
                <h3 className="skill-card-title">{category.title}</h3>
              </div>

              <p className="skill-card-summary">{category.summary}</p>

              <ul className="skill-tags" aria-label={`${category.title} skills`}>
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
