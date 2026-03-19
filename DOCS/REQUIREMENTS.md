# 📋 League Remixed — Requirements

> This document defines the technical and functional requirements for the game.
> Requirements are marked as [MUST], [SHOULD], or [COULD].

---

## 1. Functional Requirements

### 1.1 Game Client
- [MUST] Game runs in a modern web browser without any plugin or download.
- [MUST] Game renders at a stable 60 FPS on a mid-spec machine.
- [MUST] Camera supports pan (WASD / edge scroll), zoom (scroll wheel), and snap-to-champion (Space).
- [MUST] Click-to-move champion movement with A* pathfinding.
- [MUST] Right-click to issue attack orders on enemies.
- [MUST] Q, W, E, R hotkeys activate champion abilities.
- [MUST] D and F hotkeys activate summoner spells.
- [MUST] B hotkey initiates recall (8-second channel to base).
- [MUST] Tab key shows scoreboard.
- [MUST] Enter key opens chat.
- [MUST] Fog of war hides enemy units and map areas.

### 1.2 Champions
- [MUST] Each champion has 4 unique abilities (Q, W, E, R).
- [MUST] Abilities have cooldowns, mana costs, and ranges.
- [MUST] Abilities level up when the player allocates an ability point (max level 18 grants 1 point per level; abilities max at rank 5, R at rank 3).
- [MUST] Champions have a base stat system with per-level scaling.
- [MUST] Champions die and respawn with a time-based death timer.
- [SHOULD] Champion death timer increases as the game progresses.

### 1.3 Map & World
- [MUST] 3-lane MOBA map with jungle areas and river.
- [MUST] Both teams have a base with a Nexus.
- [MUST] Each lane has outer, inner, and nexus towers (per team = 3 towers × 3 lanes + 2 nexus towers = 11 towers per team).
- [MUST] Each lane has an inhibitor structure inside the base.
- [MUST] Minion waves spawn every 30 seconds from each base into all 3 lanes.
- [MUST] Jungle camps spawn at game start and respawn on timers.
- [MUST] Dragon and Baron-equivalent objectives exist in the river.

### 1.4 Combat
- [MUST] Physical, magical, and true damage types with appropriate reduction formulas.
- [MUST] Auto-attack system with attack speed timer.
- [MUST] Champions earn gold and XP for defeating enemies.
- [MUST] Gold can be spent in the item shop to improve champion stats.
- [MUST] Crowd control (stun, slow, root) applied by abilities.
- [MUST] Kill feed shows kill events in real time.

### 1.5 Economy & Items
- [MUST] Item shop is accessible during any recall or while in the fountain.
- [MUST] 30+ items available at launch across all categories.
- [MUST] Items modify champion stats (AD, AP, HP, armor, MR, AS, CDR, MS).
- [SHOULD] Some items have unique passive or active effects.
- [SHOULD] Item recipes allow combining components into completed items.

### 1.6 Networking & Multiplayer
- [MUST] 12 players can play simultaneously in one game instance.
- [MUST] Game state is server-authoritative.
- [MUST] Real-time updates broadcast at ≥ 20 Hz.
- [MUST] Client-side prediction for local champion movement.
- [MUST] Players can reconnect to a game in progress within the reconnect window.
- [SHOULD] Ping and latency display is available to the player.
- [SHOULD] Light anti-cheat: server validates all critical game actions.

### 1.7 Matchmaking
- [MUST] Players can queue for a match by pressing "Play."
- [MUST] Server matches 12 players of similar skill level.
- [MUST] Match found notification requires player to accept or decline within 45 seconds.
- [SHOULD] MMR/ELO rating is updated after each match.
- [SHOULD] Ranked mode uses a visible LP/tier system (Iron → Diamond → Master).
- [COULD] Party queue allows 2-6 friends to queue together.

### 1.8 Main Menu & Lobby
- [MUST] Main menu screen with navigation to Play, Champions, Settings, Profile.
- [MUST] Champion select screen where each player picks a champion.
- [MUST] Loading screen shows player names and their picked champions.
- [MUST] Post-game screen shows K/D/A, CS, and damage dealt per player.
- [SHOULD] Ranked champion select includes pick-ban phase (each player bans 1, picks 1).

---

## 2. Non-Functional Requirements

### 2.1 Performance
| Metric | Target |
|--------|--------|
| Game render framerate | Stable 60 FPS (on discrete GPU) / 30 FPS minimum (integrated GPU) |
| Server tick rate | 60 Hz (simulation), 20 Hz (broadcast) |
| Network round-trip | <150ms for acceptable play experience |
| Client memory usage | <512 MB RAM |
| Initial load time | <10 seconds on a 50 Mbps connection |
| Texture atlas size | 2048×2048px max per atlas |

### 2.2 Scalability
- [MUST] Game server handles 12 concurrent connections per instance.
- [SHOULD] Architecture supports horizontal scaling (multiple server instances).
- [COULD] Load balancer distributes matchmaking across server instances.

### 2.3 Compatibility

| Browser | Minimum Version | Support Level |
|---------|----------------|---------------|
| Chrome | 100+ | Full |
| Firefox | 100+ | Full |
| Edge (Chromium) | 100+ | Full |
| Safari | 16+ | Best-effort |
| Mobile Chrome | 110+ | Best-effort |

- [MUST] Requires WebGL 1.0 support (for Pixi.js rendering).
- [SHOULD] Degrades gracefully if WebGL 2.0 is unavailable.
- [COULD] Touch/mobile controls as a stretch goal.

### 2.4 Security
- [MUST] Server validates all inputs — never trust the client for game-critical state.
- [MUST] Rate limiting on all WebSocket message types.
- [MUST] No sensitive data exposed in client-side code.
- [SHOULD] Basic session token system for player authentication.
- [COULD] Anti-cheat heuristics to detect abnormal action rates.

### 2.5 Accessibility
- [SHOULD] All key bindings are remappable.
- [SHOULD] Colorblind mode (recolor team indicators).
- [SHOULD] UI font scaling option.
- [COULD] Screen reader support for menu elements.

---

## 3. Technical Requirements

### 3.1 Development Environment
- **OS:** Windows 10/11 (primary), Mac/Linux (compatible)
- **Node.js:** v18.0 or higher (LTS)
- **npm:** v9.0 or higher
- **Browser:** Chrome 100+ for development
- **Code editor:** VS Code (recommended)

### 3.2 Dependencies (Planned)

| Package | Version | Purpose |
|---------|---------|---------|
| `pixi.js` | ^8.x | 2D WebGL renderer |
| `howler.js` | ^2.x | Audio playback |
| `socket.io-client` | ^4.x | WebSocket client |
| `vite` | ^5.x | Build tool + dev server |
| `socket.io` | ^4.x | WebSocket server |
| `express` | ^4.x | HTTP server |

### 3.3 File Size Budgets

| Asset Type | Budget |
|-----------|--------|
| Initial JS bundle | < 500 KB gzipped |
| Per-champion sprite atlas | < 2 MB |
| Map texture atlas | < 4 MB |
| Music (compressed OGG) | < 5 MB per track |
| SFX total | < 20 MB |

---

## 4. Out of Scope (Won't Build Unless Explicitly Scoped)

- Native mobile application (iOS/Android)
- 3D graphics / Three.js migration
- Social features (friends list, clans, achievements) — Phase 2+
- Microtransactions / skins system — Phase 2+
- Observer/spectator mode — Phase 2+
- Replay system — Phase 2+
- Voice chat — Phase 2+
- Tournaments / esports bracket support — Phase 3+

---

*Last Updated: 2026-02-18*
