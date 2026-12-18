import { profile, facts } from "../data/resume";
import { Icon } from "../components/Icon";

export function AboutApp() {
  return (
    <div className="app about">
      <div className="about-hero">
        <div className="avatar" aria-hidden="true">
          <span>RH</span>
        </div>
        <div className="about-id">
          <h2>{profile.name}</h2>
          <p className="about-role">{profile.title}</p>
          <p className="about-loc">
            <Icon name="pin" size={14} /> {profile.location}
          </p>
        </div>
      </div>

      <p className="readme-path">~/about/README.txt</p>
      <p className="about-summary">{profile.summary}</p>

      <ul className="fact-list">
        {facts.map((f) => (
          <li key={f}>
            <Icon name="sparkle" size={15} /> {f}
          </li>
        ))}
      </ul>

      <div className="about-links">
        <a className="btn btn-primary" href={profile.github} target="_blank" rel="noreferrer">
          <Icon name="github" size={16} /> GitHub
        </a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
          <Icon name="link" size={16} /> LinkedIn
        </a>
        <a className="btn" href={`mailto:${profile.email}`}>
          <Icon name="mail" size={16} /> Email
        </a>
      </div>
    </div>
  );
}
