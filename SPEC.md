# Space Shooter Game — Specification

## Overview

A retro vertical-scrolling 2D space shooter (Galaga-style) built with **Phaser 3**.
The player controls a spaceship flying upward through waves of enemies and hazards, culminating in a boss fight at the end of each level.

---

## Tech Stack

- **Engine:** Phaser 3 (CDN or npm)
- **Language:** JavaScript (ES6+)
- **Target:** Browser (desktop)
- **Resolution:** 480 × 640 px (portrait)

---

## Core Requirements

| # | Requirement |
|---|-------------|
| R1 | Player ship moves in all 4 directions via arrow keys / WASD |
| R2 | Player fires bullets with spacebar (auto-fire on hold) |
| R3 | Space background scrolls vertically (parallax layers) |
| R4 | Enemies fly in from the top in formation waves |
| R5 | Collision detection: bullets ↔ enemies, enemies ↔ player |
| R6 | Player has 3 lives; losing all lives shows Game Over screen |
| R7 | Score increments per enemy kill; displayed in HUD |
| R8 | Power-ups drop from defeated enemies (weapon upgrade, shield, speed) |
| R9 | Asteroids spawn as environmental hazards |
| R10 | Boss enemy appears at end of each level with multi-phase attacks |
| R11 | High score persists via localStorage; top 5 shown on leaderboard screen |
| R12 | Sound FX for shooting, hit, explosion |

---

## Milestones

### Milestone 1 — Core Game Loop *(playable)*

**Goal:** A working vertical-scrolling shooter with a player, enemies, bullets, lives, and score.

**Features:**
- Scrolling parallax space background (2 layers)
- Player ship with thrust animation, 4-directional movement
- Single bullet type fired by player
- One enemy type flying in simple straight-line waves
- Enemy hit detection + explosion animation
- Player takes damage and loses a life on enemy collision
- HUD: score, lives remaining
- Game Over screen with restart button

**Assets used:**

| Role | File |
|------|------|
| Player ship | [`Legacy Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-01.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-01.png) |
| Player thrust | [`Legacy Collection/Assets/Characters/top-down-shooter-ship/spritesheets/thrust/ship-01.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-ship/spritesheets/thrust/ship-01.png) |
| Enemy (basic) | [`Legacy Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-01.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-01.png) |
| Enemy death | [`Legacy Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-explosion.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-explosion.png) |
| Player bullet | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/shoot/shoot1.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/shoot/shoot1.png) |
| Explosion FX | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/explosion/sprites/explosion1.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/explosion/sprites/explosion1.png) — `explosion5.png` |
| Hit FX | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/Hit/sprites/hit1.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/Hit/sprites/hit1.png) — `hit4.png` |
| BG layer 1 (stars) | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/background/layered/bg-stars.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/background/layered/bg-stars.png) |
| BG layer 2 (deep space) | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/background/layered/bg-back.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/background/layered/bg-back.png) |
| Sound: shoot | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/Sound FX/shot 1.wav`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/Sound%20FX/shot%201.wav) |
| Sound: explosion | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/Sound FX/explosion.wav`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/Sound%20FX/explosion.wav) |
| Sound: hit | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/Sound FX/hit.wav`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/Sound%20FX/hit.wav) |

---

### Milestone 2 — Waves, Hazards & Power-ups *(playable)*

**Goal:** Expand into a multi-wave game with varied enemies, asteroid hazards, and power-up drops.

**Features (adds to M1):**
- 3 enemy types with distinct movement patterns (straight, sine-wave, dive-bomb)
- Formation waves that escalate in difficulty over time
- Asteroids spawn from top as hazards (damage player, deflected by bullets)
- 4 power-up types drop randomly from enemies:
  - Double Shot (shoot two bullets)
  - Shield (absorbs one hit)
  - Speed Boost (temporary)
  - Rapid Fire (temporary)
- Flash FX on player hit; brief invincibility frames
- Wave counter displayed in HUD
- Improved parallax: 3 layers including planet props

**Assets used (adds to M1):**

| Role | File |
|------|------|
| Enemy type 2 | [`Legacy Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-02.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-02.png) |
| Enemy type 3 | [`Legacy Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-03.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-enemies/spritesheets/enemy-03.png) |
| Enemy medium | [`Legacy Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-medium.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-medium.png) |
| Enemy small | [`Legacy Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-small.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-small.png) |
| Asteroid variants | [`Legacy Collection/Assets/Packs/asteroid-fighter/PNG/asteroids/asteroid-1.png`](Legacy%20Collection/Assets/Packs/asteroid-fighter/PNG/asteroids/asteroid-1.png) — `asteroid-5.png` |
| Asteroid (SpaceShooter) | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/asteroids/asteroid.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/asteroids/asteroid.png) |
| Asteroid small | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/asteroids/asteroid-small.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/asteroids/asteroid-small.png) |
| Power-up 1 (double shot) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up1.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up1.png) |
| Power-up 2 (shield) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up2.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up2.png) |
| Power-up 3 (speed) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up3.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up3.png) |
| Power-up 4 (rapid fire) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up4.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/Sprites/PowerUps/power-up4.png) |
| Laser bolts (upgraded bullet) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/spritesheets/laser-bolts.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/spritesheets/laser-bolts.png) |
| Alt bullet | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/shoot/shoot2.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/shoot/shoot2.png) |
| Flash FX | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/flash/flash.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/flash/flash.png) |
| BG planet prop | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/background/layered/bg-planet.png`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/background/layered/bg-planet.png) |
| Space env stage | [`Legacy Collection/Assets/Environments/top-down-space-environment/PNG/layers/stage-back.png`](Legacy%20Collection/Assets/Environments/top-down-space-environment/PNG/layers/stage-back.png) |
| Planet prop big | [`Legacy Collection/Assets/Environments/space_background_pack/Blue Version/layered/prop-planet-big.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Blue%20Version/layered/prop-planet-big.png) |
| Planet prop small | [`Legacy Collection/Assets/Environments/space_background_pack/Blue Version/layered/prop-planet-small.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Blue%20Version/layered/prop-planet-small.png) |

