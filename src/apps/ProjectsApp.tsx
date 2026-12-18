import { useState } from "react";
import { projects, type Project } from "../data/resume";
import { Icon } from "../components/Icon";

function ProjectLinks({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={compact ? "proj-links compact" : "proj-links"}>
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm"
          aria-label={`Open ${project.name} live app`}>
          <Icon name="link" size={14} /> Live app
        </a>
      )}
      <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-sm"
        aria-label={`${project.name} on GitHub`}>
        <Icon name="github" size={14} /> {project.planned ? "Plan on GitHub" : "GitHub"}
      </a>
    </div>
  );
}

export function ProjectsApp() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const active = openIdx != null ? projects[openIdx] : null;

  return (
    <div className="app projects">
      <div className="finder-bar">
        <span className="finder-crumbs">
          <Icon name="folder" size={15} /> rhiles1 <span className="sep">›</span> projects
        </span>
        <span className="finder-count">{projects.length} items</span>
      </div>

      {!active && (
        <div className="proj-grid">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="proj-card"
              style={{ ["--accent" as string]: p.accent }}
            >
              <button className="proj-open" onClick={() => setOpenIdx(i)} aria-label={`About ${p.name}`}>
                <span className="proj-emoji">{p.emoji}</span>
                <span className="proj-name">{p.name}</span>
                <span className="proj-tag">{p.tag}</span>
                <span className="proj-blurb">{p.blurb}</span>
              </button>
              <ProjectLinks project={p} compact />
            </article>
          ))}
        </div>
      )}

      {active && (
        <div className="proj-detail" style={{ ["--accent" as string]: active.accent }}>
          <button className="back-link" onClick={() => setOpenIdx(null)}>
            ‹ All projects
          </button>
          <div className="proj-detail-head">
            <span className="proj-detail-emoji">{active.emoji}</span>
            <div>
              <h2>{active.name}</h2>
              <p className="proj-tag">{active.tag}</p>
            </div>
          </div>
          <p className="proj-desc">{active.description}</p>
          <ProjectLinks project={active} />

          <h4 className="proj-sub">{active.planned ? "Planned features" : "Highlights"}</h4>
          <ul className="fact-list">
            {active.highlights.map((h) => (
              <li key={h}>
                <Icon name="star" size={14} /> {h}
              </li>
            ))}
          </ul>

          <h4 className="proj-sub">Stack</h4>
          <div className="chips">
            {active.stack.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
