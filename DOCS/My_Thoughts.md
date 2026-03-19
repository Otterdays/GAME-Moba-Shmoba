# 🧠 League Remixed — My Internal Monologue

> This file logs my reasoning, planning, and architectural decisions.

---

## 2026-02-18: Project Inception

### The Plan
The user wants a browser-based MOBA. This is ambitious but feasible with modern web tech (WebGL/WebGPU). I've chosen **Pixi.js** for the renderer because 2D top-down is the sweet spot for a solo/small team MOBA. 3D adds exponential complexity with assets.

**Architecture Choice:**
I'm going with a **Server-Authoritative** architecture from Day 1.
- **Client:** Dumb renderer. Send inputs, render state.
- **Server:** Physics simulation, collision, game logic.
- **Shared:** Constants, data definitions (Champions, Items), math utils.

If we don't do server-auth now, adding multiplayer later will be impossible (rewriting the whole game).

**Documentation Strategy:**
I've created a very granular **ROADMAP.md** with 12 phases. This is to prevent "feature creep paralysis." By breaking it down into "Phase 1: Moving a rectangle" vs "Phase 12: Ranked Matchmaking", we can actually ship things.

### Next Steps
1. Initialize the project with Vite.
2. Create the folder structure mirroring the architecture.
3. Get a "Hello World" Pixi canvas running.

---
