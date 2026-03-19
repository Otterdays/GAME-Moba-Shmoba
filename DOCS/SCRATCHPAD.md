# 📝 League Remixed — Scratchpad

> **Active Memory & Context**.
> This file tracks IMMEDIATE tasks, unfinished steps, and current context.
> Never delete — only append or compact old entries.

---

## 🚨 Current Context (2026-02-18)
- **Objective:** Initialize the project and set up the development environment.
- **Status:** Documentation phase complete. Ready to start Phase 0 implementation.
- **Next Action:** Run `npm create vite` and set up the folder structure.

---

## 📋 Active To-Do List

### Phase 1: Core Engine ✅ COMPLETE
- [x] 1.1 Game loop (fixed timestep)
- [x] 1.2 Pixi.js renderer setup
- [x] 1.3 Scene manager (MenuScene, GameScene)
- [x] 1.4 Camera system (Pan, Zoom, Edge Scroll, Follow)
- [x] 1.5 Input manager (Mouse click/move/scroll, Keyboard WASD)
- [x] 1.6 Event Bus (pub/sub system)
- [x] 1.7 Debug overlay (FPS, entities, camera, mouse — F3 toggle)

### Phase 2: Map & World (NEXT)
- [ ] 2.1 Map data format (JSON)
- [ ] 2.2 Tile rendering system
- [ ] 2.3 Map design — 3-lane MOBA layout
- [ ] 2.4 Navigation grid
- [ ] 2.5 A* pathfinding

### Phase 0: Foundation & Tooling (Completed)
- [x] 0.1 Initialize project with Vite (`npm create vite@latest .`)
- [x] 0.2 Set up folder structure (`client/`, `server/`, `shared/`)
- [x] 0.3 Install dependencies:
    - [x] `pixi.js`
    - [x] `socket.io-client`
    - [x] `howler`
- [x] 0.4 Initialize server project (`server/package.json`)
- [x] 0.5 Create `server/src/index.js`
- [x] 0.6 Configure `vite.config.js` for alias support
- [x] 0.7 Verify dev environment runs (`npm run dev`)
- [x] 0.8 Create launcher script (`launch.bat`)

---

## 🧠 Notes & Ideas
- **Idea:** Use `pnpm` workspace if we want strict monorepo, but standard `npm` with two package.json files might be simpler for the user to understand. Sticking to standard `npm` for now (KISS).
- **Idea:** For the map, maybe start with a simple grid of colored tiles before implementing the full tilemap loader.
- **Reminder:** Don't forget to add `.gitignore` covering `node_modules`, `dist`, `.env`.

---

## 🐛 Active Bugs / Issues
*(None yet)*

---

*Last Updated: 2026-02-18*
