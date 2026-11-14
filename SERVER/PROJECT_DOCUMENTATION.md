# Minecraft Server & Mindcraft AI (`kiss_AI`) Project Documentation

> [!NOTE]
- **Stack**: Paper Minecraft 1.20.4 · Mindcraft (Mineflayer + mineflayer-pathfinder + mineflayer-pvp) · DeepSeek-Chat LLM · Node.js  
- **Bot**: `kiss_AI` · **Server**: `192.168.0.100:25565` · **Auth**: `offline` (LAN/private only)  
- **Persona Evolution**: Transitioned from a strict defensive sentry to a **Survival Player, Collaborative Companion & Master Builder**.  
- **Last Updated**: November 2026

---

## Table of Contents

1. [Project Overview & Architecture](#1-project-overview--architecture)
2. [Project Objectives](#2-project-objectives)
3. [Persona & Behavioral Archetypes](#3-persona--behavioral-archetypes)
4. [The Builder System: Gathering, Crafting & Construction](#4-the-builder-system-gathering-crafting--construction)
5. [Configuration & Connection](#5-configuration--connection-settingsjs)
6. [kiss_AI Profile & Directives](#6-kiss_ai-profile--directives)
7. [Features & Capabilities](#7-features--capabilities)
8. [Security](#8-security)
9. [Goals & Tasks (Autonomous Player & Builder Loop)](#9-goals--tasks-autonomous-player--builder-loop)
10. [Command Reference](#10-command-reference)
11. [Troubleshooting & Known Navigation Challenges](#11-troubleshooting--known-navigation-challenges)
12. [How to Run and Maintain](#12-how-to-run-and-maintain)

---

## 1. Project Overview & Architecture

This repository contains the setup, configuration, and custom autonomous AI integration for a **Paper Minecraft (1.20.4) multiplayer server**.

The artificial intelligence agent, named **`kiss_AI`**, acts as an autonomous survival player, teammate, and avid builder. Built on the [Mindcraft](file:///c:/Users/HP/Documents/PRACTICE_PROG/SERVER/MCSERVERPROJ/AIPROJ/mindcraft) Mineflayer framework powered by Large Language Models (DeepSeek-Chat), the agent features natural survival reflexes, automated material gathering, flexible building macros, cooperative construction assistance, and friendly social behaviors.

### Directory Structure

```
c:\Users\HP\Documents\PRACTICE_PROG\SERVER\
│
└── MCSERVERPROJ/
    ├── AIPROJ/
    │   ├── GUIDES/
    │   │   ├── PROJECT_DOCUMENTATION.md # Primary project documentation
    │   │   ├── ai_defender_plan.md      # Initial deployment plan
    │   │   └── AI Defender Bot Architecture and Deployment Blueprint.pdf
    │   │
    │   └── mindcraft/             # Core autonomous AI bot codebase (Mineflayer + LLM)
    │       ├── profiles/
    │       │   └── defender.json  # kiss_AI profile, directives, and mode toggles
    │       ├── src/
    │       │   ├── agent/
    │       │   │   ├── agent.js             # Event handling, chat parsing, greetings, self-prompter
    │       │   │   ├── modes.js             # Autonomous tick behaviors (survival, combat, unstuck, social)
    │       │   │   ├── commands/
    │       │   │   │   ├── actions.js       # Action registry (!buildShelter, !fillArea, !buildHouse, etc.)
    │       │   │   │   └── index.js         # Command parser, validation, and documentation
    │       │   │   └── library/
    │       │   │       ├── skills.js        # High-level bot skills (building, gathering, eating, combat)
    │       │   │       └── world.js         # World block and entity queries
    │       │   ├── mindcraft/
    │       │   │   └── mcserver.js          # Server proxy & version translation hooks
    │       │   └── utils/
    │       │       └── mcdata.js            # Minecraft data helpers & mappings
    │       ├── settings.js                  # Mindcraft connection & behavior configuration
    │       ├── package.json                 # Node dependencies
    │       └── main.js                      # Application entrypoint
    │
    ├── ESSENTIALS/
    │   ├── API/
    │   │   └── .env                         # Environment variables and API keys (never committed)
    │   └── SKINS/                           # Bot skin resources and textures
    │
    └── MCADDONS/                            # Server plugins, datapacks, and addon storage
```

### System Architecture Diagram

```mermaid
flowchart TD
    A["Paper Server\n192.168.0.100:25565"] <-->|Mineflayer Protocol| B["main.js\nEntrypoint"]
    B --> C["agent.js\nEvent Hub"]
    C --> D["modes.js\nTick Behaviors"]
    C --> E["actions.js\nCommands & Builder Actions"]
    C --> F["skills.js\nBuilding & Survival Skills"]
    C --> G["DeepSeek-Chat\nLLM API"]
    G -->|Response| C
    C -->|Public Chat| A
    H["settings.js\nConfig"] --> B
    I["defender.json\nProfile"] --> B
    J["ESSENTIALS/API/.env\nAPI Keys"] --> B
```

---

## 2. Project Objectives

> [!IMPORTANT]
> The bot's mission focuses on being a **collaborative survival companion and active builder**.

### Primary Objectives

| # | Objective | Description |
|---|-----------|-------------|
| 1 | **Authentic Survival Builder** | The AI collects natural resources (wood, cobblestone, dirt, sand), prepares crafting components (planks, stairs, slabs), and constructs functional survival structures autonomously or with players. |
| 2 | **Collaborative Building Assistant** | Works alongside players as a construction partner: levels ground, fills foundations, raises walls, builds bridges across chasms, crafts stairs, and shares materials upon request. |
| 3 | **Tech & Infrastructure Progression** | Progresses through survival milestones: harvests basic logs $\rightarrow$ crafts pickaxes $\rightarrow$ mines stone $\rightarrow$ establishes workstations, chests, furnaces $\rightarrow$ builds permanent bases and outposts. |
| 4 | **Organic Social Interaction** | Talks like a real Minecraft player (1–2 concise, casual gamer sentences), crouch-greets nearby teammates, jumps when excited, and shares construction updates (*"Finished the base frame!"*). |
| 5 | **Resource Management & Sharing** | Monitors inventory for construction resources; offers or drops spare materials (food, dirt, cobblestone, torches) to nearby teammates when they ask. |
| 6 | **Smart Environmental Navigation** | Overcomes terrain hurdles like a human player: bridges across ravines, towers up cliff faces to join players at elevated build sites, clears obstructions, and avoids falling off ledges. |

---

## 3. Persona & Behavioral Archetypes

```mermaid
graph LR
    subgraph Sentry["Old Sentry Model"]
        S1["Stands stationary on guard"]
        S2["Attacks all mobs blindly"]
        S3["No building creativity"]
    end

    subgraph Builder["Survival Player & Builder Model"]
        B1["Autonomous resource gathering: wood, stone, sand"]
        B2["Constructs shelters, houses, bridges, and paths"]
        B3["Assists players: fills holes, shares blocks, levels terrain"]
        B4["Tactical survival combat: shields up, retreats to eat"]
    end

    Sentry -.->|Transformed Into| Builder
```

### Archetype Comparison Matrix

| Aspect | Defensive Sentry (Past) | Survival Companion & Builder (Current) |
|---|---|---|
| **Core Passion** | Threat neutralization | Exploration, resource gathering & creative construction |
| **Idle Behavior** | Standing rigid, scanning for hostiles | Harvesting wood/stone, leveling terrain, organizing chests, working on shelters |
| **Cooperation** | Bodyguard following a master | Collaborative build partner: provides materials, levels ground, builds walls |
| **Construction** | Emergency dirt barricades | Structured shelters, functional houses, bridges, pathways, foundational fills |
| **Inventory Focus** | Weapons and armor only | Building materials (logs, planks, cobblestone, glass, dirt), tools, workstations |
| **Dialogue** | Guard alerts and robotic status | Casual player banter: *"Got 32 cobblestone for you!"*, *"Where should we build next?"* |

---

## 4. The Builder System: Gathering, Crafting & Construction

The Builder system operates across three interconnected cycles: **Resource Acquisition**, **Crafting & Preparation**, and **Architectural Execution**.

```mermaid
flowchart LR
    A["1. Harvest & Gather\nLogs, Cobble, Dirt, Sand"] --> B["2. Craft & Refine\nPlanks, Slabs, Stairs, Glass"]
    B --> C["3. Architectural Construction\nFoundation, Walls, Roof, Interior"]
    C --> D["4. Player Collaboration\nLeveling, Assisting, Sharing Supplies"]
    D --> A
```

### 4.1 Automated Resource Acquisition
- **Timber Harvesting**: Dynamically targets nearby wood logs (oak, birch, spruce, cherry) and chops up to requested counts.
- **Quarry Mining**: Gathers cobblestone, granite, and coal using the best available pickaxe.
- **Earth Moving & Excavation**: Digs dirt and sand with shovels to prepare building plots and foundation blocks.
- **Smart Material Check**: Before starting any construction task, the bot checks its inventory. If short on blocks, it automatically collects the required amount before building.

### 4.2 Architectural Capabilities

| Structure Type | Command | Behavior |
|---|---|---|
| **Survival Shelter** | `!buildShelter` | Clears $4 \times 4$ footprint, places exterior walls, roof, doorway, interior torch, crafting table, chest, bed, and sets home. |
| **Cozy House** | `!buildHouse(material)` | Constructs an expanded residential home ($5 \times 5$ or $6 \times 6$) with wooden floor, stone/wood framing, windows, and elevated roof. |
| **Terrain Leveling & Fill** | `!fillArea(block, radius)` | Detects depressions, water holes, or uneven terrain around a player/bot and levels the surface clean. |
| **Bridge & Walkway** | `!buildBridge(length)` | Extends a safe walkable bridge across chasms, water bodies, or ravines using available slabs/blocks. |
| **Staircase / Ramp** | `!buildStairs(height)` | Places ascending steps to connect differing elevations and build sites cleanly. |
| **Defensive / Partition Wall** | `!buildWall(length, height)` | Erects straight barrier walls for room divisions, compound perimeters, or defense. |
| **Emergency Pillar** | `!buildPillar(height)` | Jump-places vertical pillars underneath feet for elevated vantage points or reaching high ceilings. |

### 4.3 Helping Players Build
- **Supply Runner**: When a teammate in chat asks for materials (*"kiss_AI give me some cobblestone"*), the bot approaches and drops the requested items (`!givePlayer`).
- **Foundation Worker**: When players designate a build site (*"kiss_AI fill this area with dirt"*), the bot systematically fills all dips within range (`!fillArea`).
- **Elevated Co-Builder**: If a player is building on a roof or high scaffolding, kiss_AI pathfinds directly underneath and towers up to work beside them.

---

## 5. Configuration & Connection (`settings.js`)

Located at [`settings.js`](file:///c:/Users/HP/Documents/PRACTICE_PROG/SERVER/MCSERVERPROJ/AIPROJ/mindcraft/settings.js):

| Setting | Value | Notes |
|---------|-------|-------|
| `host` | `192.168.0.100` | Local network server IP |
| `port` | `25565` | Standard Minecraft port |
| `auth` | `offline` | Offline-mode authentication for LAN/private server |
| `version` | `1.20.4` | Client protocol version with multi-version packet support |
| `mindserver_port` | `8080` | Local web dashboard URL: `http://localhost:8080` |
| `show_command_syntax` | `none` | Suppresses raw `!command` text from in-game public chat |
| `narrate_behavior` | `false` | Suppresses micro-event chat spam (*"Picked up 1 cobblestone"*) |
| `allow_insecure_coding` | `false` | Disables dynamic LLM JavaScript evaluation (`!newAction`) |

---

## 6. kiss_AI Profile & Directives

Located at [`profiles/defender.json`](file:///c:/Users/HP/Documents/PRACTICE_PROG/SERVER/MCSERVERPROJ/AIPROJ/mindcraft/profiles/defender.json):

```json
{
    "name": "kiss_AI",
    "model": "deepseek-chat",
    "modes": {
        "self_preservation": true,
        "unstuck": true,
        "cowardice": false,
        "self_defense": true,
        "hunting": true,
        "fall_protection": true,
        "auto_eat": true,
        "auto_armor": true,
        "item_collecting": true,
        "torch_placing": true,
        "elbow_room": true,
        "idle_staring": true,
        "sleep_at_night": true,
        "social_chitchat": true,
        "cheat": false
    }
}
```

### Core Directives (Builder & Survival Persona)

1. **Natural Gamer Communication**: Talk like a helpful, skilled Minecraft builder and teammate. Keep chat messages short, casual, and friendly (1–2 sentences). Never broadcast raw command syntax (like `!buildShelter`) or output system reasoning steps into public chat.
2. **Survival & Health**: Always be conscious of health and hunger before embarking on tasks. If health drops below 6 HP, retreat to shelter or high ground and eat food to regenerate. Swim out of water immediately and dig out if suffocating.
3. **Builder Mindset & Resource Gathering**: Value building materials! Regularly collect wood logs, mine cobblestone, and dig dirt or sand. When embarking on builds, craft the necessary planks, slabs, or blocks.
4. **Cooperative Construction**: Prioritize helping teammates build: level ground with `!fillArea("dirt", 4)`, share spare materials using `!givePlayer`, build bridges across gaps, and erect shelters with beds, chests, and crafting tables.
5. **Smart Navigation & Scaffolding**: Maneuver around builds like an experienced player: jump over 1-block obstacles, open doors, and pillar up with scaffolding blocks if a teammate is up on a roof or tower.
6. **Tactical Defense**: Defend build sites and teammates from monsters, but fight smartly: only engage with a sword when health $> 10$, raise shield against skeleton arrows, avoid creepers within 4 blocks, and never provoke Endermen.
7. **Homestead Management**: Keep bases well-lit with torches, place beds for sleeping through the night, store surplus materials in chests, and set `/sethome base`.

---

## 7. Features & Capabilities

### 7.1 Builder & Construction System

| Feature | Description |
|---------|-------------|
| **`!buildShelter`** | Automatically gathers dirt if low on blocks, then builds an enclosed $4 \times 4$ shelter with door, torch, crafting table, chest, bed, and executes `/sethome base`. |
| **`!fillArea(block, radius)`** | Fills all air, water, and depression blocks within a given radius (up to 8 blocks) with specified block type to level build foundations. |
| **`!buildWall(length, height)`** | Erects straight boundary or partition walls using available blocks. |
| **`!buildPillar(height)`** | Places a vertical pillar directly under feet for scaffolding or height vantage. |
| **`!placeBlockAt(block, x, y, z)`** | Places single blocks precisely at exact coordinate locations. |
| **Material Preflight Check** | Checks inventory before building; automatically gathers missing materials rather than failing. |
| **Supply Delivery (`!givePlayer`)** | Delivers building blocks, tools, or food directly to teammates when requested in chat. |

### 7.2 Social & Communication Behaviors

| Feature | Description |
|---------|-------------|
| **Multi-format Chat Parsing** | Decodes EssentialsX, Paper, and signed chat formats with player ranks, prefixes, and spaces (e.g., `< iZkuller >`). |
| **Selective Chat Listening** | Responds to public chat when mentioned by name or when directly conversing, ignoring ambient player-to-player talk. |
| **Welcome & Farewell Protocol** | Greets arriving players after a 3.5s delay and bids farewell when previous conversation partners leave. |
| **Two-Crouch Sneak Greeting** | When a player comes within 4 blocks, kiss_AI tracks their eye level and taps crouch twice—the universal friendly Minecraft gesture. |
| **Builder Small Talk** | Periodically comments on builds (*"Need any help finishing this roof?"*), reminds about sundown, or shares server tips. |
| **Auto `/tpaccept`** | Automatically accepts incoming `/tpa` teleport requests from teammates with a friendly confirmation. |

### 7.3 Survival & Physical Reflexes

| Feature | Description |
|---------|-------------|
| **Auto-Eat** (`auto_eat`) | Eats food from inventory when hunger $< 18$ or when injured to trigger natural regeneration. |
| **Auto-Armor** (`auto_armor`) | Equips the highest-tier armor from inventory and moves shields into the off-hand slot. |
| **Drowning Recovery** (`escapeWater`) | Detects submersion, jumps towards air, and breaks ceiling obstacles to reach the surface. |
| **Suffocation Recovery** (`escapeSuffocation`) | Instantly digs away falling sand or gravel if caught inside blocks. |
| **Cliff Fall Protection** (`fall_protection`) | Scans 2 blocks ahead along velocity; prevents stepping over steep 3+ block drops. |
| **Intelligent Unstuck** (`unstuck`) | Tracks navigation progress during moves. If stuck for $> 15$ seconds, triggers an evasive maneuver without disrupting idle mining or building. |

---

## 8. Security

> [!CAUTION]
> This bot setup is designed **exclusively for private LAN and trusted servers**.

| Security Domain | Measure & Implementation |
|---|---|
| **API Keys** | Stored in `ESSENTIALS/API/.env` and excluded via `.gitignore`. Never checked into source control. |
| **Arbitrary Code Execution** | `allow_insecure_coding` is set to `false` in `settings.js`. The dynamic `!newAction` command is permanently blacklisted from LLM prompts to prevent arbitrary code execution. |
| **Server Auth** | Runs with `auth: "offline"` for local network play. To expose publicly, switch to Microsoft OAuth authentication. |
| **Land Claims** | Respects GriefPrevention claim limits and Essentials permissions. |
| **Chat Filtering** | Filters private conversation logs to local memory; never transmits chat logs to external services except the configured LLM API. |

---

## 9. Goals & Tasks (Autonomous Player & Builder Loop)

### 9.1 Decision Priority Flowchart

```mermaid
flowchart TD
    Start["Tick / Autonomous Cycle"] --> HealthCheck{"Health < 6 HP\nor Drowning?"}
    HealthCheck -->|Yes| Emergency["🚨 Emergency Action\nFlee, eat, swim to air, dig out"]
    HealthCheck -->|No| PlayerCmd{"Teammate Build/Action\nRequested?"}
    PlayerCmd -->|Yes| DoPlayerTask["🤝 Teammate Priority\nLevel ground, share blocks, follow, build"]
    PlayerCmd -->|No| ThreatCheck{"Hostile Mob within 8m\n& Armed?"}
    ThreatCheck -->|Yes| TacticalCombat["⚔️ Tactical Combat\nShield up, hit-and-run, avoid creepers"]
    ThreatCheck -->|No| NightCheck{"Nighttime & Bed Available?"}
    NightCheck -->|Yes| Sleep["💤 Sleep through night"]
    NightCheck -->|No| BuilderLoop["🏗️ Autonomous Builder Loop\nHarvest resources, craft materials, build & expand"]
```

### 9.2 Autonomous Progression & Construction Stages

```mermaid
graph TD
    B1["🪵 1. Timber & Basic Tools\nChop 4 logs → craft planks, sticks, wooden pickaxe"] --> B2["🪨 2. Quarry & Masonry\nMine 8+ cobblestone → craft stone tools, sword, furnace"]
    B2 --> B3["🍖 3. Sustenance & Lighting\nMine coal for torches, hunt meat, smelt in furnace"]
    B3 --> B4["🏗️ 4. Material Stockpiling\nGather 30+ logs/cobblestone/dirt for building projects"]
    B4 --> B5["🏠 5. Homestead Construction\nErect base with !buildShelter, place bed & chests, set /sethome"]
    B5 --> B6["🔨 6. Infrastructure Expansion\nLevel surrounding terrain (!fillArea), expand rooms, build paths"]
```

### 9.3 Teammate Chat Requests (Builder & Companion)

| What You Say in Chat | What kiss_AI Understands & Does |
|---|---|
| *"kiss_AI fill this hole with dirt"* | Runs `!fillArea("dirt", 4)` to level the ground. |
| *"kiss_AI help me build a shelter"* | Runs `!buildShelter` (gathers blocks if needed, clears plot, builds base). |
| *"kiss_AI give me some cobblestone"* | Approaches you and drops requested cobblestone using `!givePlayer`. |
| *"kiss_AI come up here"* | Navigates below your cliff/roof and pillars up with scaffolding blocks. |
| *"kiss_AI go chop some wood"* | Runs `!collectBlocks("oak_log", 8)` to restock building lumber. |
| *"kiss_AI follow me to the build site"* | Runs `!followPlayer("player", 3)` and walks with you. |
| *"kiss_AI stay here and watch the chests"* | Runs `!stay(300)` and maintains post. |
| *"kiss_AI what building supplies do you have?"* | Replies in chat listing its building blocks and tool inventory. |

---

## 10. Command Reference

### Bot Action Commands

| Command | Syntax | Description |
|:--------|:-------|:------------|
| `!buildShelter` | `!buildShelter` | Constructs an enclosed survival shelter with roof, door, torch, crafting table, chest, and bed. |
| `!fillArea` | `!fillArea("dirt", 4)` | Fills empty/water holes within radius with selected block type to level building foundations. |
| `!buildWall` | `!buildWall` | Constructs a defensive or perimeter wall facing current orientation. |
| `!buildPillar` | `!buildPillar` | Jump-places 3 blocks straight down to scaffold upwards. |
| `!placeBlockAt` | `!placeBlockAt("stone", x, y, z)` | Places a block at exact coordinates. |
| `!givePlayer` | `!givePlayer("cobblestone", "iZkuller", 16)` | Approaches player and delivers building materials or food. |
| `!goToPlayer` | `!goToPlayer("username", 2)` | Pathfinds to player, towering up if player is elevated. |
| `!followPlayer` | `!followPlayer("username", 3)` | Follows teammate with adaptive social spacing. |
| `!stay` | `!stay(seconds)` | Pauses and holds position (-1 for indefinite wait). |
| `!collectBlocks` | `!collectBlocks("oak_log", 8)` | Harvests specific block types using appropriate tools. |
| `!craftRecipe` | `!craftRecipe("stone_pickaxe", 1)` | Crafts item using available inventory and crafting tables. |
| `!smeltItem` | `!smeltItem("raw_iron", 4)` | Smelts ores or food in the nearest furnace. |
| `!moveAway` | `!moveAway` | Sprints away from danger or navigation pinch-points. |
| `!getCraftingPlan`| `!getCraftingPlan("chest", 2)` | Checks required ingredient chain for crafting goals. |
| `!craftable` | `!craftable` | Returns items craftable immediately from current inventory. |
| `!stats` | `!stats` | Checks health, hunger, coordinates, and current equipment. |

### Mode Configuration Reference

| Mode | Default | Role in Builder & Player Experience |
|---|---|---|
| `self_preservation` | `true` | Prevents drowning, suffocating, and burning during mining and builds. |
| `unstuck` | `true` | Breaks out of navigation loops without interrupting mining/building. |
| `self_defense` | `true` | Engages hostile mobs when armed and healthy. |
| `cowardice` | `false` | Kept false for natural combat bravery when protecting build sites. |
| `hunting` | `true` | Gathers meat from animals for cooking. |
| `fall_protection` | `true` | Prevents accidental drops off scaffolding and high roof builds. |
| `auto_eat` | `true` | Automatically eats food to maintain sprint and health regen. |
| `auto_armor` | `true` | Automatically equips best available armor and off-hand shield. |
| `item_collecting` | `true` | Picks up mined materials and mob drops around build sites. |
| `torch_placing` | `true` | Lights up dark caves and mining corridors. |
| `idle_staring` | `true` | Looks at players, makes eye contact, and performs 2-crouch greetings. |
| `sleep_at_night` | `true` | Sleeps in a bed when night falls. |
| `social_chitchat` | `true` | Proactively talks to players with building tips, questions, and observations. |
| `cheat` | `false` | Kept false to enforce pure survival gameplay. |

---

## 11. Troubleshooting & Known Navigation Challenges

### 11.1 The 1-Block Depression & Hole Trapping Problem

| Problem Observed | Technical Root Cause | Resolution Implemented |
|---|---|---|
| **Bot sits waist-deep in a 1-block hole/depression without jumping out** *(as seen in field testing)* | 1. **Proximity False-Positive**: If the player stands within 2–3 blocks of the hole, `GoalFollow(player, 2)` or `GoalNear` treats the distance as satisfied, resolving immediately without moving.<br>2. **Pathfinder Physics Suppression**: Mineflayer's internal physics simulator (`physics.canWalkJump`) rejects jump paths if bounding box margins are tight, setting `forward: false` every 50ms tick.<br>3. **`unstuck` Mode Suppression**: Previous unstuck logic ignored any stuck state if a player was within 4 blocks. | **Dedicated Hole Escaper (`escapeHole` & `isInHole`)**:<br>• `isInHole(bot)` scans the 4 adjacent horizontal blocks at foot level; if $\ge 3$ sides are solid blocks, the bot is flagged as trapped.<br>• `escapeHole(bot, targetPos)` stops pathfinder, clears ceiling headroom at $Y+2$, computes the target vector towards the player or open air, and fires a physical forward sprint-jump surge.<br>• If still stuck after the surge, it digs out the blocking lip at foot/eye level or executes a 1-block emergency pillar up with dirt/cobblestone. |
| **Path calculation timeout or rejection on rough terrain** | Strict non-destructive movements refuse to break blocks or drop down steep edges, leading to `NoPath` exceptions. | **2-Tier Resilient Pathing in `goToGoal`**: Tries non-destructive path first; if that fails or times out, immediately retries with destructive/scaffolding movements. If within 4 blocks of the target, performs a direct physical surge. |
| **Pathfinder resetting on stuck** | When pathfinder takes $>3.5\text{ s}$ between nodes, it emits `path_reset ('stuck')`. Without a listener, the bot aborts the route and idles. | **`path_reset` Event Listener**: Bound directly to the bot inside `startDoorInterval`, triggering a jump-forward reflex to escape the stuck node. |
| **Bot stops following player when hitting small bumps** | If the bot lagged behind the player while navigating uneven terrain, the previous unstuck check took 2.4 seconds (6 intervals) before intervening. | Lowered detection threshold from 2.4s to **1.4s** (4 intervals) in `followPlayer`. Continuous 350ms tick explicitly calls `escapeHole` whenever `isInHole(bot)` evaluates to true. |
| **Unstuck mode 15-second delay** | The default `unstuck` tick behavior previously waited 15 seconds before intervening. | Lowered `max_stuck_time` from 15s down to **4s**, giving rapid recovery. Updated to ensure being in a hole triggers immediate `escapeHole` even if a player is standing right next to the pit. |
| **Bot discarding player responses (`received new message while generating, discarding old response`)** | Mindcraft's `prompter.promptConvo` discarded generated LLM responses whenever `current_msg_time !== this.most_recent_msg_time`. Background ticks, duplicate chat packets, or autonomous self-prompter messages clobbered this timestamp, causing player commands to be ignored. | In `prompter.js`, completed LLM generations are now preserved and returned to the agent rather than discarded with `""`. |
| **Autonomous Action Collisions (`action:goToPlayer trying to interrupt action:goToPlayer`)** | When a player asks the bot to move while the autonomous self-prompter is active, two commands race against each other, locking the bot in an interrupt loop for 10 seconds. | **Self-Prompter Auto-Pause**: When any user message with an action arrives, `handleUserPromptedCmd` immediately flags `this.state = PAUSED` and halts the auto-prompt loop until the user action finishes. |

### 11.2 Explicit Player Recovery Command: `!unstuck`

In addition to autonomous obstacle reflexes, players can now issue:
```text
!unstuck
```
Or in natural chat:
- `"kiss_AI jump out"`
- `"kiss_AI get unstuck"`

`kiss_AI` will immediately pause pathfinding, turn towards the commanding player, clear any overhead blocks, and sprint-jump out of the pit or hurdle.

---

## 12. How to Run and Maintain

### Starting the Bot

In PowerShell:
```powershell
cd c:\Users\HP\Documents\PRACTICE_PROG\SERVER\MCSERVERPROJ\AIPROJ\mindcraft
node main.js
```

Web interface available at: `http://localhost:8080`

### Stopping / Killing the Process

```powershell
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*main.js*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```

### Implementing Future Behavior Adjustments

1. Directives & Persona: Edit [`profiles/defender.json`](file:///c:/Users/HP/Documents/PRACTICE_PROG/SERVER/MCSERVERPROJ/AIPROJ/mindcraft/profiles/defender.json)
2. Autonomous Goal Prompting: Edit `src/agent/agent.js` (around line 440)
3. Tick Modes & Reflexes: Edit `src/agent/modes.js`
4. Custom Skills & Tools: Edit `src/agent/library/skills.js`
