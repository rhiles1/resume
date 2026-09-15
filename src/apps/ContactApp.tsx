import { profile } from "../data/resume";
import { Icon } from "../components/Icon";

const rows = [
  { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "github", label: "GitHub", value: "github.com/rhiles1", href: profile.github },
  { icon: "link", label: "LinkedIn", value: "linkedin.com/in/rob-hiles", href: profile.linkedin },
  { icon: "pin", label: "Location", value: profile.location, href: null },
];

export function ContactApp() {
  return (
    <div className="app contact">
      <div className="app-head">
        <h2><Icon name="mail" size={18} /> Get in touch</h2>
        <p className="app-sub">Open to backend & platform roles.</p>
      </div>

      <ul className="contact-list">
        {rows.map((r) => (
          <li key={r.label} className="contact-row">
            <span className="contact-icon"><Icon name={r.icon} size={18} /></span>
            <span className="contact-label">{r.label}</span>
            {r.href ? (
              <a className="contact-value" href={r.href} target="_blank" rel="noreferrer">
                {r.value}
              </a>
            ) : (
              <span className="contact-value">{r.value}</span>
            )}
          </li>
        ))}
      </ul>

      <a className="btn btn-primary contact-cta" href={`mailto:${profile.email}`}>
        <Icon name="mail" size={16} /> Say hello
      </a>
    </div>
  );
}
