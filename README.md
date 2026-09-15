# HilesOS — an interactive desktop-OS résumé

A playful, PostHog-inspired retro **operating-system** résumé for **Rob Hiles**, Backend Engineer.
Boot it up, drag the windows around, browse projects in a Finder-style grid, or poke around the
working `Terminal.app`.

![HilesOS desktop](https://img.shields.io/badge/built%20with-Vite%20%2B%20React%20%2B%20TS-1d4aff)

## Features

- 🖥️ **Desktop shell** — menu bar, dock with live "running" indicators, desktop icons, boot sequence
- 🪟 **Real window manager** — draggable, focusable, z-ordered, minimizable & maximizable windows
- 🗂️ **Apps**: About, Career (timeline), Projects (Finder + detail views), Skills, Education, Contact, Résumé (embedded PDF), and a working **Terminal** (`help`, `projects`, `open <app>`, `neofetch`, …)
- 📱 Responsive fallback for small screens
- ⚡ Zero runtime UI dependencies — just React; all styling is hand-written CSS

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Editing content

All résumé content lives in one file: **`src/data/resume.ts`**
(profile, skills, experience, education, projects). Update it and the whole OS updates.

- Apps are registered in `src/data/apps.tsx`.
- The résumé PDF is served from `public/Rob-Hiles-Resume.pdf`.

## Project structure

```
src/
  App.tsx              # boot + OS composition
  data/
    resume.ts          # ← all content
    apps.tsx           # app registry
  os/                  # WindowManager, Window, MenuBar, Dock, Desktop, BootScreen
  apps/                # one component per app window
  components/Icon.tsx  # shared SVG icon set
  index.css            # OS shell styles
  styles/apps.css      # app content styles
```

## Deploy

Static site — deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
