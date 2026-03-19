# 🏗️ League Remixed — Technical Architecture

> This document describes the high-level and mid-level architecture of all major systems.
> It is a living document — update it as systems are built or redesigned.

---

## Table of Contents
1. [Project Structure](#1-project-structure)
2. [Technology Stack](#2-technology-stack)
3. [Core Engine](#3-core-engine)
4. [Entity Component System (ECS)](#4-entity-component-system-ecs)
5. [Map & World System](#5-map--world-system)
6. [Combat System](#6-combat-system)
7. [Ability System](#7-ability-system)
8. [Networking Architecture](#8-networking-architecture)
9. [Rendering Pipeline](#9-rendering-pipeline)
10. [UI Architecture](#10-ui-architecture)
11. [Audio System](#11-audio-system)
12. [Matchmaking Architecture](#12-matchmaking-architecture)
13. [Data Architecture](#13-data-architecture)
14. [Performance Strategies](#14-performance-strategies)

---

## 1. Project Structure

```
league-remixed/
│
├── client/                         # Browser game client (Vite)
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.js                 # Entry point → bootstraps engine
│       ├── engine/                 # Core engine systems
│       │   ├── GameLoop.js         # Fixed timestep loop
│       │   ├── Renderer.js         # Pixi.js wrapper
│       │   ├── Camera.js           # Pan, zoom, coordinate transforms
│       │   ├── InputManager.js     # Mouse + keyboard
│       │   ├── AssetLoader.js      # Sprite sheets, audio, data
│       │   ├── AudioManager.js     # Howler.js wrapper
│       │   ├── EventBus.js         # Global pub/sub
│       │   └── SceneManager.js     # Scene stack
│       │
│       ├── scenes/                 # Game screens
│       │   ├── LoadingScene.js
│       │   ├── MenuScene.js
│       │   ├── ChampSelectScene.js
│       │   ├── GameScene.js        # Main game scene
│       │   └── PostGameScene.js
│       │
│       ├── ecs/                    # Entity Component System
│       │   ├── World.js            # Entity registry + system runner
│       │   ├── Entity.js           # Base entity
│       │   ├── components/         # Pure data components
│       │   │   ├── TransformComponent.js
│       │   │   ├── StatsComponent.js
│       │   │   ├── HealthComponent.js
│       │   │   ├── AbilitiesComponent.js
│       │   │   ├── InventoryComponent.js
│       │   │   ├── MovementComponent.js
│       │   │   ├── VisionComponent.js
│       │   │   ├── TeamComponent.js
│       │   │   └── RenderComponent.js
│       │   └── systems/            # Systems process components
│       │       ├── MovementSystem.js
│       │       ├── CombatSystem.js
│       │       ├── AbilitySystem.js
│       │       ├── AISystem.js
│       │       ├── VisionSystem.js
│       │       ├── RenderSystem.js
│       │       └── HealthSystem.js
│       │
│       ├── entities/               # Entity factories
│       │   ├── Champion.js
│       │   ├── Minion.js
│       │   ├── Tower.js
│       │   ├── Inhibitor.js
│       │   ├── Nexus.js
│       │   ├── Projectile.js
│       │   ├── Ward.js
│       │   └── JungleCamp.js
│       │
│       ├── game/                   # Game logic layer
│       │   ├── GameState.js        # Master game state object
│       │   ├── CombatCalculator.js # Damage formulas
│       │   ├── WaveManager.js      # Minion wave spawning
│       │   ├── ObjectiveManager.js # Dragon, Baron, Rift Herald
│       │   ├── ItemSystem.js       # Item application and effects
│       │   ├── GoldTracker.js      # Gold income
│       │   └── GameTimer.js        # Game clock
│       │
│       ├── map/                    # World and navigation
│       │   ├── MapLoader.js        # Parse map JSON
│       │   ├── MapRenderer.js      # Render tile layers
│       │   ├── NavGrid.js          # Walkability grid
│       │   ├── Pathfinder.js       # A* implementation
│       │   ├── FogOfWar.js         # Vision system
│       │   └── Minimap.js          # Minimap renderer
│       │
│       ├── abilities/              # Ability implementations
│       │   ├── Ability.js          # Base ability class
│       │   ├── TargetedAbility.js
│       │   ├── SkillshotAbility.js
│       │   ├── AoEAbility.js
│       │   ├── DashAbility.js
│       │   └── champions/          # Per-champion ability files
│       │       ├── warrior/
│       │       ├── mage/
│       │       └── ...
│       │
│       ├── ui/                     # All UI components
│       │   ├── HUD.js              # Root HUD component
│       │   ├── ChampionBar.js      # HP/MP portrait
│       │   ├── AbilityBar.js       # QWER slots
│       │   ├── InventoryBar.js     # Item slots
│       │   ├── Scoreboard.js       # Tab scoreboard
│       │   ├── KillFeed.js         # Kill notifications
│       │   ├── ChatBox.js          # Chat UI
│       │   ├── Shop.js             # Shop panel
│       │   ├── Tooltip.js          # Hover tooltips
│       │   ├── PingSystem.js       # Pings on map
│       │   └── menus/
│       │       ├── MainMenu.js
│       │       ├── ChampSelect.js
│       │       ├── Lobby.js
│       │       └── Settings.js
│       │
│       ├── network/                # Client-side networking
│       │   ├── NetworkManager.js   # Socket.io client wrapper
│       │   ├── ClientPredictor.js  # Client-side prediction
│       │   ├── Interpolator.js     # Entity interpolation
│       │   └── packets/            # Packet type definitions
│       │
│       └── assets/                 # Static assets
│           ├── sprites/
│           ├── audio/
│           ├── data/               # JSON: champions, items, map
│           └── fonts/
│
├── server/                         # Node.js game server
│   └── src/
│       ├── index.js                # Server entry point
│       ├── game/
│       │   ├── ServerGameState.js  # Authoritative game state
│       │   ├── ServerGameLoop.js   # Server-side tick loop
│       │   ├── ServerCombat.js     # Server combat validation
│       │   └── ServerAI.js         # Bot/minion AI on server
│       ├── matchmaking/
│       │   ├── Queue.js            # Player queue
│       │   ├── MatchMaker.js       # Match creation logic
│       │   └── MMRCalculator.js    # ELO/MMR math
│       ├── lobby/
│       │   ├── LobbyManager.js     # Room management
│       │   └── ChampSelectManager.js
│       └── network/
│           ├── SocketHandler.js    # Event handlers
│           └── RoomManager.js      # Socket.io rooms
│
└── shared/                         # Code shared between client & server
    ├── constants.js                # Game constants (damage formulas, timers)
    ├── championData.js             # Champion stat definitions
    ├── itemData.js                 # Item definitions
    ├── packetTypes.js              # Network packet type enums
    └── utils/
        ├── math.js                 # Vector2, distance, angle utils
        └── validation.js           # Input validation helpers
```

---

## 2. Technology Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| **Renderer** | [Pixi.js v8](https://pixijs.com/) | Best-in-class 2D WebGL renderer. Sprite batching, filters, containers. |
| **Build Tool** | [Vite](https://vitejs.dev/) | Instant dev server HMR, fast builds, ES modules. |
| **Language** | JavaScript (ES2022+) | Universally supported, fast iteration, no transpilation overhead. |
| **Real-time** | [Socket.io](https://socket.io/) | WebSocket with fallbacks, rooms, namespaces. |
| **Server** | [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) | Shared-language with client, async I/O, fast. |
| **Audio** | [Howler.js](https://howlerjs.com/) | Cross-browser audio, sprite support, 3D audio. |
| **Pathfinding** | Custom A* | Tailored to our nav grid; avoids dependency overhead. |
| **Data** | JSON files | Human-readable champion/item data; easy to edit and balance. |

---

## 3. Core Engine

### 3.1 Game Loop — Fixed Timestep

The engine uses a **fixed-timestep update loop** with variable rendering. This ensures deterministic simulation regardless of frame rate.

```
FIXED_TICK = 16.667ms  (60 Hz simulation)

loop:
  accumulator += deltaTime
  while accumulator >= FIXED_TICK:
    update(FIXED_TICK)      // Fixed simulation step
    accumulator -= FIXED_TICK
  interpolation = accumulator / FIXED_TICK
  render(interpolation)     // Render with interpolation
```

**Key properties:**
- Physics/combat always runs at 60Hz
- Rendering runs as fast as the browser allows (uncapped or vsync)
- Tab-hidden: pause loop (via `document.visibilitychange`)
- Max accumulated ticks per frame: 5 (prevents spiral of death)

### 3.2 Scene Manager

Stack-based scene system. Scenes can be pushed/popped (e.g., overlay settings on top of game).

```
SceneStack: [MenuScene] → [ChampSelectScene] → [GameScene]
                                                    ↑ active
```

Each scene implements: `onEnter()`, `onExit()`, `update(dt)`, `render()`

### 3.3 Event Bus

Global pub/sub for decoupled communication between systems.

```js
EventBus.emit('champion:killed', { killer, victim, assistants })
EventBus.on('champion:killed', (data) => { killFeed.show(data) })
```

Events are synchronous within the same tick. Critical for systems that shouldn't hold direct references to each other.

---

## 4. Entity Component System (ECS)

### Philosophy
- **Entities** are IDs (integers). They own nothing.
- **Components** are pure data structs attached to entities.
- **Systems** hold logic. They query entities with specific components.

### World.js — The ECS Registry

```js
world.createEntity()          // → entityId (int)
world.addComponent(id, comp)  // attach component
world.getComponent(id, Type)  // retrieve component
world.query(TypeA, TypeB)     // → [entityId, ...] with both components
world.destroyEntity(id)       // cleanup
```

### Core Components

| Component | Data |
|-----------|------|
| `TransformComponent` | position (x,y), rotation, scale |
| `StatsComponent` | hp, maxHp, mp, maxMp, ad, ap, armor, mr, ms, as |
| `MovementComponent` | path[], pathIndex, speed, isMoving, target |
| `TeamComponent` | teamId (0=blue, 1=red), playerId |
| `VisionComponent` | visionRange, revealedCells[] |
| `RenderComponent` | sprite, animations, currentAnim, layer |
| `HealthComponent` | hp, maxHp, shield, regenRate |
| `AbilitiesComponent` | abilities[4], cooldowns[4], summonerSpells[2] |
| `InventoryComponent` | items[6], trinket, gold |
| `AIComponent` | aiType, state, target, aggro range |
| `ProjectileComponent` | velocity, damage, target, isHoming |

### System Execution Order (per tick)

```
1. InputSystem        — process player inputs
2. NetworkSystem      — receive server updates
3. AISystem           — minion/tower AI decisions
4. MovementSystem     — move entities along paths
5. CombatSystem       — auto-attack resolution
6. AbilitySystem      — ability effects
7. ProjectileSystem   — projectile movement
8. HealthSystem       — HP/MP regen, death checks
9. VisionSystem       — update fog of war
10. RenderSystem      — sync sprite positions
11. UISystem          — update HUD elements
12. NetworkSendSystem — send inputs to server
```

---

## 5. Map & World System

### Map Data Format (JSON)

```json
{
  "name": "Summoner's Field",
  "width": 200,
  "height": 200,
  "tileSize": 64,
  "layers": {
    "ground": [...],
    "obstacles": [...],
    "decorations": [...]
  },
  "spawnPoints": {
    "blue": { "x": 10, "y": 180 },
    "red":  { "x": 190, "y": 10 }
  },
  "laneWaypoints": {
    "top":    { "blue": [...], "red": [...] },
    "mid":    { "blue": [...], "red": [...] },
    "bot":    { "blue": [...], "red": [...] }
  },
  "structures": [...]
}
```

### Navigation Grid

- Boolean 2D array of same dimensions as tile map
- `true` = walkable, `false` = blocked
- Generated once at map load from obstacle tile layer
- Updated dynamically when structures are destroyed

### A* Pathfinding

- 8-directional movement (diagonal allowed)
- Heuristic: Octile distance
- Path smoothing: Remove collinear waypoints
- Path cache: 200ms TTL for frequently reused paths
- Async-friendly: Batched per frame to avoid spikes

### Fog of War

Two-layer system:
1. **Explored** (dark grey overlay): Areas the team has seen but can't currently see
2. **Unseen** (black overlay): Areas never visited

Vision sources: Champions, Minions, Towers, Wards, Abilities

Vision updates every 100ms (not every tick) for performance.

Implemented as a **RenderTexture** mask over the entire game layer in Pixi.js.

---

## 6. Combat System

### Damage Formula

```
// Physical
effectiveDmg = rawDmg * (100 / (100 + max(0, armor)))

// Armor Pen (flat applied first, % second)
reducedArmor = armor - flatArmorPen
reducedArmor = reducedArmor * (1 - percentArmorPen)

// Magical (same structure with magicResist)

// True damage
effectiveDmg = rawDmg  // No reduction
```

### Auto-Attack Flow

```
1. Player right-clicks enemy
2. InputSystem → set target on MovementComponent
3. MovementSystem → walk toward target if out of range
4. CombatSystem → when in range:
   a. Check attack speed timer (attackDelay = 1000 / AS)
   b. Spawn projectile (ranged) or deal damage (melee)
   c. Reset timer
5. ProjectileSystem → moves projectile, on collision → DamageEvent
6. HealthSystem → apply DamageEvent to target
7. If HP <= 0 → DeathEvent
```

### Death Flow

```
1. HealthSystem detects HP ≤ 0
2. Emits DeathEvent { victim, killer, assistants }
3. CombatSystem.handleDeath():
   a. Award gold to killer & assists
   b. Award XP to nearby allies
   c. Broadcast to KillFeed
   d. Set entity state = DEAD
   e. Start death animation
4. RespawnSystem: countdown timer → teleport to fountain
5. Player HUD shows death timer
```

---

## 7. Ability System

### Ability Base Class

```js
class Ability {
  constructor({ name, key, maxRank, manaCost, cooldown, range })
  
  canCast(caster)   // check: alive, not silenced, has mana, off CD, in range
  cast(caster, target, world)  // consume mana, start CD, call onCast()
  onCast(caster, target, world) // override in subclasses
  getLeveledValue(values, rank)  // interpolate values by rank
}
```

### Ability Types

| Type | Behavior | Example |
|------|---------|---------|
| `TargetedAbility` | Clicked on specific entity | Shield ally, Stun enemy |
| `SkillshotAbility` | Direction-aimed projectile | Fireball, Arrow |
| `AoEAbility` | Circle/cone/rect on point | Ground slam, Nova |
| `DashAbility` | Move caster to location | Blink, Leap |
| `SelfAbility` | Effect on caster only | Heal, Speed boost |
| `ChannelAbility` | Hold to charge, release | Laser beam |

### Indicator Preview System

When a player hovers/presses an ability key before casting:
- Targeted: highlight circle around cursor
- Skillshot: show line/cone from champion outward
- AoE: show circle on cursor position
- Drawn on a dedicated **indicator layer** in Pixi (above ground, below units)

---

## 8. Networking Architecture

### Model: Server-Authoritative

```
Client                          Server
  │                               │
  │── Input (move, attack, cast) ─→│
  │                               │ Process input
  │                               │ Update game state
  │←─ State Snapshot (20 Hz) ────│
  │                               │
```

The server is the **single source of truth**. Clients send inputs and receive state updates. Clients never trust their own state for game-critical decisions.

### Client-Side Prediction (for movement)

To avoid the feeling of input lag:
1. Client immediately moves own champion locally (prediction)
2. Server processes the input and broadcasts authoritative state
3. Client receives state with `lastProcessedInput` sequence number
4. Client replays all inputs AFTER `lastProcessedInput` on top of server state
5. If predicted position ≈ server position: no visual correction
6. If delta > threshold: smooth-lerp to server position (not snap)

### Packet Types

| Packet | Direction | Payload |
|--------|-----------|---------|
| `INPUT_MOVE` | C→S | targetX, targetY, sequenceNum |
| `INPUT_ATTACK` | C→S | targetEntityId, sequenceNum |
| `INPUT_ABILITY` | C→S | abilityIndex, targetX/Y/entityId |
| `INPUT_ITEM` | C→S | itemSlot, targetEntityId |
| `STATE_SNAPSHOT` | S→C | Full/delta game state, processedSeq |
| `EVENT_KILL` | S→C | killer, victim, assistants, bounty |
| `EVENT_STRUCTURE` | S→C | structureId, newState |
| `CHAT_MESSAGE` | B→B | senderId, text, channel |
| `PING_MAP` | C→S / S→C | type, x, y, senderId |
| `LOBBY_STATE` | S→C | players[], readyState, phase |
| `CHAMP_SELECT` | B→B | picks, bans, phase, timer |

### State Snapshot Optimization

- **Full snapshot** on first connection or reconnect
- **Delta snapshots** every 50ms (20 Hz) — only changed fields
- Entities outside player's vision range are **excluded** from snapshot (fog of war enforcement on server)

---

## 9. Rendering Pipeline

### Layer Stack (Pixi.js Containers, bottom to top)

```
┌─────────────────────────────────┐
│  Layer 9: UI (HUD, Screen)      │  ← Fixed to screen, not camera
│  Layer 8: Debug Overlay         │
│  Layer 7: Fog of War Mask       │
│  Layer 6: Floating Text (dmg)   │
│  Layer 5: Ability VFX           │
│  Layer 4: Projectiles           │
│  Layer 3: Entities (sorted Y)   │  ← Y-sort for depth illusion
│  Layer 2: Decorations / Brushes │
│  Layer 1: Map Ground            │
└─────────────────────────────────┘
```

### Y-Sorting

Entities on Layer 3 are **Y-sorted** every frame: entities lower on screen render above entities higher on screen. This gives a simple isometric-style depth illusion.

### Entity Rendering

Each entity with a `RenderComponent` has:
- A Pixi `Sprite` or `AnimatedSprite`
- Health bar (Pixi `Graphics`, drawn above sprite)
- Buff icons (Pixi `Sprite` array, below health bar)
- Name label (Pixi `Text`, optional)

All grouped in a Pixi `Container` per entity.

### Floating Combat Text

Damage numbers float upward and fade out over 1s. Implemented as a pool of reusable `Pixi.Text` objects.

---

## 10. UI Architecture

### Two-Layer UI Approach

| Layer | Type | Examples |
|-------|------|---------|
| **World UI** | Attached to world, follows camera | Health bars, damage text, ability indicators |
| **Screen UI** | Fixed to screen (not camera) | HUD bars, minimap, shop, scoreboard |

### Screen UI Method

All screen-space UI is rendered using **HTML/CSS** elements overlaid on the canvas via absolute positioning. This is simpler and more accessible than rendering everything in Pixi.

```
<canvas id="game-canvas">         ← Pixi renders here (world + world UI)
<div id="hud-root">              ← HTML/CSS screen UI layer
  <div id="champion-bar">
  <div id="ability-bar">
  <div id="minimap">
  <div id="shop">
  ...
```

This allows:
- CSS animations for UI transitions
- DOM accessibility
- Easy tooltip/hover implementations
- Standard CSS layout for complex panels (shop, scoreboard)

### State-Driven UI Updates

UI components subscribe to `EventBus` and update reactively:
```js
EventBus.on('stats:updated', (id, stats) => {
  if (id === localPlayerId) championBar.update(stats)
})
```

---

## 11. Audio System

Built on **Howler.js**. Audio is categorized into channels with independent volume controls.

### Channels

| Channel | Content | Default Volume |
|---------|---------|----------------|
| `music` | Background music, ambient | 0.4 |
| `sfx` | Ability sounds, impacts | 0.8 |
| `voice` | Announcer, champion VO | 0.7 |
| `ui` | Button clicks, UI sounds | 0.6 |

### Spatial Audio (3D)

Ability SFX and ambient sounds use Howler's positional audio. Volume decreases with distance from camera center.

### Audio Sprite Sheets

Group small SFX into sprite sheets (one audio file, multiple named clips) to minimize network requests.

---

## 12. Matchmaking Architecture

### Queue Flow

```
Player clicks "Play"
  → JoinQueue request → Server Queue
  → Server searches: find N players w/ ±200 MMR
  → If found: create Match → notify all 12 players
  → Players accept/decline (45s window)
     → All accept: proceed to ChampSelect
     → Any decline: queue penalty, re-queue remaining
  → ChampSelect complete → Launch game server instance
```

### MMR System

Uses ELO-style rating:
```
expectedScore = 1 / (1 + 10^((opponentMMR - playerMMR) / 400))
newMMR = oldMMR + K * (actualScore - expectedScore)
K = 32 (provisional), 24 (normal), 16 (established)
```

### Game Server Instances

Each active game runs in an isolated **Socket.io room** on the server. When the game ends, the room is cleaned up and MMR is updated.

For scaling beyond one server: each game server instance connects to a **coordinator server** for lobby management and matchmaking. (Future architecture.)

---

## 13. Data Architecture

### Champion Definition (JSON)

```json
{
  "id": "warrior",
  "name": "Kael the Warrior",
  "title": "The Ironclad",
  "role": ["Fighter", "Tank"],
  "baseStats": {
    "hp": 620, "hpPerLevel": 95,
    "mp": 280, "mpPerLevel": 40,
    "ad": 62,  "adPerLevel": 3.2,
    "ap": 0,
    "armor": 36, "armorPerLevel": 3,
    "mr": 32, "mrPerLevel": 1.25,
    "ms": 340,
    "as": 0.65, "asPerLevel": 2.5,
    "range": 150
  },
  "abilities": [
    { "key": "Q", "id": "warrior_q", ... },
    { "key": "W", "id": "warrior_w", ... },
    { "key": "E", "id": "warrior_e", ... },
    { "key": "R", "id": "warrior_r", ... }
  ]
}
```

### Item Definition (JSON)

```json
{
  "id": "longsword",
  "name": "Long Sword",
  "cost": 350,
  "sellValue": 245,
  "icon": "longsword.png",
  "stats": { "ad": 10 },
  "components": [],
  "passive": null,
  "active": null,
  "category": ["AD", "Component"]
}
```

---

## 14. Performance Strategies

| Strategy | Applied To | Details |
|---------|-----------|---------|
| **Object Pooling** | Projectiles, particles, damage text | Pre-allocate 100-200 objects, recycle instead of GC |
| **Sprite Batching** | Minions, tiles | Pixi automatically batches same-texture sprites |
| **Texture Atlases** | All sprites | Pack sprites into atlas sheets with TexturePacker |
| **Culling** | Off-screen entities | Don't render entities outside camera viewport |
| **Fog Masking** | RenderTexture | One render texture for entire fog layer |
| **Path Request Throttling** | AI Systems | Max 20 path requests per tick |
| **State Delta Compression** | Network | Only send changed entity fields each snapshot |
| **Asset Lazy Loading** | Champion content | Load champion assets only when picked |
| **Web Workers** | Pathfinding | Offload heavy A* to worker thread |

---

## Version History

| Version | Date | Notes |
|---------|------|-------|
| 0.0.1 | 2026-02-18 | Document created — architecture planning phase |

---

*Last Updated: 2026-02-18*
