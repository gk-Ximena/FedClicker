# Fed Clicker — Devlog

A step-by-step record of how Fed Clicker is built. Each entry links to the branch and pull request for that step.

---

## Step 0 — Project setup

**Branch:** `main`, `develop`

- Created the repo with a README, the game design document, this devlog and a `.gitignore` for Tauri, React and Rust.
- Set up the branching plan: `main` for releases, `develop` for work in progress, and one `feature/` branch per step.

**Next:** scaffold the Tauri app on `feature/tauri-setup`.

---

## Step 1 — Tauri + React setup

**Branch:** `feature/tauri-setup` → `develop`

- Scaffolded the app with `create-tauri-app` using the **React + TypeScript** template (Vite for the front end, Rust for the Tauri side).
- Set the window to match the Figma screen: **398 × 572**, not resizable, titled "Fed Clicker".
- Set the app name, description and author in `tauri.conf.json` and `Cargo.toml`.
- Kept the template's starter screen for now, just to check the app runs.

**How to run it:**

```
npm install
npm run tauri dev
```

**Next:** replace the starter screen with Fed and a working click counter on `feature/click-counter`.

---

## Step 2 — Fed and the click counter

**Branch:** `feature/click-counter` → `develop`

- Replaced the template's starter screen with the game layout from Figma: **header** (63 px, total clicks), **stage** (down to 348 px, Fed in the middle) and the **upgrade panel** with the balance line.
- **Fed** is drawn as an SVG from simple shapes (head `#857A61`, torso `#D9D9D9`). It's a placeholder until the Figma export is swapped in.
- **Tapping Fed** adds 1 to the total clicks and the balance. Tapping with the mouse or with Enter/Space on the keyboard both work.
- A **floating "+1"** appears where you click, drifts up and fades. Fed **squashes** while pressed.
- Game state lives in a `useClicker` hook (`totalClicks`, `balance`, `clickValue`), so upgrades can plug in next.
- Used the accessibility fix from the design: **near-black text on the gray header** instead of white.
- Respects "reduce motion": the +1 just fades instead of moving.
- Removed the template's logos and the unused `greet` Rust command.

**Next:** the first two upgrades, More clicks and Super Boost, on `feature/upgrades`.

---

## Step 3 — Match the Figma design

**Branch:** `feature/match-figma` → `develop`

Compared the app to the Figma frame "Incremental" (398 × 572) and fixed what didn't match:

- **Fed:** replaced the placeholder drawing with the real Fed, exported from the Figma "Pet" frame as `src/assets/fed.svg`. Fed now stands on the top edge of the upgrade panel, as in the design, and squashes from the feet when tapped.
- **Font:** switched to **Intel One Mono** (Medium, SemiBold, Bold), bundled with `@fontsource/intel-one-mono` so it works offline.
- **Header:** profile square on the left (placeholder), total clicks at 32 px, a row reserved for the boost label (e.g. "Boost x2") so nothing jumps when a boost starts, and the **X** close button on the right.
- **Window:** removed the system title bar (`decorations: false`) to match the design. The header is now the drag handle, and the X closes the app. Added the `allow-close` and `allow-start-dragging` permissions.
- **Upgrade panel:** "UPGRADES" heading and the balance between two lines, exact sizes from Figma. Custom scrollbar (6 px track, 8 px thumb) like the Figma "Scroller".
- **+1:** now 16 px, like the design.
- **Colors:** used the same #D9D9D9 overlays at Figma's opacities (60% header, 7% panel, 70% profile).
- **Kept from the accessibility check:** header text is black instead of Figma's white (white on the gray header is only 2.77:1).
- Saved the More clicks and Super Boost icons from Figma in `src/assets/icons/` for the next step.

**Next:** the upgrade cards and buying upgrades on `feature/upgrades`.

---

## Step 4 — Upgrades

**Branch:** `feature/upgrades` → `develop`

- Added the two upgrade cards from Figma, using the icons exported in Step 3:
  - **More clicks** — 2,500 clicks, one-time: every tap is worth +5 more (1 → 6).
  - **Super Boost** — 5,000 clicks, every tap is worth ×10 for 30 seconds. Can be bought again once it ends.