---

### Milestone 3 — Boss Fights, Levels & Leaderboard *(playable)*

**Goal:** Complete game with 3 levels, a boss at the end of each, and a persistent leaderboard.

**Features (adds to M2):**
- 3 distinct levels, each with a unique background and escalating enemy patterns
- Boss fight at end of each level:
  - Phase 1: Boss enters, fires bolt projectiles
  - Phase 2 (50% HP): Activates ray beam sweep attack
  - Boss has HP bar shown in HUD
- Player ship selection screen (3 ship variants)
- Title screen and Level Complete screen
- High score leaderboard (top 5, stored in localStorage)
- Enter initials on new high score
- Enemy big ships as mini-bosses in later waves

**Assets used (adds to M2):**

| Role | File |
|------|------|
| Boss ship | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/boss.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/boss.png) |
| Boss thrust | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/boss-thrust.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/boss-thrust.png) |
| Boss cannon left | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/cannon-left.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/cannon-left.png) |
| Boss cannon right | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/cannon-right.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/cannon-right.png) |
| Boss bolt projectile | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/bolt.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/bolt.png) |
| Boss ray beam | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/rays.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/rays.png) |
| Boss helmet detail | [`Legacy Collection/Assets/Misc/top-down-boss/PNG/spritesheets/helmet.png`](Legacy%20Collection/Assets/Misc/top-down-boss/PNG/spritesheets/helmet.png) |
| Enemy big (mini-boss) | [`Legacy Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-big.png`](Legacy%20Collection/Assets/Packs/SpaceShipShooter/spritesheets/enemy-big.png) |
| Ship variant 2 | [`Legacy Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-02.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-02.png) |
| Ship variant 3 | [`Legacy Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-03.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-03.png) |
| Ship variant 4 | [`Legacy Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-04.png`](Legacy%20Collection/Assets/Characters/top-down-shooter-ship/spritesheets/red/ship-04.png) |
| Level 2 BG stars | [`Legacy Collection/Assets/Environments/space_background_pack/Blue Version/layered/blue-stars.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Blue%20Version/layered/blue-stars.png) |
| Level 2 BG back | [`Legacy Collection/Assets/Environments/space_background_pack/Blue Version/layered/blue-back.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Blue%20Version/layered/blue-back.png) |
| Level 3 BG | [`Legacy Collection/Assets/Environments/space_background_pack/Old Version/layers/parallax-space-backgound.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Old%20Version/layers/parallax-space-backgound.png) |
| Level 3 BG stars | [`Legacy Collection/Assets/Environments/space_background_pack/Old Version/layers/parallax-space-stars.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Old%20Version/layers/parallax-space-stars.png) |
| Level 3 ring planet | [`Legacy Collection/Assets/Environments/space_background_pack/Old Version/layers/parallax-space-ring-planet.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Old%20Version/layers/parallax-space-ring-planet.png) |
| Level 3 far planets | [`Legacy Collection/Assets/Environments/space_background_pack/Old Version/layers/parallax-space-far-planets.png`](Legacy%20Collection/Assets/Environments/space_background_pack/Old%20Version/layers/parallax-space-far-planets.png) |
| Asteroid env (level 3) | [`Legacy Collection/Assets/Environments/top-down-space-environment/PNG/layers/cut-out-sprites/asteroid-01.png`](Legacy%20Collection/Assets/Environments/top-down-space-environment/PNG/layers/cut-out-sprites/asteroid-01.png) — `asteroid-05.png` |
| Sound: shoot alt | [`Legacy Collection/Assets/Packs/SpaceShooter/Space Shooter files/Sound FX/shot 2.wav`](Legacy%20Collection/Assets/Packs/SpaceShooter/Space%20Shooter%20files/Sound%20FX/shot%202.wav) |

---

## Controls

| Key | Action |
|-----|--------|
| Arrow keys / WASD | Move ship |
| Space | Fire |
| P | Pause |

---

## Scoring

| Event | Points |
|-------|--------|
| Enemy small kill | 100 |
| Enemy medium kill | 250 |
| Enemy big / mini-boss kill | 500 |
| Boss kill | 2000 |
| Power-up collected | 50 |
| Level complete bonus | 1000 |
