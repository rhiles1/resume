import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { APPS, type AppId } from "../data/apps";

export type WinState = {
  id: number;
  appId: AppId;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

type Ctx = {
  windows: WinState[];
  activeId: number | null;
  openApp: (appId: AppId) => void;
  close: (id: number) => void;
  focus: (id: number) => void;
  minimize: (id: number) => void;
  toggleMax: (id: number) => void;
  move: (id: number, x: number, y: number) => void;
  resize: (id: number, w: number, h: number) => void;
};

const WindowCtx = createContext<Ctx | null>(null);

let idSeq = 1;

function isMobile() {
  return typeof window !== "undefined" && window.innerWidth < 760;
}

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WinState[]>([]);
  const zRef = useRef(10);
  const [activeId, setActiveId] = useState<number | null>(null);

  const focus = useCallback((id: number) => {
    const next = (zRef.current += 1);
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, z: next, minimized: false } : w)));
    setActiveId(id);
  }, []);

  const openApp = useCallback(
    (appId: AppId) => {
      // If already open, just focus it.
      const existing = windows.find((w) => w.appId === appId);
      if (existing) {
        focus(existing.id);
        return;
      }
      const app = APPS[appId];
      const id = idSeq++;
      const mobile = isMobile();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = mobile ? Math.min(vw - 16, app.w) : app.w;
      const h = mobile ? Math.min(vh - 120, app.h) : app.h;
      const offset = (windows.length % 6) * 28;
      const x = mobile ? 8 : Math.max(24, Math.round((vw - w) / 2) - 80 + offset);
      const y = mobile ? 52 : Math.max(40, Math.round((vh - h) / 2) - 40 + offset);
      const next = (zRef.current += 1);
      setWindows((ws) => [
        ...ws,
        { id, appId, x, y, w, h, z: next, minimized: false, maximized: mobile },
      ]);
      setActiveId(id);
    },
    [windows, focus],
  );

  const close = useCallback((id: number) => {
    setWindows((ws) => ws.filter((w) => w.id !== id));
  }, []);

  const minimize = useCallback((id: number) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
    setActiveId((a) => (a === id ? null : a));
  }, []);

  const toggleMax = useCallback((id: number) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)));
  }, []);

  const move = useCallback((id: number, x: number, y: number) => {
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const resize = useCallback((id: number, w: number, h: number) => {
    setWindows((ws) => ws.map((win) => (win.id === id ? { ...win, w, h } : win)));
  }, []);

  const value = useMemo<Ctx>(
    () => ({ windows, activeId, openApp, close, focus, minimize, toggleMax, move, resize }),
    [windows, activeId, openApp, close, focus, minimize, toggleMax, move, resize],
  );

  return <WindowCtx.Provider value={value}>{children}</WindowCtx.Provider>;
}

export function useWM() {
  const ctx = useContext(WindowCtx);
  if (!ctx) throw new Error("useWM must be used within WindowProvider");
  return ctx;
}
