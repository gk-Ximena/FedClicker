# Game Design Document — Fed Clicker

## High Level

Fed Clicker is a calm, mostly idle desktop companion. Fed, a gentle and sleepy little creature, lives in a small cozy window next to your other apps. You take care of Fed with snacks, naps and toys: they earn clicks while the game is open, and tapping Fed on a break speeds things up. As Fed levels up, it changes look, its little scene grows, and new upgrades and cosmetics unlock. After about a week of relaxed play you reach the ending, and you can keep playing afterwards.

| | |
|---|---|
| **Platform** | Windows, on itch.io |
| **Engine** | Tauri + React (TypeScript) |
| **Design tool** | Figma |
| **Genre** | Idle / Incremental, desktop companion |
| **Price** | Free / pay what you want |
| **Languages** | English and Spanish |
| **Save system** | Local, on the player's computer |
| **Status** | Playable build: tapping, two upgrades, boost |
| **Expected release** | *To be set* |

---

## Product Objectives

> *Draft — adjust these to your own targets.*

- Ship a complete, playable build on itch.io.
- Reach a first set of downloads and player reviews on itch.io (set specific numbers).
- Finish with a polished game worthy of including in my portfolio.
- Document the whole build on GitHub, step by step.

---

## Gameplay Pillars

- **Cozy and calm.** Nothing flashes, nothing pressures. No fail states, no punishment for stepping away.
- **A companion, not a chore.** Mostly idle: it progresses on its own while open, and tapping is an optional, satisfying break.
- **Small and unobtrusive.** A small window, plus a mini mode that can sit on top of other apps.
- **Caring for Fed.** Every upgrade is something you do for Fed (a snack, a nap, a toy), and you see Fed and its little world grow.
- **Simple and progressive.** Clear goals, a short journey (about a week), a real ending, and freedom to keep playing.

---

## Narrative

- Fed is a calm, gentle little friend. You look after it, and in return it grows through a few stages until it reaches its final form: that's the ending.
- Along the way, Fed's little scene fills up (plants, lights, furniture), and new upgrades and cosmetics unlock.
- After the ending, the player can keep playing: collect the remaining cosmetics, keep growing the numbers, or simply keep Fed company.

---

## Core Mechanics

- **Tap:** each tap on Fed adds clicks. A floating "+N" drifts up and fades, and Fed squashes gently.
- **Idle:** auto-click upgrades earn clicks on their own, **only while the game is open** (also when minimized or in mini mode). Nothing is earned while the game is closed.
- **Balance:** clicks are also the currency for upgrades. The total never goes down.
- **Upgrades:** themed around caring for Fed, with the effect written underneath (e.g. "Warm tea — +5 per click"). Current upgrades (to be renamed to the theme):

| Upgrade | Cost | Effect |
|---|---|---|
| More clicks | 2,500 | +5 per click, one-time |
| Super Boost | 5,000 | ×10 per click for 30 seconds, can be bought again |
| Auto-click | *TBD* | Earns clicks by itself — *to be designed* |

- **Leveling Fed:** at set milestones Fed reaches a new stage. Each level can give: a new look for Fed, new upgrades, cosmetics (hats, outfits, decorations) and new things in the scene.
- **Pacing:** the ending should take about **a week** of idle play with occasional taps. Prices will be tuned to fit (2,500 taps for the first upgrade is too slow for this pace).

---

## Window and Modes

- **Normal mode:** the 398 × 572 game window (header, Fed's scene, upgrade panel). No system title bar: drag by the header, close with the X.
- **Mini mode:** a tiny window with just Fed and the count, which the player can pin on top of other apps.

---

## Audio

- Soft sounds: a gentle pop on tap, a chime when buying.
- Optional calm lofi background music.
- Separate toggles for sounds and music.

---

## Visuals

- **Dark-ish and cozy:** a dark, warm background so the window doesn't glare next to other apps, with **warm pastel** accents so it isn't plain brown. Chosen palette: **Peach cocoa**: cocoa-brown surfaces (`#2B2422` ground, `#3B312C` header, `#4A3D37` cards), peach accents (`#F0BFA2`), cream text (`#F7E6D8`), sage and soft-blue icons. Fed: peach skin `#E7B394`, sage outfit `#B9D1AF`, clay shoes `#9A6A55`. Defined as color variables in Figma.
- **A little scene** behind Fed (window, plant, rug...) that grows as Fed levels up.
- **Soft texture:** subtle grain so flat colors feel warmer.
- **Idle animations:** Fed blinks and breathes slowly while you're not tapping.
- **Fed** is open to a redesign to fit the new palette and its calm, gentle personality.
- **Font:** Intel One Mono (Medium, SemiBold, Bold).
- **Figma:** UI built as components with variants and color variables, so the palette can change in one place.

### Screen Layout (398 × 572)

| Area | Details |
|---|---|
| Header (63 px) | Profile, total clicks, boost label while a boost runs ("Boost x10 · 27s"), close button |
| Stage (to 348 px) | Fed standing on the panel edge, floating "+N" on each tap |
| Upgrade panel | "UPGRADES", balance between two lines, scrolling cards (351 × 59 px, 10 px radius) |
| Card states | Affordable, too expensive, bought ("Owned"), boost running (seconds left) |

### Accessibility

- Text on light surfaces must be dark (white on the current gray was only 2.77:1).
- Every text color is checked against WCAG AA (4.5:1) when the new palette is chosen.
- Icons are decorative (the card names say what they are).
- Keyboard: Fed and the cards work with Tab, Enter and Space. "Reduce motion" turns off movement.

### Illustrations

| Area | Illustration |
|---|---|
| Main game screen | *(insert screenshot)* |
| Fed — stages | *(insert images)* |
| Mini mode | *(insert image)* |

---

## Target Market

| | |
|---|---|
| **Age** | All ages |
| **Gender** | All genders |
| **Values** | Love to chill and relax. Not fans of hard games. Want a game that helps them calm down. |
| **Where to find them** | Instagram and social media in general; groups devoted to farming and cozy games. |
| **How we serve their needs** | A calm companion that sits next to their work and progresses by itself. |
| **Other notes** | PC (Windows). English and Spanish speakers. |

---

## Highlighted Competitors

1. **Scratch-off incremental game**
2. **One More Pack**

3. **Rusty's Retirement**: the idle game that started the "bottom of your screen" trend.
4. **Bongo Cat**: free desktop companion, earns from cosmetics.
5. **Tiny Pasture** and **Spirit City: Lofi Sessions**: cozy desktop idlers with collecting.

See [market research](market-research.md) for details and lessons.

---

## Timeline

*Subject to change. New dates to be set.*

| Milestone | Status |
|---|---|
| Character, screen and UI design (Figma) | Done |
| Project setup, Tauri + React | Done |
| Fed, click counter, layout | Done |
| Match the Figma design | Done |
| Upgrades: More clicks, Super Boost | Done (in review) |
| Figma components, card states, new palette | Done |
| Market research | Done |
| Save progress | To do |
| Auto-click and Fed leveling | To do |
| Themed upgrades, cosmetics, scene | To do |
| Mini mode | To do |
| Sounds and music | To do |
| Spanish translation | To do |
| Testing and balancing | To do |
| Deployment to itch.io | To do |
| Promotion on social media | To do |
