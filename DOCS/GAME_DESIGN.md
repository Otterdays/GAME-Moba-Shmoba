# 🎮 League Remixed — Game Design Document (GDD)

> This document captures the **design intent** of the game: what it feels like, why it's fun, and how systems interact.
> Mechanics may differ slightly from implementation — this is the north star.

---

## Table of Contents
1. [Vision Statement](#1-vision-statement)
2. [Core Game Loop](#2-core-game-loop)
3. [Match Structure](#3-match-structure)
4. [The Map — Summoner's Field](#4-the-map--summoners-field)
5. [Champion Design Philosophy](#5-champion-design-philosophy)
6. [Roles & Positions](#6-roles--positions)
7. [Ability Design Guidelines](#7-ability-design-guidelines)
8. [Combat Feel](#8-combat-feel)
9. [Economy — Gold & Items](#9-economy--gold--items)
10. [Objectives](#10-objectives)
11. [Win Conditions](#11-win-conditions)
12. [Summoner Spells](#12-summoner-spells)
13. [Game Modes](#13-game-modes)
14. [Champion Roster (MVP)](#14-champion-roster-mvp)
15. [Tone & Aesthetic](#15-tone--aesthetic)

---

## 1. Vision Statement

> **"A competitive MOBA that respects your time."**

League Remixed is a **6v6 browser-based MOBA** that captures the depth and excitement of genre giants (League of Legends, Dota 2) while being:

- **Accessible** — Playable in any browser. No download required.
- **Focused** — Streamlined systems that reward skill without overwhelming beginners.
- **Rewarding** — Every decision — from item buys to ability timing — matters.
- **Social** — Designed around team coordination and communication.

**Target Audience:** Lapsed MOBA players and competitive strategy fans who want the MOBA experience without client installs or massive time investment.

**Target Match Length:** 30-45 minutes (faster than traditional MOBAs).

---

## 2. Core Game Loop

### Macro Loop (Match-to-Match)
```
Queue → Pick Champions → Load → Play Match → Post-Game Stats → Queue again
```

### Micro Loop (Every Minute of Play)
```
Farm minions (CS) → Earn gold → Buy items → Gain power
         ↓                                        ↓
  Secure objectives ←── Fight ←── Recall to heal ←── Recall to buy
         ↓
  Push lanes with advantage → Destroy structures → Win
```

### The Three Tensions of a MOBA
1. **Farm vs. Fight** — Do I stay for CS or join the teamfight?
2. **Individual vs. Team** — Do I make this solo play or wait for teammates?
3. **Aggression vs. Safety** — Do I push the lane or play it safe?

Every design decision should service or amplify these tensions.

---

## 3. Match Structure

### Timeline Overview

| Time | Events |
|------|--------|
| 0:00 | Game starts. Champions spawn. Minions are not yet present. |
| 0:30 | First minion waves spawn in all 3 lanes. |
| 1:30 | Jungle camps become active. |
| 5:00 | Dragon spawns for the first time. |
| 8:00 | Rift Herald spawns. |
| 20:00 | Baron spawns for the first time. Dragon morphs. |
| 35:00+ | Late game — structures falling, inhibitors contested. |

### Game Phases

**Early (0-10 min) — Laning Phase**
- Champions farm minions in their assigned lanes.
- Junglers clear camps and rotate to "gank" lanes.
- First blood and early tower advantages are critical.

**Mid (10-25 min) — Skirmish Phase**
- Laning phase ends as teams group for objectives.
- Dragon and Herald are contested.
- Tower destruction opens the map and creates new fights.

**Late (25+ min) — Teamfight Phase**
- Teams group for 5v5 (or 6v6 counting supports).
- Baron becomes the dominant objective.
- A won teamfight often ends the game.

---

## 4. The Map — Summoner's Field

### Layout

```
    RED BASE
    [Nexus]
  ┌──────────────────────────────┐
  │R  T1  |──── TOP LANE ────|  │
  │N      |                  |  │
  │H  Rd  | JUNGLE (RED)     |  │
  │       |                  |B │
  │       |──── MID LANE ────|L │
  │ JUNG  |                  |U │
  │ (BLU) | [BARON]  [DRAG]  |E │
  │       |                  |  │
  │       |──── BOT LANE ────|  │
  │       |                  |  │
  └──────────────────────────────┘
    BLUE BASE
    [Nexus]
```

### Map Features

| Feature | Description |
|---------|-------------|
| **3 Lanes** | Top, Mid, Bot — each with outer, inner, and nexus towers |
| **2 Jungles** | Blue side and Red side jungle quadrants |
| **River** | Diagonal river divides the map; contains objectives |
| **Brushes/Bushes** | Areas that provide vision cover |
| **Fountain** | Spawn/recall point; heals rapidly |
| **Blue Buff Camp** | Grants CDR and mana regen; contested by both jungles |
| **Red Buff Camp** | Grants slow on hit and health regen |
| **Dragon Pit** | River right-side; grants stacking team buffs |
| **Baron Pit** | River left-side; grants powerful team buff (20:00+) |
| **Rift Herald** | Baron pit before 20:00; siege creature |

### Lane Structure (per lane, per team)

```
Base → Nexus Towers (2) → Inhibitor → Inner Tower → Outer Tower → River
```

Destroying an **Inhibitor** spawns **Super Minions** in that lane for 5 minutes (inhibitors respawn after 5 minutes).

Destroying the **Nexus Towers** then the **Nexus** = Game Over.

### Map Scale
- **Map Size:** 200x200 tiles (12,800 x 12,800 pixels at 64px/tile)
- **Camera View:** ~25x14 tiles visible at default zoom
- **Minimap:** 200x200px always-visible thumbnail

---

## 5. Champion Design Philosophy

### Core Principles

1. **Readable at a glance** — Players should understand what a champion does from watching them fight for 5 seconds.
2. **Skill expression matters** — Good players should perform significantly better than bad players on the same champion.
3. **Counter-play always exists** — Every champion should have counterplay. No ability should feel completely inescapable.
4. **One identity** — Each champion should excel at ONE thing. Not everything.

### Complexity Tiers

| Tier | Description | Examples |
|------|-------------|---------|
| ⭐ Easy | 1-2 skill checks. Beginner friendly. | Tank, basic ADC |
| ⭐⭐ Medium | Mix of skill shots and decisions. | Warrior, Support |
| ⭐⭐⭐ Hard | High execution ceiling, punishing if missed. | Assassin, Mage |

### Stat Budget System

Each champion has a "budget" defining their power profile:

- **AD, AP** — Damage output
- **HP, Armor, MR** — Survivability
- **MS, Mobility** — Map presence
- **CC, Utility** — Team support value

High damage → low HP. High HP → low damage. Mobility → reduced range or CC.

---

## 6. Roles & Positions

### The 6 Roles for 6v6

| Role | Position | Function | Stat Priority |
|------|----------|----------|---------------|
| **Top** | Top Lane | Split pusher / frontline bruiser | HP, Armor, AD |
| **Jungle** | Whole Map | Roam, secure objectives, gank lanes | AD/AP, MS |
| **Mid** | Mid Lane | Roam assassin or mage; high damage dealer | AP/AD, CD |
| **ADC** | Bot Lane | Sustained ranged damage carry | AD, AS, Crit |
| **Support** | Bot Lane | Protect ADC; provide vision, CC | HP, Armor, Utility |
| **Flex** | Adaptive | Second jungler, AP carry, or utility pick | Varies |

> **Note:** 6v6 = 6 players per team. Standard MOBA is 5v5. We use **Flex** as the 6th role, allowing teams to run creative team comps or a 2-jungle setup.

### Role Expectations in Team

**6-Player Team Composition Framework:**
- 1 Frontline Tank / Bruiser (absorbs damage)
- 1 Engagement / Initiator (starts fights)
- 2 Damage Dealers (AP + AD split preferred)
- 1 Healer / Shielder (keeps team alive)
- 1 Wild Card (assassin, second jungler, split-pusher)

---

## 7. Ability Design Guidelines

### The QWER Kit Structure

| Slot | Name | Design Role |
|------|------|-------------|
| **Q** | Primary Damage | Core damage tool; used most often; shortest CD |
| **W** | Utility / Defense | Shield, mobility, crowd control, or sustain |
| **E** | Secondary Tool | Gap close, poke, escape, or secondary CC |
| **R** | Ultimate | Game-changing power spike; long CD; should feel epic |

### Ability Design Rules

1. **Every ultimate should be able to win a teamfight or turn a losing fight.**
2. **No ability should have zero counterplay** (don't make unavoidable CC on base kit).
3. **Skill shots preferred over point-and-click** for offensive abilities on carries.
4. **Point-and-click is acceptable** for utility (heals, shields) and CC on tanks.
5. **Damage numbers should feel impactful** — big hits should feel big (visual + audio feedback).
6. **Every ability should have a clear indicator** — players should know what's coming.

### Ability Anatomy

Every ability has:
- **Name** (e.g., "Iron Slam")
- **Key binding** (Q/W/E/R)
- **Cooldown** (seconds, scales with CDR)
- **Mana/Energy Cost**
- **Range** (px from caster center)
- **Cast Time** (instant, 0.25s, 0.5s, channeled)
- **Effect** (damage, CC, buff, summon)
- **Rank Values** (5 ranks for QWER; 3 for R)
- **AP/AD Scaling** (optional; ratio * stat = bonus damage)

---

## 8. Combat Feel

### Attack Feel Goals

- **Melee attacks** should feel impactful — screen shake on big hits, hit stop on melee strikes.
- **Ranged attacks** should feel crisp — clean projectile arc, satisfying hit SFX.
- **Abilities** should feel explosive — screen flash, particle burst, screen shake for ultimates.

### Damage Number Presentation

| Damage Type | Color | Size | Animation |
|-------------|-------|------|-----------|
| Physical Damage | White | Normal | Float up, fade |
| Magic Damage | Blue/Purple | Normal | Float up, fade |
| Critical Hit | Orange | Large | Float up fast, bigger pop |
| True Damage | Red | Normal | Float up, fade |
| Healing | Green | Normal | Float up, fade |
| Shield Absorbed | Yellow | Small | Float up, fade |

### Attack Speed Feel

- Below 1.5 AS: Weighty, powerful-feeling attacks
- 1.5-2.0 AS: Fast but readable
- Above 2.0 AS: Machine-gun style; should be a build-up, not base

### Death Feel

Deaths should feel meaningful:
- Slow-motion flash on the killing blow (30ms)
- Champion falls with death animation
- "SLAIN" text on kill feed
- Announcer callout ("First Blood!", "Double Kill!")
- Camera briefly stays on death location before returning to respawn point

---

## 9. Economy — Gold & Items

### Gold Income Sources

| Source | Gold Amount |
|--------|------------|
| Minion kill (melee) | 21g |
| Minion kill (caster) | 14g |
| Minion kill (cannon) | 60-90g (scales) |
| Super minion kill | 45g |
| Champion kill | 300g base + bounty |
| Champion assist | ~175g (split if multiple) |
| Tower destruction | 150g (shared team) |
| Inhibitor destruction | 50g (shared team) |
| Passive income | 3g per 3 seconds |
| Dragon | 200g (team) |
| Baron | 300g (team) |

### Bounty System

Killing a fed player rewards more gold:
- 0 kills: 300g (base)
- 5 kills: +150g (450g)
- 10 kills: +300g (600g, cap)
- Shutdown: Kill a player on a killing spree = extra shutdown gold

### Item Shop Categories

| Category | Price Range | Effect |
|----------|------------|--------|
| **Starter Items** | 350-500g | Early game advantages |
| **Boots** | 300-500g | Movement speed boost |
| **Component Items** | 400-1000g | Build into completed items |
| **Damage (AD)** | 1500-3500g | Attack damage, crit, AS |
| **Damage (AP)** | 1500-3500g | Ability power, CDR |
| **Tank** | 1800-3500g | HP, Armor, MR |
| **Support** | 1200-2800g | HP, Utility, Anti-heal |
| **Jungle** | 350g | Smite enhancement (junglers) |

### Inventory System

- **6 item slots** per champion
- **1 Trinket slot** (starts with basic ward, can upgrade)
- Items can be sold for **70% of purchase price**
- Item combining is automatic when you purchase the final component

---

## 10. Objectives

### Dragon (5:00, respawn 5:00 after kill)

Each dragon kill grants a **drake blessing** to the killing team:
1. **Inferno Drake** — +15% damage (all sources)
2. **Ocean Drake** — 5% of missing HP regen per 5 seconds
3. **Mountain Drake** — +10% armor and MR
4. **Wind Drake** — +5% movement speed
5. **Elder Dragon** (4th kill) — Massively empowered; execute low-HP enemies

### Baron Nashor Equivalent: "The Colossus" (20:00, respawn 7:00)

- Extremely powerful neutral monster
- Killing team receives "Empowered Recall": 8-second channel → recall, then buff for 3 minutes
- Team buff: Nearby minions become giants (+50% HP, +20% damage)
- Buff lingers on death for 4s (killable enemies can deny it)

### Rift Herald Equivalent: "The Siege Engine" (8:00, despawns at 19:50)

- Drops a "charge device" when killed
- Any player can pick up and place it to summon a powerful siege minion in a lane
- Siege minion destroys towers rapidly; dies in 60 seconds

---

## 11. Win Conditions

### Primary Win Condition
**Destroy the enemy Nexus.** The Nexus is located in the enemy base, behind two Nexus towers. To reach it, at least one lane must be open (inhibitor destroyed or lane broken through).

### Secondary Objectives (Contributing to Victory)
1. Tower destruction → gold lead, map control, champion reach
2. Inhibitor destruction → Super minion waves, pressure multiple lanes
3. Dragon stacks → sustained stat advantages across the game
4. Baron buff → wave clear superiority, tower sieging power

### Surrender
- Available at 15:00 (any surrender request)
- Requires 4/6 votes in favor (majority)
- Early surrender (< 15:00): All 6 must agree (unanimous)

---

## 12. Summoner Spells

Two spell slots (D and F) chosen before the game from:

| Spell | Cooldown | Effect |
|-------|----------|--------|
| **Flash** | 300s | Teleport short distance (500 range) in any direction |
| **Heal** | 240s | Restore HP to self and nearest ally |
| **Ignite** | 180s | DoT on target (deals true damage over 5s, reduces healing) |
| **Teleport** | 360s | 4s channel → teleport to any allied structure or ward |
| **Barrier** | 210s | Shield for 2s (absorbs moderate damage) |
| **Exhaust** | 210s | Slow enemy by 30%, reduce their damage by 40% for 2.5s |
| **Ghost** | 210s | Massive MS boost, ignore unit collision for 10s |
| **Smite** | 15s | True damage to jungle monsters; required for jungle item |

**Flash** is nearly universal — expected on 90%+ of champions.
**Smite** should be taken by the jungler.

---

## 13. Game Modes

### MVP Modes

| Mode | Description | Team Size |
|------|-------------|-----------|
| **Quick Play** | Casual matchmaking. No bans. Champion blind pick. | 6v6 |
| **Ranked** | Competitive queue. Pick/ban phase. MMR/LP system. | 6v6 |
| **Custom Game** | Private lobby. Host sets rules. Bots supported. | Variable |
| **Practice vs. AI** | Single player vs. bot team. Learning environment. | 1+bots vs 6 bots |

### Future Modes (Post-Launch)
- **ARAM** (All Random All Mid) — Random champion, single lane
- **1v1 Duel** — Dedicated 1v1 map for honor matches
- **Rotating Game Mode** — Seasonal limited-time modes

---

## 14. Champion Roster (MVP)

### Planned 12 Champions at Launch

| # | Name | Role | Archetype | Difficulty |
|---|------|------|-----------|------------|
| 1 | **Kael** | Top / Tank | Armored Bruiser — charges and locks down enemies | ⭐⭐ |
| 2 | **Lyra** | Mid / Mage | Burst Mage — long-range poke, big combo damage | ⭐⭐⭐ |
| 3 | **Dusk** | ADC | Precise Marksman — auto-attack god, repositioning passive | ⭐⭐ |
| 4 | **Zyx** | Jungle / Assassin | Shadow Assassin — invisible, gap close, burst + escape | ⭐⭐⭐ |
| 5 | **Gorr** | Top / Tank | Stone Juggernaut — unstoppable CC initiation | ⭐ |
| 6 | **Mira** | Support | Celestial Healer — AOE heals, polymorph CC, shield ultimate | ⭐ |
| 7 | **Vex** | Mid / Assassin | Void Blade — dashes between targets, resets on kill | ⭐⭐⭐ |
| 8 | **Thornwood** | Top / Fighter | Nature Brawler — DOT, root, unkillable with thorn passive | ⭐⭐ |
| 9 | **Arika** | Jungle / Fighter | Wind Dancer — high-flying combo champ, AoE on dash | ⭐⭐ |
| 10 | **Sevin** | Support / Tank | Guardian — physical wall of shields and crowd control | ⭐⭐ |
| 11 | **Pyrra** | Mid / Mage | Fire Summoner — AOE control mage, summons fire zones | ⭐⭐⭐ |
| 12 | **Kolt** | ADC / Flex | Gunslinger — rapid-fire damage, kite-heavy playstyle | ⭐⭐ |

---

## 15. Tone & Aesthetic

### Visual Style

**Not realistic — stylized and vibrant.** Think: HD sprite art with a high saturation palette. Clear team color coding (team blue = blue glow, team red = red glow). Champions should be immediately identifiable by silhouette alone.

- **Map:** Lush, detailed top-down fantasy environment. Day/night cycle (cosmetic only).
- **UI:** Dark glass panels, colored accents, clean typography. Premium esports aesthetic.
- **Effects:** Juicy particle effects, glowing projectiles, dramatic ultimates.

### Audio Style

- **Music:** Orchestral + electronic hybrid. Dramatic in combat, atmospheric in the menu.
- **Announcer:** Energetic but not grating. Male or female option. Callout variety.
- **SFX:** Punchy, satisfying impact sounds. Each champion has a unique hit SFX.
- **Champion VO:** Short, characterful voice lines. Idle, move, attack, ability, death.

### Setting (Lore Foundation)

**The world of Areth** — a high-fantasy realm where factions compete in the ancient ritual arena called "The Summoner's Field." Champions are mythic warriors, mages, and creatures bound to fight for their faction in the arena. Lore is **light** — fun and flavorful without requiring reading.

---

*Last Updated: 2026-02-18*
