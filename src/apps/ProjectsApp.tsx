import { useState } from "react";
import { projects } from "../data/resume";
import { Icon } from "../components/Icon";

export function ProjectsApp() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const active = openIdx != null ? projects[openIdx] : null;

  return (
    <div className="app projects">
      <div className="finder-bar">
        <span className="finder-crumbs">
          <Icon name="folder" size={15} /> rhiles1 <span className="sep">›</span> open-source
        </span>
        <span className="finder-count">{projects.length} items</span>
      </div>

      {!active && (
        <div className="proj-grid">
          {projects.map((p, i) => (
            <button
              key={p.name}
              className="proj-card"
              style={{ ["--accent" as string]: p.accent }}
              onDoubleClick={() => setOpenIdx(i)}
              onClick={() => setOpenIdx(i)}
            >
              <span className="proj-emoji">{p.emoji}</span>
              <span className="proj-name">{p.name}</span>
              <span className="proj-tag">{p.tag}</span>
              <span className="proj-blurb">{p.blurb}</span>
            </button>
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

          <h4 className="proj-sub">Highlights</h4>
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

          <a className="btn btn-primary proj-cta" href={active.repo} target="_blank" rel="noreferrer">
            <Icon name="github" size={16} /> View on GitHub
          </a>
        </div>
      )}
    </div>
  );
}
