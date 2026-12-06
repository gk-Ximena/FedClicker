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
