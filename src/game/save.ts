/**
 * Saving and loading. Everything is stored on the player's computer:
 * Tauri keeps this storage inside the app's own data folder.
 *
 * Only this file knows HOW the game is stored, so it can later be swapped
 * for a save file without touching the rest of the game.
 */
import { DEFAULT_NAME, MAX_NAME_LENGTH, newGame, type GameState } from "./gameState";
import { GOALS, TOYS } from "./upgrades";

const KEY = "fed-clicker-save";
/** If a save can't be read, it's kept here instead of being thrown away. */
const BROKEN_KEY = "fed-clicker-save-unreadable";
export const SAVE_VERSION = 1;

type SaveFile = { version: number; savedAt: number; state: GameState };

/** Load the saved game, or start a new one. Never throws. */
export function loadGame(now: number): GameState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return newGame(now); // storage not available
  }
  if (!raw) return newGame(now);
  try {
    const file = JSON.parse(raw) as Partial<SaveFile>;
    const state = sanitize(file?.state, now);
    if (state) return state;
  } catch {
    // fall through
  }
  try {
    localStorage.setItem(BROKEN_KEY, raw);
  } catch {
    // ignore
  }
  return newGame(now);
}

/** Save the game. Returns false if it couldn't be saved. */
export function saveGame(state: GameState, now: number): boolean {
  const file: SaveFile = { version: SAVE_VERSION, savedAt: now, state };
  try {
    localStorage.setItem(KEY, JSON.stringify(file));
    return true;
  } catch {
    return false;
  }
}

const num = (v: unknown, fallback = 0) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : fallback);

/**
 * Turn whatever was in storage into a valid GameState, filling gaps with defaults.
 * Returns null if it doesn't look like a save at all.
 *
 * `lastTick` is always reset to now: Fed only earns while the game is open.
 */
export function sanitize(raw: unknown, now: number): GameState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const base = newGame(now);

  const owned = Array.isArray(r.owned) ? [...new Set(r.owned.filter((x): x is string => typeof x === "string"))] : [];
  const boosts = Array.isArray(r.boosts)
    ? r.boosts
        .filter((b): b is { id: string; endsAt: number } => !!b && typeof b.id === "string" && typeof b.endsAt === "number")
        .map((b) => ({ id: b.id, endsAt: b.endsAt }))
    : [];
  const toyIds = new Set(TOYS.map((t) => t.id));
  const toyAt: Record<number, string> = {};
  if (r.toyAt && typeof r.toyAt === "object") {
    for (const [k, v] of Object.entries(r.toyAt as Record<string, unknown>)) {
      const i = Number(k);
      if (Number.isInteger(i) && i >= 0 && i < GOALS.length && typeof v === "string" && toyIds.has(v)) toyAt[i] = v;
    }
  }
  const name = typeof r.name === "string" ? r.name.trim().slice(0, MAX_NAME_LENGTH) : "";

  const balance = num(r.balance);
  return {
    ...base,
    balance,
    // lifetime can never be below the balance
    lifetime: Math.max(num(r.lifetime), balance),
    goals: Math.min(Math.floor(num(r.goals)), GOALS.length),
    owned,
    boosts,
    toyAt,
    name: name || DEFAULT_NAME,
    lastTick: now,
  };
}
