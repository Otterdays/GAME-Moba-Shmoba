# 🗺️ League Remixed — Development Roadmap

> Granular, phased development plan. Each phase builds on the previous.
> Estimated sprints are 1-2 weeks each. Total estimated timeline: ~8-12 months.

---

## Legend
- ⬜ Not Started
- 🟡 In Progress
- ✅ Completed
- 🔴 Blocked
- ⭐ Milestone

---

## Overview

| Phase | Name | Sprints | Status |
|-------|------|---------|--------|
| 0 | [Foundation & Tooling](#phase-0-foundation--tooling) | 1 | ⬜ |
| 1 | [Core Engine](#phase-1-core-engine) | 2 | ⬜ |
| 2 | [Map & World](#phase-2-map--world) | 2 | ⬜ |
| 3 | [Entity System](#phase-3-entity-system) | 2 | ⬜ |
| 4 | [Combat & Abilities](#phase-4-combat--abilities) | 3 | ⬜ |
| 5 | [Game Flow & Objectives](#phase-5-game-flow--objectives) | 2 | ⬜ |
| 6 | [Items & Shop](#phase-6-items--shop) | 2 | ⬜ |
| 7 | [UI / HUD](#phase-7-ui--hud) | 3 | ⬜ |
| 8 | [Main Menu & Lobby](#phase-8-main-menu--lobby) | 2 | ⬜ |
| 9 | [Networking & Multiplayer](#phase-9-networking--multiplayer) | 4 | ⬜ |
| 10 | [Matchmaking](#phase-10-matchmaking) | 2 | ⬜ |
| 11 | [Content & Champions](#phase-11-content--champions) | 4 | ⬜ |
| 12 | [Polish & Launch Prep](#phase-12-polish--launch-prep) | 4 | ⬜ |

---

## Phase 0: Foundation & Tooling
> **Goal:** Project scaffolding, dev environment, and documentation.

| # | Task | Details | Status |
|---|------|---------|--------|
| 0.1 | Initialize project with Vite | `npx create-vite` with vanilla JS template | ⬜ |
| 0.2 | Set up monorepo structure | Create `client/`, `server/`, `shared/` directories | ⬜ |
| 0.3 | Install core dependencies | Pixi.js, Socket.io-client, Howler.js | ⬜ |
| 0.4 | Set up server project | Node.js + Express + Socket.io server | ⬜ |
| 0.5 | Configure ESLint & Prettier | Consistent code style across project | ⬜ |
| 0.6 | Create documentation skeleton | All DOCS/ files initialized | ⬜ |
| 0.7 | Set up Git & .gitignore | Version control configuration | ⬜ |
| 0.8 | Create basic dev scripts | `npm run dev`, `npm run server`, `npm run dev:all` | ⬜ |
| | ⭐ **Milestone: Dev Environment Ready** | Can run `npm run dev` and see blank canvas | |

---

## Phase 1: Core Engine
> **Goal:** Game loop, rendering pipeline, camera, and input handling.

| # | Task | Details | Status |
|---|------|---------|--------|
| 1.1 | Game loop (fixed timestep) | 60 FPS fixed update + variable render. `requestAnimationFrame` with delta accumulator | ⬜ |
| 1.2 | Pixi.js renderer setup | Initialize Pixi Application, configure WebGL canvas, handle resize | ⬜ |
| 1.3 | Scene manager | Stack-based scene system (MenuScene, GameScene, LoadingScene) | ⬜ |
| 1.4 | Camera system | Pan (WASD + edge scroll), zoom (scroll wheel), follow target, bounds clamping | ⬜ |
| 1.5 | Input manager | Mouse (click, right-click, hover), keyboard (hotkeys), unified input state | ⬜ |
| 1.6 | Asset loader | Sprite sheets, textures, audio files, JSON data. Loading progress events | ⬜ |
| 1.7 | Audio manager | Background music, SFX channels, volume control. Using Howler.js | ⬜ |
| 1.8 | Debug overlay | FPS counter, entity count, cursor position, toggle with F3 | ⬜ |
| 1.9 | Event bus | Pub/sub system for decoupled game events | ⬜ |
| | ⭐ **Milestone: Engine Running** | Canvas renders, camera pans/zooms, input works | |

### 1.x Subtask Breakdown — Game Loop (1.1)
```
1.1.1 - Create GameLoop class with start/stop
1.1.2 - Implement fixed timestep (16.67ms tick)
1.1.3 - Separate update(dt) and render(interpolation) callbacks
1.1.4 - Add performance monitoring (frame time tracking)
1.1.5 - Handle tab visibility (pause when hidden)
```

### 1.x Subtask Breakdown — Camera (1.4)
```
1.4.1 - Camera class with position, zoom, viewport
1.4.2 - WASD panning with configurable speed
1.4.3 - Edge-of-screen scrolling (mouse near edges)
1.4.4 - Mouse wheel zoom (min/max bounds)
1.4.5 - Screen-to-world coordinate conversion
1.4.6 - World-to-screen coordinate conversion
1.4.7 - Camera bounds (clamp to map edges)
1.4.8 - Smooth follow target (lerp to champion)
1.4.9 - Camera snap to location (spacebar = snap to champion)
```

---

## Phase 2: Map & World
> **Goal:** Playable map with pathfinding, collision, and fog of war.

| # | Task | Details | Status |
|---|------|---------|--------|
| 2.1 | Map data format | JSON-based map definition (tiles, layers, spawn points, objectives) | ⬜ |
| 2.2 | Tile rendering system | Ground layer, decoration layer, obstacle layer | ⬜ |
| 2.3 | Map design — 3-lane layout | Classic MOBA layout: 3 lanes, jungle quadrants, river, bases | ⬜ |
| 2.4 | Navigation grid | Walkable/non-walkable cell grid over the map | ⬜ |
| 2.5 | A* pathfinding | Pathfinding on nav grid with path smoothing | ⬜ |
| 2.6 | Collision system | Entity-to-obstacle and entity-to-entity collision detection | ⬜ |
| 2.7 | Brush/Grass system | Areas that hide champions from enemy vision | ⬜ |
| 2.8 | Fog of War | Per-team vision system; unexplored, fogged, visible states | ⬜ |
| 2.9 | Minimap | Scaled-down map view with entity indicators, camera rect | ⬜ |
| 2.10 | Map editor (stretch) | Simple tool to paint tiles and set properties | ⬜ |
| | ⭐ **Milestone: Navigable Map** | Can click-to-move a unit around a MOBA map with fog | |

### 2.x Subtask Breakdown — Pathfinding (2.5)
```
2.5.1 - Implement A* algorithm on grid
2.5.2 - Path request queue (handle many entities)
2.5.3 - Path smoothing (remove unnecessary waypoints)
2.5.4 - Dynamic obstacle avoidance
2.5.5 - Path visualization (debug mode)
2.5.6 - Click-to-move integration with path result
```

### 2.x Subtask Breakdown — Fog of War (2.8)
```
2.8.1 - Vision source component (range, type)
2.8.2 - Team-based visibility grid
2.8.3 - Fog rendering (dark overlay with cutouts)
2.8.4 - Explored vs unexplored states
2.8.5 - Vision updates per tick
2.8.6 - Hide enemy entities in fog
2.8.7 - Reveal wards/abilities interaction
```

---

## Phase 3: Entity System
> **Goal:** All game entities — champions, minions, towers, camps.

| # | Task | Details | Status |
|---|------|---------|--------|
| 3.1 | ECS architecture | Entity-Component-System pattern. Entities have components, systems process them | ⬜ |
| 3.2 | Base entity class | ID, position, team, components map, active/inactive state | ⬜ |
| 3.3 | Champion entity | Stats (HP, MP, AD, AP, Armor, MR, AS, MS), level, abilities, inventory | ⬜ |
| 3.4 | Champion movement | Click-to-move with pathfinding, move speed, movement commands | ⬜ |
| 3.5 | Champion animations | State machine: idle, walk, attack, cast, death, recall | ⬜ |
| 3.6 | Sprite & animation system | Sprite sheet loading, frame animation, directional sprites | ⬜ |
| 3.7 | Health bar rendering | Floating HP/MP bars above entities, team-colored | ⬜ |
| 3.8 | Minion entity | Lane-assigned, auto-walk lane path, basic AI (attack nearest enemy) | ⬜ |
| 3.9 | Minion types | Melee minion, caster minion, siege/cannon minion | ⬜ |
| 3.10 | Tower entity | Lane-assigned, attack range, target priority, HP, damage | ⬜ |
| 3.11 | Inhibitor entity | Lane gate structure, respawns after time when destroyed | ⬜ |
| 3.12 | Nexus entity | Core structure, destruction = game over | ⬜ |
| 3.13 | Jungle camp entity | Neutral monsters with leash range, reset behavior | ⬜ |
| 3.14 | Ward entity | Placed by players, grants vision, has HP, timed lifespan | ⬜ |
| | ⭐ **Milestone: Populated Map** | Champions, minions, and towers exist on the map | |

### 3.x Subtask Breakdown — Champion (3.3)
```
3.3.1 - Champion data schema (JSON): base stats, growth stats, abilities
3.3.2 - Champion factory (create from data)
3.3.3 - Stat calculation (base + per-level growth + item bonuses)
3.3.4 - Resource system (Mana, Energy, or Rage variants)
3.3.5 - Champion selection data (name, title, splash art, role)
```

### 3.x Subtask Breakdown — Minion AI (3.8)
```
3.8.1 - Lane waypoint path (spawn → lane → enemy base)
3.8.2 - Aggro system (detect enemies in range)
3.8.3 - Target priority (minion < champion attacking ally < tower)
3.8.4 - Attack animation and damage dealing
3.8.5 - Death and gold/XP reward to killer
3.8.6 - Last-hitting mechanic
```

---

## Phase 4: Combat & Abilities
> **Goal:** Full combat system — auto attacks, abilities, damage, CC, death.

| # | Task | Details | Status |
|---|------|---------|--------|
| 4.1 | Auto-attack system | Right-click to attack, attack speed timer, attack range check | ⬜ |
| 4.2 | Damage calculation | Physical / Magical / True damage. Armor & MR reduction formulas | ⬜ |
| 4.3 | Attack-move command | A-click: move but attack nearest enemy on sight | ⬜ |
| 4.4 | Ability system framework | Ability base class: cooldown, mana cost, range, cast time, effect | ⬜ |
| 4.5 | Ability types — Targeted | Point-and-click abilities (target an enemy) | ⬜ |
| 4.6 | Ability types — Skillshot | Linear projectile abilities (aim direction) | ⬜ |
| 4.7 | Ability types — AoE | Area of effect (circle, cone, rectangle) | ⬜ |
| 4.8 | Ability types — Self/Buff | Self-cast buffs, shields, heals | ⬜ |
| 4.9 | Ability types — Dash/Blink | Movement abilities (dashes, teleports) | ⬜ |
| 4.10 | Projectile system | Projectile entity: speed, collision, homing vs linear | ⬜ |
| 4.11 | Crowd Control (CC) | Stun, slow, root, silence, knock-up, suppress | ⬜ |
| 4.12 | Buff/Debuff system | Timed effects with stacking rules, visual indicators | ⬜ |
| 4.13 | Death system | Death animation, death timer, gray screen, respawn | ⬜ |
| 4.14 | Respawn system | Increasing death timers, respawn at fountain, invulnerability | ⬜ |
| 4.15 | Experience & leveling | XP from minions/kills/assists, level up stat increases, ability points | ⬜ |
| 4.16 | Gold system | Gold from CS, kills, assists, passive income, shared gold | ⬜ |
| 4.17 | Critical strike system | Crit chance, crit damage multiplier | ⬜ |
| 4.18 | Lifesteal & spell vamp | Healing from damage dealt | ⬜ |
| 4.19 | Cooldown reduction | CDR stat affecting ability cooldowns | ⬜ |
| | ⭐ **Milestone: Combat Functional** | Champions can fight, use abilities, die, and respawn | |

### 4.x Subtask Breakdown — Damage Calc (4.2)
```
4.2.1 - Physical damage formula: damage * (100 / (100 + armor))
4.2.2 - Magical damage formula: damage * (100 / (100 + magicResist))
4.2.3 - True damage (ignores resistances)
4.2.4 - Armor/MR penetration (flat + percentage)
4.2.5 - Damage type enum and damage event object
4.2.6 - Damage number popups (floating combat text)
4.2.7 - Damage logging for death recap
```

### 4.x Subtask Breakdown — Ability Framework (4.4)
```
4.4.1 - Ability base class (name, key, icon, description)
4.4.2 - Cooldown manager (per ability, with CDR)
4.4.3 - Mana cost check and deduction
4.4.4 - Range validation
4.4.5 - Cast time / channel system
4.4.6 - Ability rank system (1-5 ranks, R has 3 ranks)
4.4.7 - Ability effects pipeline (damage, CC, buff, etc.)
4.4.8 - Indicator system (range circle, skillshot line, AoE preview)
```

---

## Phase 5: Game Flow & Objectives
> **Goal:** A complete single game from start to finish.

| # | Task | Details | Status |
|---|------|---------|--------|
| 5.1 | Game state machine | Pre-game → Loading → In-Game → Post-Game states | ⬜ |
| 5.2 | Minion wave spawning | Timed waves per lane (every 30s), composition changes over time | ⬜ |
| 5.3 | Tower target priority | Tower aggro rules: closest minion, then champion if attacking ally | ⬜ |
| 5.4 | Lane pushing logic | Minion waves determine lane pressure | ⬜ |
| 5.5 | Structure destruction chain | Outer → Inner → Inhib → Nexus towers → Nexus | ⬜ |
| 5.6 | Super minions | Spawn when inhibitor destroyed | ⬜ |
| 5.7 | Jungle camp spawns | Initial spawn timers, respawn timers, camp types | ⬜ |
| 5.8 | Dragon objective | Elemental buffs, team-wide rewards | ⬜ |
| 5.9 | Baron objective | Team buff (empowered recall, minion buff) | ⬜ |
| 5.10 | Rift Herald equivalent | Summonable siege creature | ⬜ |
| 5.11 | Fountain healing | Rapid heal/mana regen in spawn | ⬜ |
| 5.12 | Recall (Teleport to base) | 8-second channel, interrupted by damage | ⬜ |
| 5.13 | Win/Loss conditions | Nexus destroyed = game over | ⬜ |
| 5.14 | Game timer | Elapsed time display, affects minion/objective scaling | ⬜ |
| 5.15 | Kill feed / event log | On-screen notifications for kills, towers, objectives | ⬜ |
| 5.16 | Surrender vote | Team vote to forfeit (available after 15 min) | ⬜ |
| | ⭐ **Milestone: Playable Game** | A full single-player game can be played start-to-finish vs AI | |

---

## Phase 6: Items & Shop
> **Goal:** Full item system with shop UI and stat modification.

| # | Task | Details | Status |
|---|------|---------|--------|
| 6.1 | Item data schema | JSON: name, cost, stats, passive, active, components, icon | ⬜ |
| 6.2 | Item database | Create 30-50 items across categories (AD, AP, Tank, Support, Boots) | ⬜ |
| 6.3 | Shop UI panel | Open with hotkey, category tabs, search, item details | ⬜ |
| 6.4 | Buy/Sell system | Gold check, inventory management, sell for partial refund | ⬜ |
| 6.5 | Item stat bonuses | Items modify champion stats when held | ⬜ |
| 6.6 | Item recipes | Combine components into completed items | ⬜ |
| 6.7 | Active item abilities | Items with activatable effects (cooldowns) | ⬜ |
| 6.8 | Passive item effects | Unique passives, named passives (don't stack) | ⬜ |
| 6.9 | Recommended items | Per-champion suggested builds | ⬜ |
| 6.10 | Inventory UI (HUD) | 6-slot inventory display with item icons | ⬜ |
| 6.11 | Trinket slot | Free ward/sweeper slot | ⬜ |
| 6.12 | Boots tier system | Tier 1 boots → Tier 2 upgrade options | ⬜ |
| | ⭐ **Milestone: Shop Complete** | Players can buy/sell items that affect gameplay | |

---

## Phase 7: UI / HUD
> **Goal:** Complete in-game interface.

| # | Task | Details | Status |
|---|------|---------|--------|
| 7.1 | Champion HUD bar | Bottom-center: HP/MP bars, portrait, level, stats | ⬜ |
| 7.2 | Ability bar | QWER ability icons with cooldown overlays, mana cost, key hints | ⬜ |
| 7.3 | Summoner spell slots | D and F spell slots with cooldowns | ⬜ |
| 7.4 | Inventory display | 6 item slots + trinket slot | ⬜ |
| 7.5 | Gold display | Current gold amount with income indicator | ⬜ |
| 7.6 | Minimap (enhanced) | Team icons, ping markers, objective timers, camera drag | ⬜ |
| 7.7 | Scoreboard (Tab) | All 12 players: K/D/A, CS, items, gold, level | ⬜ |
| 7.8 | Kill notifications | "[Player] has slain [Player]" banner, multi-kill callouts | ⬜ |
| 7.9 | Objective notifications | "Dragon Slain!", "Tower Destroyed" announcements | ⬜ |
| 7.10 | Level-up notification | Ability point indicator, stat increase display | ⬜ |
| 7.11 | Death screen | Gray overlay, death timer countdown, death recap | ⬜ |
| 7.12 | Chat box | Team chat, all chat, system messages | ⬜ |
| 7.13 | Ping system | Alt-click for danger, on-my-way, assist, enemy | ⬜ |
| 7.14 | Settings menu (in-game) | Keybinds, volume, display options. ESC to toggle | ⬜ |
| 7.15 | Target info panel | Click enemy/ally: show stats, items, buffs | ⬜ |
| 7.16 | Tooltip system | Hover tooltips for abilities, items, stats | ⬜ |
| 7.17 | Cursor system | Context-sensitive cursors (move, attack, ability target) | ⬜ |
| | ⭐ **Milestone: Full HUD** | Player has complete game information at their fingertips | |

---

## Phase 8: Main Menu & Lobby
> **Goal:** Complete out-of-game experience.

| # | Task | Details | Status |
|---|------|---------|--------|
| 8.1 | Main menu screen | Animated background, Play button, navigation | ⬜ |
| 8.2 | Play mode selection | Quick Play, Ranked, Custom Game, Practice/AI | ⬜ |
| 8.3 | Champion select screen | Champion grid, pick/ban phase (ranked), role selection | ⬜ |
| 8.4 | Champion select — pick UI | Team display, timer, lock-in button, champion search | ⬜ |
| 8.5 | Champion select — ban phase | Each player bans 1 champion (ranked mode) | ⬜ |
| 8.6 | Loading screen | Champion splash arts, summoner names, loading bars | ⬜ |
| 8.7 | Post-game screen | Stats summary, K/D/A, damage charts, gold graph | ⬜ |
| 8.8 | Champions collection | Browse all champions: abilities, lore, stats | ⬜ |
| 8.9 | Profile page | Match history, stats, rank, most played champions | ⬜ |
| 8.10 | Settings screen | Graphics, audio, keybinds, account | ⬜ |
| 8.11 | Lobby / Party system | Invite friends, party chat, ready check | ⬜ |
| 8.12 | Custom game lobby | Choose map, set team size, invite players, add bots | ⬜ |
| 8.13 | Tutorial / How to Play | Guided tutorial for new players | ⬜ |
| | ⭐ **Milestone: Full Menu Flow** | Player can navigate menu → queue → champ select → game → post-game | |

---

## Phase 9: Networking & Multiplayer
> **Goal:** Real-time 6v6 multiplayer with server authority.

| # | Task | Details | Status |
|---|------|---------|--------|
| 9.1 | Socket.io server setup | WebSocket server with room management | ⬜ |
| 9.2 | Connection manager | Client connect/disconnect, heartbeat, timeout | ⬜ |
| 9.3 | Server-authoritative game state | All game logic runs on server, clients receive updates | ⬜ |
| 9.4 | State snapshot system | Server broadcasts game state at 20-30 Hz | ⬜ |
| 9.5 | Client-side prediction | Predict movement locally, reconcile with server | ⬜ |
| 9.6 | Entity interpolation | Smooth other players between server updates | ⬜ |
| 9.7 | Input sending | Client sends inputs (move, attack, ability) to server | ⬜ |
| 9.8 | Lag compensation | Server rewinds time for hit detection | ⬜ |
| 9.9 | Lobby networking | Create/join rooms, ready check, team assignment | ⬜ |
| 9.10 | Champion select sync | Synchronized pick/ban phase over network | ⬜ |
| 9.11 | In-game chat | Real-time team/all chat messages | ⬜ |
| 9.12 | Ping sync | Smart pings broadcast to team | ⬜ |
| 9.13 | Reconnection | Allow disconnected players to rejoin in-progress games | ⬜ |
| 9.14 | Anti-cheat basics | Server validation, rate limiting, sanity checks | ⬜ |
| 9.15 | Network debug tools | Latency display, packet loss sim, net graph | ⬜ |
| | ⭐ **Milestone: Multiplayer Working** | 12 players can play together in real-time | |

### 9.x Subtask Breakdown — Client Prediction (9.5)
```
9.5.1 - Input buffer (store last N inputs with timestamps)
9.5.2 - Predict local champion movement immediately
9.5.3 - Receive server state with input acknowledgment
9.5.4 - Reconcile: replay un-acked inputs on server state
9.5.5 - Smooth correction (avoid teleporting on small errors)
```

---

## Phase 10: Matchmaking
> **Goal:** Automated skill-based matchmaking.

| # | Task | Details | Status |
|---|------|---------|--------|
| 10.1 | Player accounts | Username, password hash, session tokens (or guest mode) | ⬜ |
| 10.2 | MMR system | Hidden matchmaking rating, ELO-style adjustments | ⬜ |
| 10.3 | Queue system | Add to queue → search for match → pop when found | ⬜ |
| 10.4 | Match creation | Group 12 players of similar MMR into a match | ⬜ |
| 10.5 | Queue UI | "Finding Match..." with timer, estimated wait, cancel button | ⬜ |
| 10.6 | Match found popup | Accept/Decline with countdown timer | ⬜ |
| 10.7 | Dodge penalties | Penalty for declining or leaving champion select | ⬜ |
| 10.8 | Party queue | Groups of 2-6 queue together, averaged MMR | ⬜ |
| 10.9 | Role preference | Select preferred roles (Top, Jungle, Mid, ADC, Support, Fill) | ⬜ |
| 10.10 | Ranked tiers | Iron → Bronze → Silver → Gold → Platinum → Diamond → Master | ⬜ |
| 10.11 | LP system | League Points for ranked progression | ⬜ |
| 10.12 | Promotion series | Best-of-3 / best-of-5 for tier promotions | ⬜ |
| | ⭐ **Milestone: Matchmaking Live** | Players can queue and get matched with similar-skill opponents | |

---

## Phase 11: Content & Champions
> **Goal:** Enough content for a fun, varied game.

| # | Task | Details | Status |
|---|------|---------|--------|
| 11.1 | Champion template system | Data-driven champion creation pipeline | ⬜ |
| 11.2 | Champion #1 — Warrior (melee AD) | Tank/bruiser archetype. Straightforward kit. | ⬜ |
| 11.3 | Champion #2 — Mage (ranged AP) | Burst/control mage. Skillshot-heavy kit. | ⬜ |
| 11.4 | Champion #3 — Marksman (ranged AD) | ADC archetype. Auto-attack focused. | ⬜ |
| 11.5 | Champion #4 — Assassin (melee AP/AD) | High burst, high mobility, squishy. | ⬜ |
| 11.6 | Champion #5 — Tank (melee) | High HP/Armor/MR, CC-heavy kit. | ⬜ |
| 11.7 | Champion #6 — Support (ranged) | Heals, shields, CC, utility. | ⬜ |
| 11.8 | Champion #7-12 | Additional champions for roster variety | ⬜ |
| 11.9 | Summoner spells | Flash, Heal, Ignite, Teleport, Barrier, Exhaust, Smite | ⬜ |
| 11.10 | Champion sprites/art | Walk, idle, attack, ability, death animations per champion | ⬜ |
| 11.11 | Map art — terrain | Ground textures, walls, grass, river, decorations | ⬜ |
| 11.12 | Map art — structures | Tower, inhibitor, nexus art assets | ⬜ |
| 11.13 | Sound effects | Attack SFX, ability SFX, ambient, UI sounds | ⬜ |
| 11.14 | Music | Menu theme, in-game ambient, victory/defeat stingers | ⬜ |
| 11.15 | Announcer voice lines | "First Blood!", "Double Kill!", "Ace!" | ⬜ |
| | ⭐ **Milestone: Content Complete (MVP)** | 6-12 champions, full map art, SFX, music | |

---

## Phase 12: Polish & Launch Prep
> **Goal:** Game ready for public play.

| # | Task | Details | Status |
|---|------|---------|--------|
| 12.1 | Performance optimization | Rendering batching, object pooling, lazy loading | ⬜ |
| 12.2 | Memory management | Asset unloading, entity cleanup, leak detection | ⬜ |
| 12.3 | Bug fixing pass | Comprehensive QA and bug squash | ⬜ |
| 12.4 | Balance tuning | Champion stats, item stats, damage formulas, gold/XP rates | ⬜ |
| 12.5 | Tutorial system | Interactive new player tutorial (movement, combat, objectives) | ⬜ |
| 12.6 | Accessibility | Colorblind mode, font scaling, key rebinding | ⬜ |
| 12.7 | Browser compatibility | Test Chrome, Firefox, Edge, Safari | ⬜ |
| 12.8 | Mobile responsiveness | Touch controls, responsive UI (stretch goal) | ⬜ |
| 12.9 | Analytics | Player metrics, game length, win rates, pick rates | ⬜ |
| 12.10 | Error reporting | Client error capture and server logging | ⬜ |
| 12.11 | Deployment pipeline | Production build, CDN, game server hosting | ⬜ |
| 12.12 | Beta test | Closed beta with volunteer players | ⬜ |
| 12.13 | Landing page | Marketing page with game info and play button | ⬜ |
| | ⭐ **Milestone: PUBLIC LAUNCH** 🚀 | Game is live and playable by anyone! | |

---

## 📅 Sprint Calendar (Estimated)

| Sprint | Weeks | Phase | Focus |
|--------|-------|-------|-------|
| S1 | 1-2 | Phase 0 + 1 | Foundation + Core Engine |
| S2 | 3-4 | Phase 1 + 2 | Engine finish + Map basics |
| S3 | 5-6 | Phase 2 | Map, pathfinding, fog |
| S4 | 7-8 | Phase 3 | Entity system |
| S5 | 9-10 | Phase 3 + 4 | Entities finish + Combat start |
| S6 | 11-12 | Phase 4 | Combat & abilities |
| S7 | 13-14 | Phase 4 + 5 | Abilities finish + Game flow |
| S8 | 15-16 | Phase 5 + 6 | Game flow + Items/Shop |
| S9 | 17-18 | Phase 6 + 7 | Shop finish + HUD |
| S10 | 19-20 | Phase 7 | HUD completion |
| S11 | 21-22 | Phase 8 | Main Menu & Lobby |
| S12 | 23-24 | Phase 9 | Networking begins |
| S13 | 25-26 | Phase 9 | Networking core |
| S14 | 27-28 | Phase 9 + 10 | Networking finish + Matchmaking |
| S15 | 29-30 | Phase 10 + 11 | Matchmaking + Content |
| S16 | 31-34 | Phase 11 | Champions & Assets |
| S17 | 35-38 | Phase 12 | Polish & Launch |

---

## 🎯 Key Milestones Summary

| # | Milestone | Target Sprint |
|---|-----------|---------------|
| M1 | Dev Environment Ready | S1 |
| M2 | Engine Running | S2 |
| M3 | Navigable Map | S3 |
| M4 | Populated Map | S5 |
| M5 | Combat Functional | S7 |
| M6 | Playable Game (vs AI) | S8 |
| M7 | Shop Complete | S9 |
| M8 | Full HUD | S10 |
| M9 | Full Menu Flow | S11 |
| M10 | Multiplayer Working | S14 |
| M11 | Matchmaking Live | S15 |
| M12 | Content Complete (MVP) | S16 |
| M13 | **PUBLIC LAUNCH** 🚀 | S17 |

---

*Last Updated: 2025-02-18*
