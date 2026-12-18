import { createContext, useContext } from "react";
import type { AppId } from "../data/apps";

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

export type Ctx = {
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

export const WindowCtx = createContext<Ctx | null>(null);

export function useWM() {
  const ctx = useContext(WindowCtx);
  if (!ctx) throw new Error("useWM must be used within WindowProvider");
  return ctx;
}
