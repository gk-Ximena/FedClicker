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
