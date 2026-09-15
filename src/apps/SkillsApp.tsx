import { skills } from "../data/resume";
import { Icon } from "../components/Icon";

export function SkillsApp() {
  return (
    <div className="app skills">
      <div className="app-head">
        <h2><Icon name="sliders" size={18} /> System Preferences</h2>
        <p className="app-sub">The stack I reach for</p>
      </div>

      <div className="skill-grid">
        {skills.map((group) => (
          <section key={group.label} className="skill-card">
            <header className="skill-card-head">
              <span className="skill-card-icon">
                <Icon name={group.icon} size={18} />
              </span>
              <h3>{group.label}</h3>
            </header>
            <div className="chips">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
