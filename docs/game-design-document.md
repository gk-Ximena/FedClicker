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
- **Ending: Hatched** (chosen). Fed breaks out, wearing the top of the shell as a hat and the bottom like pants. Fed's body is a **Bean shape covered in soft fur** (a little ball of fur with a fluffy edge), with smooth little arms and legs and the original shoes.
- **Endless mode:** after the ending, Fed loses the shell (**Free** look: a furball sitting right on its shoes). This is the base for a **clothing system** (to be designed). Clothes come in **slots** (Hat, Neck, Body; one item per slot, mixable), each drawn on Fed's canvas so it stacks on top. Samples in Figma: Beanie, Scarf, Sweater.
- Along the way, Fed's little scene fills up (plants, lights, furniture), and new upgrades and cosmetics unlock. After the ending, you can keep playing.

---

## Core Mechanics

- **Tap:** each tap on Fed adds clicks. A floating "+N" drifts up and fades, and Fed squashes gently.
- **Idle:** "per second" upgrades earn clicks on their own, **only while the game is open** (also when minimized or in mini mode).
- **Balance (the coins):** the **big number in the header**. Every click adds to it, and buying an upgrade spends it.
- **Lifetime clicks:** every click ever earned. It never goes down, and it decides **Fed's stage**.

### Goals and upgrades

- The upgrade panel is a list of **goals**: the number between the two lines (e.g. **1,000**). A goal unlocks when your **current balance** reaches it.
- Each goal unlocks **3–5 upgrades**, priced **below** the goal.
- Buying spends the balance (e.g. 1,000 → 400). The next goal is measured from the current balance. It feels easier, because you earn faster now.
- **The next goal is shown locked:** dim lines, a lock, and "???" cards ("Reach 4,000 to unlock"). It unlocks with a small animation.
- **Card states:** Locked (???), Too expensive, Affordable (soft peach outline), Hover, Bought ("Owned"), Boost running (seconds left).
- **Every card has a category tag.**

| Category | Tag | Appears | What it does |
|---|---|---|---|
| **Snack** | Snack (butter) | Regular. Favorites **return stronger** in later goals (Cookie → Cookie Jar), plus new snacks. Never twice in the same goal. | **+N per click.** One-time each. A short eating animation; nothing stays in the scene. |
| **Home item** | Home (sage) | **Once in the whole game.** | **Stays in Fed's scene** and works as an **auto-clicker** (e.g. 1 click every 20 s). Each auto-click is worth your click value (snacks count, toys don't). |
| **Home level-up** | Lv 2 (sage outline) | Later goals | Makes a home item you own click faster (e.g. Sunny Window: every 20 s → every 10 s). |
| **Cozy boost** | Boost (blue) | Goals; **one use per card** | A **timed boost with its own animation** (e.g. Warm Blanket: clicks ×2 for 1 min). Replaces the old Super Boost. |
| **Toy** | Rare toy (rose) | **Rare and random**, can appear in any goal | **Multiplies your clicks ×2 to ×5 forever.** Doesn't affect home items. |

**Proposed upgrades** (first draft, numbers will be tuned; toys are placed where the simulation put them, but in the game they appear randomly):

| Goal | Upgrade | Category | Price | Effect |
|---|---|---|---|---|
| 1,000 | Cookie | Snack | 250 | +1 per click |
| | Sunny Window | Home | 600 | 1 click every 20 s |
| | Warm Blanket | Boost | 400 | Clicks ×2 for 1 min |
| 4,000 | Warm Tea | Snack | 1,200 | +3 per click |
| | Little Plant | Home | 2,500 | 1 click every 15 s |
| | Rattle | Rare toy | 3,500 | Your clicks ×2 forever |
| 25,000 | Cookie Jar | Snack | 8,000 | +8 per click |
| | Cozy Rug | Home | 15,000 | 1 click every 6 s |
| | Sunny Window | Lv 2 | 12,000 | Now every 10 s |
| | Lullaby | Boost | 5,000 | Home items ×2 for 2 min |
| 100,000 | Berry Bowl | Snack | 30,000 | +20 per click |
| | Reading Lamp | Home | 60,000 | 1 click every 3 s |
| | Little Plant | Lv 2 | 45,000 | Now every 6 s |
| | Music Box | Rare toy | 80,000 | Your clicks ×3 forever |
| 400,000 | Honey Toast | Snack | 120,000 | +50 per click |
| | Bookshelf | Home | 250,000 | 1 click every second |
| | Cozy Rug | Lv 2 | 180,000 | Now every 2 s |
| | Heat Lamp | Boost | 60,000 | Clicks ×3 for 90 s |
| 1,500,000 | Tea Party | Snack | 450,000 | +120 per click |
| | Window Seat | Home | 900,000 | 2 clicks every second |
| | Bookshelf | Lv 2 | 700,000 | Now 2 every second |
| | Star Mobile | Rare toy | 1,200,000 | Your clicks ×5 forever |
| | Soft Nest | Boost | 200,000 | Home items ×3 for 3 min |

