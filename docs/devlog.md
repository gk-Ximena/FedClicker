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
