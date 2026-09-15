import { profile } from "../data/resume";
import { Icon } from "../components/Icon";

export function ResumeApp() {
  return (
    <div className="app resume-app">
      <div className="resume-toolbar">
        <span className="resume-file">
          <Icon name="doc" size={15} /> Rob-Hiles-Resume.pdf
        </span>
        <div className="resume-actions">
          <a className="btn btn-sm" href={profile.resumePdf} target="_blank" rel="noreferrer">
            <Icon name="link" size={14} /> Open tab
          </a>
          <a className="btn btn-sm btn-primary" href={profile.resumePdf} download>
            <Icon name="download" size={14} /> Download
          </a>
        </div>
      </div>
      <object className="resume-frame" data={`${profile.resumePdf}#view=FitH`} type="application/pdf">
        <div className="resume-fallback">
          <p>Your browser can’t preview PDFs inline.</p>
          <a className="btn btn-primary" href={profile.resumePdf} target="_blank" rel="noreferrer">
            <Icon name="download" size={16} /> Download the résumé
          </a>
        </div>
      </object>
    </div>
  );
}
