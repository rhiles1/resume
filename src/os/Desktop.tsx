import { useState } from "react";
import { DesktopIcons } from "./DesktopIcons";
import { Window } from "./Window";
import { useWM } from "./windowContext";
import { profile } from "../data/resume";
import { Icon } from "../components/Icon";

export function Desktop() {
  const { windows, openApp } = useWM();
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <main className="desktop">
      <div className="wallpaper" aria-hidden="true">
        <span className="doodle d1">{"{ }"}</span>
        <span className="doodle d2">&lt;/&gt;</span>
        <span className="doodle d3">~$</span>
        <span className="doodle d4">●</span>
        <span className="doodle d5">★</span>
        <span className="blob blob-a" />
        <span className="blob blob-b" />
        <span className="blob blob-c" />
      </div>

      <DesktopIcons />

      {showWelcome && (
        <div className="welcome">
          <button className="welcome-close" onClick={() => setShowWelcome(false)} aria-label="Dismiss">
            ×
          </button>
          <div className="welcome-kicker">
            <span className="welcome-wave">👋</span> welcome to
          </div>
          <h1 className="welcome-title">
            Hiles
            <span className="welcome-os">OS</span>
          </h1>
          <p className="welcome-sub">{profile.name} · {profile.title}</p>
          <p className="welcome-tag">{profile.tagline}</p>
          <div className="welcome-actions">
            <button className="btn btn-primary" onClick={() => openApp("about")}>
              <Icon name="user" size={16} /> About me
            </button>
            <button className="btn" onClick={() => openApp("projects")}>
              <Icon name="folder" size={16} /> Projects
            </button>
            <button className="btn" onClick={() => openApp("resume")}>
              <Icon name="doc" size={16} /> Résumé
            </button>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="link" size={16} /> LinkedIn
            </a>
          </div>
          <p className="welcome-hint">Double-click an icon · or try the Terminal 👾</p>
        </div>
      )}

      {windows.map((w) => (
        <Window key={w.id} win={w} />
      ))}
    </main>
  );
}
