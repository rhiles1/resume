import { APP_LIST } from "../data/apps";
import { Icon } from "../components/Icon";
import { useWM } from "./WindowManager";

export function Dock() {
  const { openApp, windows, focus } = useWM();
  const openIds = new Set(windows.map((w) => w.appId));

  return (
    <nav className="dock" aria-label="Dock">
      <div className="dock-inner">
        {APP_LIST.map((app) => {
          const isOpen = openIds.has(app.id);
          return (
            <button
              key={app.id}
              className="dock-item"
              style={{ ["--accent" as string]: app.accent }}
              onClick={() => {
                const existing = windows.find((w) => w.appId === app.id);
                if (existing) focus(existing.id);
                else openApp(app.id);
              }}
              aria-label={app.title}
              data-tip={app.title}
            >
              <span className="dock-tile">
                <Icon name={app.icon} size={26} />
              </span>
              <span className={`dock-dot ${isOpen ? "on" : ""}`} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