*Extra toy not placed yet: Rubber Ball (×2). Each upgrade has its own icon in Figma.*

### Fed's stages (lifetime clicks)

| Stage | Lifetime clicks | Look |
|---|---|---|
| 1 · Egg | Start | Speckled eggshell, one small crack |
| 2 · Egg + legs | 40,000 | Legs and shoes poke out; more cracks |
| 3 · Arms + face | 3,000,000 | Little arms; Fed's eyes, smile and a few fur tufts peek through a hole in the shell |
| 4 · Hatched (ending) | 60,000,000 | Furry Bean Fed with the shell hat and shell pants |
| 5 · Free (endless) | After the ending | Furry Bean Fed without the shell; base for clothes later |

### Pacing (simulated)

With about 10 minutes of active tapping at the start and then occasional taps: the first goal comes in about **5 minutes**, legs on **day 2–3**, arms and face around **day 4–5**, and the hatching around **day 6–7** at 4 hours a day (about 23 hours of play in total).

---

## Window and Modes

- **Normal mode:** the 398 × 572 game window (header, Fed's scene, upgrade panel). No system title bar: drag by the header. Next to the X, a **mini mode** button.
- **Mini mode (widget, approved):** a small window (150 × 196) that **stays on top of other apps**. It shows the **balance**, **Fed** (tap to earn) and, while a boost runs, a **tiny boost timer**. An expand button opens the full window. *Clickable prototype in Figma: flow "Fed Clicker — mini widget".*

## Loading screen

- While the game starts, an **egg icon fills up with warm peach liquid** (a wavy surface with little bubbles). Below it: the percentage, a cozy message ("Warming up the nest…", "Fluffing the blankets…", "Fed is waking up…", "Ready!") and a thin progress bar.
- A small crack appears near the end, and at 100% the screen fades into the game. *Animated prototype in Figma: flow "Fed Clicker — loading".*

## Header box (left of the balance)

There's no account system: everything is saved on the computer. **Chosen: Fed's journey.** It's now part of the Header component in Figma (Journey badge + Journey card). The other ideas, kept for reference:

- **A · Fed's journey (chosen):** a round badge with Fed's current stage and a ring that fills toward the next stage. Tapping it opens Fed's journey: a name you can change, the stage, lifetime clicks, progress, and shortcuts to Settings and Mini mode.
- **B · Settings button:** a gear for sound, music, language, mini mode and "always on top".
- **C · Name tag:** shows the name the player gives Fed.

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
| First upgrades in code: More clicks, Super Boost (to be replaced) | Done |
| Figma components, card states, new palette | Done |
| Market research | Done |
| Save progress | To do |
| Upgrade system (goals, categories, icons) and Fed egg stages — Figma | Done (proposal) |
| Mini widget prototype, header box ideas — Figma | Done (proposal) |
| Furry Bean Fed, Journey badge in the header — Figma | Done |
| Clothing samples, loading screen, Figma tidy-up | Done |
| Code: goals, new upgrades, auto-click, Fed stages | To do |
| Themed upgrades, cosmetics, scene | To do |
| Mini mode | To do |
| Sounds and music | To do |
| Spanish translation | To do |
| Testing and balancing | To do |
| Deployment to itch.io | To do |
| Promotion on social media | To do |
