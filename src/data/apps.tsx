import type { ComponentType } from "react";
import { AboutApp } from "../apps/AboutApp";
import { CareerApp } from "../apps/CareerApp";
import { ProjectsApp } from "../apps/ProjectsApp";
import { SkillsApp } from "../apps/SkillsApp";
import { EducationApp } from "../apps/EducationApp";
import { ContactApp } from "../apps/ContactApp";
import { TerminalApp } from "../apps/TerminalApp";
import { ResumeApp } from "../apps/ResumeApp";

export type AppId =
  | "about"
  | "career"
  | "projects"
  | "skills"
  | "education"
  | "contact"
  | "terminal"
  | "resume";

export type AppDef = {
  id: AppId;
  title: string;
  icon: string; // Icon name
  accent: string;
  w: number;
  h: number;
  component: ComponentType;
  desktop?: boolean; // show on desktop
};

export const APP_LIST: AppDef[] = [
  { id: "about", title: "About Me", icon: "user", accent: "#f54e00", w: 460, h: 520, component: AboutApp, desktop: true },
  { id: "projects", title: "Projects", icon: "folder", accent: "#1d4aff", w: 760, h: 560, component: ProjectsApp, desktop: true },
  { id: "career", title: "Career.app", icon: "briefcase", accent: "#30a46c", w: 620, h: 560, component: CareerApp, desktop: true },
  { id: "skills", title: "Skills", icon: "sliders", accent: "#9b51e0", w: 560, h: 520, component: SkillsApp, desktop: true },
  { id: "education", title: "Education", icon: "cap", accent: "#0aa5b5", w: 480, h: 420, component: EducationApp, desktop: true },
  { id: "contact", title: "Contact.app", icon: "mail", accent: "#e8336d", w: 460, h: 460, component: ContactApp, desktop: true },
  { id: "terminal", title: "Terminal", icon: "terminal", accent: "#151515", w: 620, h: 420, component: TerminalApp, desktop: true },
  { id: "resume", title: "Resume.pdf", icon: "doc", accent: "#f1a82c", w: 720, h: 640, component: ResumeApp, desktop: true },
];

export const APPS: Record<AppId, AppDef> = Object.fromEntries(
  APP_LIST.map((a) => [a.id, a]),
) as Record<AppId, AppDef>;
