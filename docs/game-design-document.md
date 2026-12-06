# Game Design Document — Fed Clicker

## High Level

Fed Clicker is a small, cozy clicker game with a desktop-pet feel. You tap Fed, your pet, to earn clicks, then spend them on upgrades that make each tap worth more, unlocking new resources (like auto-click) and leveling Fed up until you reach the end. It's a stress-relieving mini game for quick breaks that sits in a small window next to your other apps, with all progress saved locally on your computer.

| | |
|---|---|
| **Platform** | itch.io (planned) |
| **Engine** | Tauri, with React under consideration (same approach as Musicfy) |
| **Design tool** | Figma |
| **Genre** | Incremental / Clicker |
| **Save system** | Local, on the player's computer |
| **Status** | Design concept done; playable build next |
| **Expected release** | *To be set* |

---

## Product Objectives

> *Draft — adjust these to your own targets.*

- Ship a complete, playable build on itch.io.
- Reach a first set of downloads and player reviews on itch.io (set specific numbers).
- Finish with a polished game worthy of including in my portfolio.
- Gain hands-on experience shipping a desktop app with Tauri.

---

## Gameplay Pillars

- The theme feels cozy and relaxing.
- The narrative is simple and progressive.
- The game is low-pressure: no fail states, no punishment for stepping away.
- It stays small and unobtrusive so it can be played alongside other windows and tabs.

---

## Narrative

- The player taps Fed, and at certain click milestones they can level Fed up, until Fed reaches its final stage and the player wins.
- Along the way, the player unlocks new resources, such as an auto-clicker, at set milestones, making progress feel steady and rewarding.

---

## Core Mechanics

- **Tap:** each tap on Fed adds clicks to the total. A floating "+1" drifts up and fades, and Fed squashes on press.
- **Balance:** clicks are also a currency, spent on upgrades.
- **Upgrades:**

| Upgrade | Effect |
|---|---|
| More clicks | +5 per click |
| Super Boost | ×10 per click for 30 seconds |
| Auto-click | Unlockable resource — *details to be designed* |

- **Leveling Fed:** *milestones and stages to be designed.*

---

## Visuals

- A simple, small game window that does **not** cover the whole screen.
- A warm, earthy color palette.
- Fed and all on-screen icons are drawn from simple shapes in Figma.
- Type is bold monospace.

### Screen Layout (398 × 572)

| Area | Details |
|---|---|
| Header (63 px) | Profile button, total clicks, active boost label (only while a boost is active), close button |
| Stage (to 348 px) | Fed in the middle, floating "+1" on each tap |
| Balance | Clicks available to spend |
| Upgrade panel | Scrolling cards, 351 × 59 px, 10 px radius, 12 px side margins. States: affordable, too expensive, bought |

### Color Palette

| Element | Color |
|---|---|
| Ground | `#463D31` |
| Upgrade panel | `#50483D` |
| Header and cards | `#9E9B96` |
| Fed's head | `#857A61` |
| Fed's torso | `#D9D9D9` |
| Cursor icon | `#2D6BC2` |
| Boost arrow | `#54994A` |

### Accessibility Fixes (WCAG check, first version)

| Issue | Contrast | Fix |
|---|---|---|
| White text on header and cards | 2.77:1 — fails | Darken card fill to about `#625B50` (6.7:1), or use near-black text (7.6:1) |
| Green boost arrow on a card | 1.26:1 — fails | Lighten to about `#7BC86C` |
| Blue cursor ring on a card | 1.9:1 — fails | Lighten to about `#6FA8F5`, or put the icon on a dark circle |
| White text on upgrade panel | 9.0:1 — passes | — |

### Illustrations

| Area | Illustration |
|---|---|
| Main game screen | *(insert fed-clicker.webp)* |
| Wireframe | *(insert wireframe)* |
| Fed — stage 1 | *(insert image)* |
| Fed — final stage | *(insert image)* |

---

## Target Market

| | |
|---|---|
| **Age** | All ages |
| **Gender** | All genders |
| **Values** | Love to chill and relax. Not fans of hard games. Want a game that helps them calm down. |
| **Where to find them** | Instagram and social media in general; groups devoted to farming games. |
| **How we serve their needs** | A mini game that can be played at the same time as using other tabs and apps. |
| **Other notes** | Most likely playing on PC. |

---

## Highlighted Competitors

1. **Scratch-off incremental game**
2. **One More Pack**

---

## Timeline

*Subject to change. The original plan (release by Oct 30, 2026) has passed; new dates to be set.*

| Milestone | Status | Dates |
|---|---|---|
| Character, screen and UI design (Figma) | Done | — |
| Design missing states: card pressed, too expensive, bought, boost active | Next | *TBD* |
| Prototype tap, floating "+1" and purchase in Figma | Next | *TBD* |
| Sounds | To do | *TBD* |
| Playable build: click counter and two upgrades | To do | *TBD* |
| Auto-click and Fed leveling | To do | *TBD* |
| Animations | To do | *TBD* |
| Testing | To do | *TBD* |
| Deployment to itch.io | To do | *TBD* |
| Promotion on social media | To do | *TBD* |