- **Spending** takes clicks from the balance only. The total in the header never goes down.
- **Card states:** *affordable* (hover and press feedback), *too expensive* (muted, can't click), *bought* (shows "Owned"), *boost running* (shows the seconds left and pulses softly).
- While a boost runs, the header shows **"Boost x10 · 27s"**, using the row saved in Step 3.
- The floating number shows what each tap was really worth (+1, +6, +60…).
- **Game logic moved to `src/game/`:** `upgrades.ts` holds the upgrade list and balancing numbers, and `gameState.ts` holds all the game state in one object, changed by a reducer (`tap`, `buy`, `tick`). This keeps the rules in one place and makes saving easy later.
- Card text is black, like the header, for contrast. Icons keep their Figma colors since they're decorative (the card names say what they are).
- Tested the whole flow in a browser: buying at exactly 2,500, +6 per tap after, +60 during a boost, the countdown, the boost ending at 30 s, and disabled cards ignoring clicks.

**Next:** saving progress on your computer, on `feature/save-progress`.

---

## Step 5 — Figma components, new vision and the Peach cocoa palette

**Branch:** `feature/peach-cocoa` → `develop`

**Planning.** Answered a round of design questions and updated the [game design document](game-design-document.md). Fed Clicker is now a **calm, mostly idle desktop companion**: warm pastels on a dark background, a little scene, soft texture, idle animations, a calm and gentle Fed, upgrades themed around caring for Fed, a mini mode, sounds and lofi music, English and Spanish, Windows, free / pay what you want, and about a week to the ending.

**Research.** Wrote [market research](market-research.md) on desktop companion and cozy idle games (Rusty's Retirement, Bongo Cat, Tiny Pasture, Spirit City, Cast n Chill...). Key lessons: a clear hook, a first-class mini mode, calm audio by default, a real goal, and a look that stands out from the pixel-art crowd.

**Figma.**
- Saved a version of the original design first, so everything can be undone.
- Added a **"Fed Clicker" color variable collection** (19 variables, with code syntax like `var(--color-bg-ground)`) and **6 text styles** in Intel One Mono.
- Built **components**: *Upgrade Card* (Affordable, Hover, Too expensive, Bought, Boost running, with Name, Price, Description and Icon properties), *Header* (Boost off/on), *Fed* (Idle/Pressed) and the two icons.
- Rebuilt the screen from these components to match the code, plus a **"Card states"** review sheet.
- Explored three palettes (Peach cocoa, Sage night, Lavender butter) and chose **Peach cocoa**: dark cocoa browns with peach, sage and soft-blue accents, the calmest next to other apps.

**Code.**
- Replaced the old gray overlays with the **same color tokens as the Figma variables** (`--color-bg-ground`, `--color-text-on-surface`, ...).
- **Recolored Fed** (peach skin, sage outfit, clay shoes) and the icons, matching the Figma export.
- **Card states:** buyable cards get a soft peach outline; too-expensive and owned cards use muted text and a dimmed icon; a running boost stays bright and pulses.
- Contrast: all text passes WCAG AA (header 10.4:1, cards 8.6:1, muted text 5.3:1).

**Next:** saving progress, on `feature/save-progress`.

---

## Step 6 — Designing the upgrade system and Fed's egg stages

**Branch:** `docs/upgrade-system` → `develop` (design only, no code yet)

**Fixing a misunderstanding.** The big number in the header is the **balance** (the coins). The number between the two lines in the upgrade panel is a **goal**, not the balance.

**New system** (details in the [game design document](game-design-document.md)):
- The upgrade panel is a list of **goals** (1,000 → 5,000 → 30,000 → 150,000 → 750,000 → 4,000,000), each measured on the **current balance**.
- Each goal unlocks **3 one-time upgrades** priced below it, 18 in total, themed around keeping the egg cozy, home items, toys and snacks.
- The **next goal is shown locked**, with "???" cards.
- **Super Boost leaves the upgrades.** It will be a separate, repeatable purchase that gets more expensive each time.
- **Fed's stages** use **lifetime clicks**, so spending never slows Fed down: egg → egg with legs → arms and a peeking face → ending (Hatched or Almost hatched, to be chosen).
- Pacing was checked with a small simulation: first goal in about 5 minutes, ending in about 5–6 days at 4 hours a day.

**Figma:**
- 18 new upgrade icons plus a lock, as components bound to new `color/icon/*` variables.
- A **Goal** component (Reached/Locked) and a **Locked** state for the Upgrade Card. The Header property is renamed to **Balance**.
- An "All upgrades" sheet, a screen mockup and the full scrolling panel.
- A **Fed stages** component set (Egg, Legs, Arms + face, Hatched, Almost hatched), refining the original drawing: a real egg shape, speckles, growing cracks, and the face peeking through the shell.

**Next:** build the new system in code: goals, the 18 upgrades, per-second earnings and Fed's stages.

---

## Step 7 — Upgrade categories, mini widget and Fed's final form

**Branch:** `docs/upgrade-categories` → `develop` (design only)

**Decisions**
- **Ending A (Hatched)** chosen. Fed's hatched body won't be a plain circle: three options drawn in Figma (**Bean**, **Bun**, **Mochi**).
- Upgrades now have **categories**, each with a colored tag on its card:
  - **Snacks:** +N per click; favorites come back stronger.
  - **Home items:** once in the whole game; they stay in Fed's scene and **auto-click**, and get **level-ups** later.
  - **Cozy boosts:** one use per card, timed, with an animation. They replace Super Boost.
  - **Toys:** rare and random, they **multiply your clicks ×2–×5 forever**, but not home items.
- Pacing re-simulated with the new mix: hatching in about 23 hours of play (around day 6–7 at 4 hours a day).

**Figma**
- **Tag** component (Snack, Home, Lv 2, Boost, Rare toy) on every Upgrade Card; long names now cut off with "…".
- New icons: Cookie Jar and Tea Party. The "All upgrades" sheet and the mockups are rebuilt with the categories.
- **Mini widget** (balance, Fed, boost timer, expand button) and a **clickable prototype**: a desktop with the widget always on top ↔ the full window with a new mini-mode button. Flow "Fed Clicker — mini widget".
- **Header box ideas:** A · Fed's journey badge (recommended), B · Settings, C · Name tag.

**Update: Fed's final look and the header**
- **Body:** the Bean shape, covered in **soft fur** (a fluffy, tufted edge), with smooth little arms and legs and the original shoes.
- **Ending (Hatched):** furry Fed wears the shell hat and shell pants.
- **Endless mode (Free):** furry Fed without the shell, the base for clothes later.
- **Fed stages** set: Egg → Legs → Arms + face → Hatched → Free.
- **Header:** the profile square is now the **Journey badge** (Fed's stage in a progress ring). The pop-up is a **Journey card** component.
- **Mini widget:** approved.

**Update: Figma tidy-up and clothing samples**
- **Stage 3:** fur tufts now poke out of the hole in the shell.
- **Free Fed (endless mode):** the body now sits right on its shoes, like a furball with feet.
- **Clothing samples:** a *Clothing* component set with slots (Hat, Neck, Body) and three sample outfits: beanie + scarf, sweater, beanie + sweater. Each piece is drawn on Fed's canvas so it stacks on top.
- **Figma file reorganized:** the *Fed Clicker* page now has 4 sections (Components, Upgrades, Fed, Mini widget prototype). An *Archive* page holds the original v1 design and the earlier options. Nothing was deleted, and a version was saved before the tidy-up.

**Update: softer Fed and the loading screen**
- **Free Fed:** the tops of the legs are rounded and tucked under the fur, and every stage's socks have rounded tops, so there are no square corners left.
- **Sweater:** the sleeves now run the full length of the arm, with a cream cuff at the paw.
- **Loading screen:** an egg icon fills with warm peach liquid (wavy top, bubbles), showing the percentage, a cozy message and a progress bar, then fades into the game. It's an animated prototype in Figma (flow "Fed Clicker — loading").

---

## Step 8 — The new economy

**Branch:** `feature/economy` → `develop`

**What changed**
- The **header shows the balance** (the coins you spend), not the total.
- The upgrade panel is a list of **goals** (1,000 → 4,000 → 25,000 → 100,000 → 400,000 → 1,500,000). A goal unlocks when your **current balance** reaches it, with a gentle fade-in, and the panel scrolls to it. The **next goal** shows locked "???" cards ("Reach 4,000 to unlock").
- **Upgrade categories**, each with its own tag:
  - **Snack:** +N per click.
  - **Home:** an auto-clicker that clicks every few seconds while the game is open. Each of its clicks is worth your click value.
  - **Lv 2:** makes a home item faster. It shows "Needs … first" until you own the item.
  - **Boost:** one use, timed. Clicks ×2 / ×3, or home items ×2 / ×3. The header shows "Warm Blanket x2 · 42s", and afterwards the card says "Used".
  - **Rare toy:** multiplies your own clicks forever (×2–×5), but not home items. Toys appear **randomly** when a goal unlocks: a 40% chance from the 2nd goal on, and never more than 2 goals in a row without one.
- **Removed** More clicks and Super Boost.
- **Icons** exported from Figma into `src/assets/icons/`.

**Code**
- `src/game/upgrades.ts`: all goals, upgrades, toys, and the text under each card.
- `src/game/gameState.ts`: the rules, as a pure reducer (`tap`, `tick`, `buy`). Actions carry the time and a random number, so the same input always gives the same result, which makes it easy to test.
- `src/hooks/useGame.ts`: ticks 4 times a second to pay home items and update timers. If the window was throttled or the PC slept, it pays at most 2 minutes.
- New components: `GoalDivider`, `Tag`, `LockedCard`.

**Tested** in a browser with a fake clock and controlled random rolls: 31 checks, including goal unlocks at the exact balance, each category's effect and price, home items paying while idle, a boost running out, a toy appearing and doubling clicks, the "no toy drought" rule, level-ups needing their item, and the window never scrolling.

**Next:** Fed's stages and the Journey badge, on `feature/fed-stages`.

---

## Step 9 — Fed's stages and the Journey badge

**Branch:** `feature/fed-stages` → `develop`

**What changed**
- **Fed grows with lifetime clicks** (they never go down, so buying upgrades never slows Fed):

| Stage | Lifetime clicks | Message |
|---|---|---|
| 1 · Egg | Start | — |
| 2 · Egg + legs | 40,000 | "Fed grew little legs!" |
| 3 · Arms + face | 3,000,000 | "Fed is peeking out of the shell!" |
| 4 · Hatched (ending) | 60,000,000 | "Fed hatched!" |
| 5 · Free (endless) | 100,000,000 *(placeholder until the ending screen)* | "Fed shook off the shell!" |

- When Fed reaches a new stage, Fed **grows with a little pop**, and a message shows for a few seconds.
- The 5 drawings are **exported from Figma** (`src/assets/fed/`), all on the same 201 × 259 canvas. The old `fed.svg` is gone.
- **Journey badge** (header, left): Fed's current stage inside a **ring that fills toward the next stage**.
- **Journey card** (tap the badge):
  - Fed's **name**: tap to rename, up to 16 characters, and it goes back to "Fed" if left empty.
  - The stage, lifetime clicks, a progress bar and the next stage.
  - **Settings** and **Mini mode** buttons, disabled for now with a "Coming soon" tooltip.
  - It closes with Escape, by clicking outside or by tapping the badge again, and focus goes back to the badge.

**Code**
- `src/game/stages.ts`: the stage list and `journey(lifetime)` (current stage, next stage, progress 0–1).
- `gameState.ts`: `name` plus a `rename` action. It's ready to be saved in step 3.
- New components: `JourneyBadge`, `JourneyCard`. `Fed` and `Stage` now take the current stage.

**Tested**
- 12 logic checks (exact stage thresholds, ring math, renaming, spending never lowering lifetime) and 24 browser checks (ring at 50%, legs at 40,000, the message appearing and clearing, the card's content, rename with Enter, Escape cancelling an edit, closing by Escape, outside click or badge, focus returning to the badge).
- All 31 economy checks from step 8 still pass. The tests caught two bugs, now fixed:
  - After renaming with Enter, the same key press reopened the name field.
  - After a rename, Escape stopped closing the card.

**Next:** saving progress and the loading screen, on `feature/save-progress`.

---

## Step 10 — Saving progress and the loading screen

**Branch:** `feature/save-progress` → `develop`

**Saving**
- Progress is **saved on the player's computer**: the app's local storage, which Tauri keeps in the game's own data folder. No account or internet needed.
- **When it saves:** every 5 seconds, right after buying, unlocking a goal or renaming Fed, when the window is hidden, and just before the X closes the game.
- **Only while open:** on load, the clock starts from "now", so nothing is earned while the game is closed. A boost that was running keeps its end time, so it has usually finished by the time you're back.
- **Safe loading** (`src/game/save.ts`): the save has a version number, and every value is checked when loading.
  - Missing values get defaults.
  - Wrong or negative numbers, unknown toys, duplicates and over-long names are cleaned up.
  - An unreadable save never crashes the game: it starts fresh and keeps the old data under a backup key.
- All saving lives in `save.ts`, so it can be swapped for a real save file later without touching the rest of the game.

**Loading screen** (`src/components/LoadingScreen.tsx`, from the Figma design)
- The egg fills with warm peach liquid: a sliding wavy surface, a lighter wave behind it and rising bubbles. A small crack appears near the end.
- Below the egg: the percentage, a cozy message ("Warming up the nest…", "Fluffing the blankets…", "Fed is waking up…", "Ready!") and a progress bar.
- **Real loading:** it preloads Fed's 5 stages, every upgrade icon and the fonts. It shows for at least 1.6 s so the egg can fill, then says "Ready!" and fades into the game. You can drag the window from it. "Reduce motion" turns off the wave and bubbles.

**Tested**
- 16 save/load checks: an empty save, a round trip, no earnings while closed, the version number, broken JSON plus the backup, a partial save, tampered values and storage being blocked.
- 13 browser checks: the loading screen's percentages, messages and crack, it disappearing; reopening restores the balance, upgrades and name; nothing earned after 10 minutes closed; a broken save leading to a fresh game.
- The stage (24) and economy (31) suites still pass.

**Next:** the mini widget that stays on top of other apps, on `feature/mini-widget`.

---

## Step 11 — Mini widget

**Branch:** `feature/mini-widget` → `develop`

**What it is:** a small 150 × 196 window that **stays on top of other apps**, so Fed keeps you company while you work (from the Figma "Mini widget prototype").

**How to open and close it**
- A new **mini mode button** in the header, next to the X (a small window icon).
- The **"Mini mode"** button in the Journey card now works too.
- In the widget, the **expand button** (top-right arrows) brings back the full window.

**Inside the widget** (`src/components/MiniWidget.tsx`)
- The **balance** at the top.
- **Fed** at half size, still tappable, with small "+N" floats.
- A **boost pill** ("x2 · 42s") only while a cozy boost is running.
- Drag the widget from anywhere except Fed and the buttons.
- The game keeps ticking and saving the whole time; only the view changes.

**Window code** (`src/platform/window.ts`)
- All the Tauri window calls live in one file: resize to 150 × 196 or 398 × 572, turn "always on top" on/off, and close.
- When the game runs in a normal browser (tests, a future web build), these calls do nothing instead of crashing.
- New window permissions in `src-tauri/capabilities/default.json`: `allow-set-size` and `allow-set-always-on-top`.

**Tested**
- 22 browser checks at the real 150 × 196 size: the header button, the widget replacing the full UI, the balance kept both ways, taps (and their value) in mini, floats, the boost pill appearing and disappearing, the Journey card button, keyboard use (Enter on Fed and on expand), and nothing overflowing.
- The economy (31), stage (24) and save (13) suites still pass.
- **To check on Windows:** the real resize and always-on-top need the Tauri app (`npm run tauri dev`).

**Ideas for later:** rounded corners with a transparent window, remembering where the widget was placed, and a Settings option to turn "always on top" off.

**Next:** Fed's scene (home items in the background) and boost animations, on `feature/fed-scene`.
