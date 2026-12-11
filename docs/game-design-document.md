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
| **Status** | Playable build: tapping, two upgrades, boost. New upgrade system and egg stages designed in Figma |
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

- Fed arrives as an **egg**: the game starts with the egg appearing in its little window. As you care for it, tiny cracks spread across the shell, a sign that someone is about to hatch.
- Fed grows through **stages**: egg → egg with legs → egg with arms and a face peeking through the shell → the ending.
- **Two endings are drawn in Figma; to be chosen:** *Hatched* (Fed breaks out, wearing the top of the shell as a hat and the bottom as pants) or *Almost hatched* (a big crack shows Fed's whole face).
- Along the way, Fed's little scene fills up (plants, lights, furniture), and new upgrades and cosmetics unlock. After the ending, you can keep playing.

---

## Core Mechanics

- **Tap:** each tap on Fed adds clicks. A floating "+N" drifts up and fades, and Fed squashes gently.
- **Idle:** "per second" upgrades earn clicks on their own, **only while the game is open** (also when minimized or in mini mode).
- **Balance (the coins):** the **big number in the header**. Every click adds to it, and buying an upgrade spends it.
- **Lifetime clicks:** every click ever earned. It never goes down, and it decides **Fed's stage**.

### Goals and upgrades

- The upgrade panel is a list of **goals**: the number between the two lines (e.g. **1,000**). A goal unlocks when your **current balance** reaches it.
- Each goal unlocks **3 upgrades**, priced **below** the goal, so you can buy one right away.
- **Upgrades are one-time.** Buying one lowers the balance (e.g. 1,000 → 500). The next goal (e.g. 5,000) is measured from the current balance, so you need 4,500 more. It feels easier, because each click is now worth more.
- **The next goal is shown locked:** dim lines, a lock and a muted number, with its 3 upgrades as "???" cards ("Reach 5,000 to unlock"). When the balance reaches the goal, it unlocks, ideally with a small animation.
- **Card states:** Locked (???), Too expensive, Affordable (soft peach outline), Hover, Bought ("Owned").

| Goal (balance) | Theme | Upgrade | Price | Effect |
|---|---|---|---|---|
| 1,000 | First warmth | Soft Nest | 300 | +1 per click |
| | | Warm Blanket | 500 | +0.5 per second |
| | | Lullaby | 800 | +2 per click |
| 5,000 | Cozy corner | Sunny Window | 2,000 | +2 per second |
| | | Heat Lamp | 3,000 | +4 per click |
| | | Little Plant | 4,000 | +3 per second |
| 30,000 | Playtime | Rubber Ball | 10,000 | +10 per click |
| | | Music Box | 18,000 | +10 per second |
| | | Cozy Rug | 25,000 | Per second ×1.25 |
| 150,000 | Snack time | Warm Tea | 50,000 | +30 per click |
| | | Cookie | 90,000 | +40 per second |
| | | Reading Lamp | 120,000 | Per second ×1.25 |
| 750,000 | Little treats | Berry Bowl | 250,000 | +100 per click |
| | | Rattle | 450,000 | +150 per second |
| | | Bookshelf | 600,000 | Per second ×1.25 |
| 4,000,000 | Almost ready | Honey Toast | 1,000,000 | +300 per click |
| | | Star Mobile | 1,800,000 | +400 per second |
| | | Window Seat | 2,500,000 | Per second ×1.25 |

*First proposal; numbers will be tuned. Each upgrade has its own icon in Figma.*

### Fed's stages (lifetime clicks)

| Stage | Lifetime clicks | Look |
|---|---|---|
| 1 · Egg | Start | Speckled eggshell, one small crack |
| 2 · Egg + legs | 30,000 | Legs and shoes poke out; more cracks |
| 3 · Arms + face | 2,000,000 | Little arms; Fed's eyes and smile peek through a hole in the shell |
| Ending | 50,000,000 | Hatched, or Almost hatched (to be chosen) |

### Pacing (simulated)

With about 10 minutes of active tapping at the start and then occasional taps: the first goal comes in about **5 minutes**, legs on **day 1–2**, arms and face around **day 3**, and the ending around **day 5–6** at 4 hours a day. The quiet stretch near the end is where the Boost shop and cosmetics will fit.

### Boosts (separate from upgrades, later)

- **Super Boost** (×10 per click for 30 seconds) is **not an upgrade**. It moves to its own place in the game (a small shop or button, to be designed).
- It can be bought **again and again**, and **gets more expensive each time**.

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
- **Fed** starts as an egg (cream speckled shell, cracks, peach skin peeking out) and keeps the legs and shoes from the original drawing. Stages are a component set in Figma ("Fed stages").
- **Font:** Intel One Mono (Medium, SemiBold, Bold).
- **Figma:** UI built as components with variants and color variables, so the palette can change in one place.

### Screen Layout (398 × 572)

| Area | Details |
|---|---|
| Header (63 px) | Profile, **balance** (coins), boost label while a boost runs ("Boost x10 · 27s"), close button |
| Stage (to 348 px) | Fed standing on the panel edge, floating "+N" on each tap |
| Upgrade panel | "UPGRADES", then each **goal** between two lines with its upgrade cards (351 × 59 px, 10 px radius); the next goal is locked |
| Card states | Locked (???), too expensive, affordable, hover, bought ("Owned") |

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
| Upgrade system (goals, 18 upgrades, icons) and Fed egg stages — Figma | Done (proposal) |
| Code: goals, new upgrades, auto-click, Fed stages | To do |
| Themed upgrades, cosmetics, scene | To do |
| Mini mode | To do |
| Sounds and music | To do |
| Spanish translation | To do |
| Testing and balancing | To do |
| Deployment to itch.io | To do |
| Promotion on social media | To do |
