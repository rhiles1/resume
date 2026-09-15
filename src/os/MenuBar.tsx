import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import { useWM } from "./WindowManager";
import { APPS } from "../data/apps";
import { profile } from "../data/resume";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function MenuBar() {
  const { activeId, windows, openApp } = useWM();
  const now = useClock();
  const active = windows.find((w) => w.id === activeId);
  const activeTitle = active ? APPS[active.appId].title : "Finder";

  const day = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  const time = now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  return (
    <div className="menubar">
      <div className="menubar-left">
        <button className="menu-apple" onClick={() => openApp("about")} aria-label="HilesOS menu">
          <Icon name="apple" size={16} />
        </button>
        <strong className="menu-app">{profile.name.split(" ")[0]}OS</strong>
        <span className="menu-item menu-active">{activeTitle}</span>
        <span className="menu-item hide-sm">File</span>
        <span className="menu-item hide-sm">Edit</span>
        <span className="menu-item hide-sm">View</span>
        <span className="menu-item hide-sm" onClick={() => openApp("terminal")} role="button">
          Go
        </span>
      </div>
      <div className="menubar-right">
        <span className="tray hide-sm"><Icon name="battery" size={18} /></span>
        <span className="tray hide-sm"><Icon name="wifi" size={15} /></span>
        <span className="tray"><Icon name="search" size={15} /></span>
        <span className="menu-clock">{day}</span>
        <span className="menu-clock">{time}</span>
      </div>
    </div>
  );
}
