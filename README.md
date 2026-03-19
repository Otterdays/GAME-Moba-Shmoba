# ⚔️ League Remixed

> A browser-based 6v6 MOBA inspired by League of Legends & Dota 2 — built with love, pixels, and way too much coffee.

![Status](https://img.shields.io/badge/Status-Pre--Alpha-red)
![Version](https://img.shields.io/badge/Version-0.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎮 What is League Remixed?

**League Remixed** is a free-to-play, browser-based MOBA (Multiplayer Online Battle Arena) game featuring **6v6 team battles** on a classic three-lane map. Pick your champion, coordinate with your team, destroy towers, slay objectives, and obliterate the enemy Nexus!

### ✨ Key Features (Planned)
- 🏟️ **Classic 3-Lane Map** — Top, Mid, Bot lanes with jungle areas
- 🦸 **Unique Champions** — Each with 4 abilities (Q, W, E, R)
- ⚔️ **6v6 Battles** — Coordinate with teammates in real-time
- 🏪 **Item Shop** — Buy items to power up your champion
- 🐉 **Epic Objectives** — Dragon, Baron-equivalent bosses
- 🌫️ **Fog of War** — Strategic vision control
- 🎯 **Matchmaking** — Skill-based matchmaking with MMR
- 🗺️ **Minimap** — Full tactical awareness
- 💬 **Team Chat & Pings** — Communicate with your squad

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ ([Download](https://nodejs.org/))
- **npm** v9+ (included with Node.js)
- A modern browser (Chrome, Firefox, Edge)

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/league-remixed.git
cd league-remixed

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Play
Open your browser and navigate to `http://localhost:5173` 🎮

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Renderer** | Pixi.js (WebGL 2D) — Powered by **Otters-efx-engine** |
| **Build Tool** | Vite |
| **Language** | JavaScript (ES2022+) |
| **Networking** | Socket.io (WebSocket) |
| **Server** | Node.js + Express |
| **Pathfinding** | A* on Navigation Grid |
| **Audio** | Howler.js |
| **State** | Custom ECS (Entity Component System) |

---

## 📁 Project Structure

```
league-remixed/
├── client/                 # Frontend game client
│   ├── src/
│   │   ├── engine/         # Core engine (loop, renderer, camera)
│   │   ├── game/           # Game logic (combat, abilities, items)
│   │   ├── entities/       # Champions, minions, towers, etc.
│   │   ├── map/            # Map, pathfinding, fog of war
│   │   ├── ui/             # HUD, menus, shop, scoreboard
│   │   ├── network/        # Client-side networking
│   │   ├── assets/         # Sprites, sounds, data files
│   │   └── main.js         # Entry point
│   └── index.html
├── server/                 # Backend game server
│   ├── src/
│   │   ├── game/           # Server game state & logic
│   │   ├── matchmaking/    # Queue & MMR system
│   │   ├── lobby/          # Lobby & champion select
│   │   └── index.js        # Server entry point
│   └── package.json
├── shared/                 # Shared code (constants, types, utils)
├── DOCS/                   # Project documentation
└── README.md
```

---

## 📖 Documentation

| Document | Description |
|----------|------------|
| [SUMMARY](DOCS/SUMMARY.md) | Project tracking index |
| [ROADMAP](DOCS/ROADMAP.md) | Development phases & milestones |
| [ARCHITECTURE](DOCS/ARCHITECTURE.md) | Technical architecture deep-dive |
| [GAME DESIGN](DOCS/GAME_DESIGN.md) | Game Design Document (GDD) |
| [CHANGELOG](DOCS/CHANGELOG.md) | Version history |

---

## 🤝 Contributing

We love contributions! Check out the [ROADMAP](DOCS/ROADMAP.md) to see what's being worked on and where help is needed.

---

## 📜 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <b>⚔️ Pick your champion. Control your lane. Destroy their Nexus. ⚔️</b>
</p>
