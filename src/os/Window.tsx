import { useRef } from "react";
import { APPS } from "../data/apps";
import { useWM, type WinState } from "./WindowManager";
import { Icon } from "../components/Icon";

const MENUBAR_H = 30;

export function Window({ win }: { win: WinState }) {
  const { focus, close, minimize, toggleMax, move, activeId } = useWM();
  const app = APPS[win.appId];
  const Body = app.component;
  const dragState = useRef<{ dx: number; dy: number } | null>(null);
  const isActive = activeId === win.id;

  const onPointerDown = (e: React.PointerEvent) => {
    if (win.maximized) return;
    if ((e.target as HTMLElement).closest(".traffic, button")) return;
    focus(win.id);
    dragState.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current) return;
    const maxX = window.innerWidth - 80;
    const maxY = window.innerHeight - 80;
    const x = Math.min(maxX, Math.max(-win.w + 120, e.clientX - dragState.current.dx));
    const y = Math.min(maxY, Math.max(MENUBAR_H, e.clientY - dragState.current.dy));
    move(win.id, x, y);
  };

  const endDrag = (e: React.PointerEvent) => {
    dragState.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  };

  const style: React.CSSProperties = win.maximized
    ? { left: 0, top: MENUBAR_H, width: "100%", height: `calc(100% - ${MENUBAR_H}px - 86px)`, zIndex: win.z }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };

  return (
    <section
      className={`window ${isActive ? "is-active" : ""} ${win.minimized ? "is-min" : ""}`}
      style={style}
      onMouseDown={() => focus(win.id)}
      role="dialog"
      aria-label={app.title}
    >
      <header
        className="titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => toggleMax(win.id)}
      >
        <div className="traffic">
          <button className="dot dot-close" aria-label="Close" onClick={() => close(win.id)}>
            <span>×</span>
          </button>
          <button className="dot dot-min" aria-label="Minimize" onClick={() => minimize(win.id)}>
            <span>–</span>
          </button>
          <button className="dot dot-max" aria-label="Maximize" onClick={() => toggleMax(win.id)}>
            <span>+</span>
          </button>
        </div>
        <div className="titlebar-title">
          <span className="titlebar-icon" style={{ color: app.accent }}>
            <Icon name={app.icon} size={15} />
          </span>
          {app.title}
        </div>
        <div className="titlebar-spacer" />
      </header>
      <div className="window-body" style={{ ["--accent" as string]: app.accent }}>
        <Body />
      </div>
    </section>
  );
}
