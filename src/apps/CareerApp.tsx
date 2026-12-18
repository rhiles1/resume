import { experience } from "../data/resume";
import { Icon } from "../components/Icon";

export function CareerApp() {
  return (
    <div className="app career">
      <div className="app-head">
        <h2><Icon name="briefcase" size={18} /> Experience</h2>
        <p className="app-sub">Fullstack engineering in federal services and healthcare</p>
      </div>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.role + job.period} className="tl-item">
            <span className={`tl-node ${job.current ? "current" : ""}`} />
            <div className="tl-card">
              <div className="tl-top">
                <h3>{job.role}</h3>
                {job.current && <span className="badge-now">NOW</span>}
              </div>
              <div className="tl-meta">
                <strong>{job.company}</strong>
                <span>·</span>
                <span>{job.location}</span>
                <span className="tl-period">{job.period}</span>
              </div>
              <ul className="tl-bullets">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
