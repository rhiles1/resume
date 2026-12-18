import { useState } from "react";
import { APP_LIST } from "../data/apps";
import { Icon } from "../components/Icon";
import { useWM } from "./windowContext";

export function DesktopIcons() {
  const { openApp } = useWM();
  const [selected, setSelected] = useState<string | null>(null);
  const items = APP_LIST.filter((a) => a.desktop);

  return (
    <div className="desktop-icons" onClick={() => setSelected(null)}>
      {items.map((app) => (
        <button
          key={app.id}
          className={`desk-icon ${selected === app.id ? "selected" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setSelected(app.id);
          }}
          onDoubleClick={() => openApp(app.id)}
          aria-label={`Open ${app.title}`}
        >
          <span className="desk-icon-glyph" style={{ ["--accent" as string]: app.accent }}>
            <Icon name={app.icon} size={30} />
          </span>
          <span className="desk-icon-label">{app.title}</span>
        </button>
      ))}
    </div>
  );
}
