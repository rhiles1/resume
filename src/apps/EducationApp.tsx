import { education } from "../data/resume";
import { Icon } from "../components/Icon";

export function EducationApp() {
  return (
    <div className="app education">
      <div className="app-head">
        <h2><Icon name="cap" size={18} /> Education</h2>
      </div>

      <div className="edu-card">
        <div className="edu-crest" aria-hidden="true">{education.short}</div>
        <div className="edu-body">
          <h3>{education.degree}</h3>
          <p className="edu-school">{education.school}</p>
          <p className="edu-period">{education.period}</p>
        </div>
      </div>

      <ul className="fact-list">
        {education.notes.map((n) => (
          <li key={n}>
            <Icon name="sparkle" size={15} /> {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
