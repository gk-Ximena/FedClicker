import { GOALS, TOYS, TOY_CHANCE, toyUpgrade, type HomeItemId, type Upgrade } from "./upgrades";

/**
 * Everything the game remembers, in one plain object (easy to save later).
 *
 * - balance:   the coins. Shown big in the header. Spent on upgrades.
 * - lifetime:  every click ever earned. Never goes down. Decides Fed's stage (step 2).
 * - goals:     how many goals are reached. Goals check the CURRENT balance.
 * - owned:     ids of everything bought (snacks, home items, level-ups, toys, used boosts).
 * - boosts:    cozy boosts running right now.
 * - toyAt:     which rare toy appeared in which goal (decided when the goal unlocks).
 * - lastTick:  last time home items were paid (ms).
 * - name:      what the player calls Fed (Journey card).
 */
export type GameState = {
  balance: number;
  lifetime: number;
  goals: number;
  owned: string[];
  boosts: { id: string; endsAt: number }[];
  toyAt: Record<number, string>;
  lastTick: number;
  name: string;
};

export function newGame(now: number): GameState {
  return { balance: 0, lifetime: 0, goals: 0, owned: [], boosts: [], toyAt: {}, lastTick: now, name: DEFAULT_NAME };
}

/**
 * Actions carry the current time and a random number, so the reducer stays pure
 * (same input → same output), which makes it easy to test.
 */
export const DEFAULT_NAME = "Fed";
export const MAX_NAME_LENGTH = 16;

export type GameAction =
  | { type: "rename"; name: string }
  | { type: "tap"; now: number; rand: number }
  | { type: "tick"; now: number; rand: number }
  | { type: "buy"; id: string; now: number };

export type CardStatus =
  | "affordable"
  | "tooExpensive"
  | "needsItem" // level-up for a home item you don't have yet
  | "bought"
  | "used" // a boost you already used
  | "active"; // a boost running now

/** Longest gap we pay home items for (the window may be throttled or the PC asleep). */
const MAX_TICK_MS = 120_000;

// ---------- Lookups ----------

/** Upgrades offered by goal `i`: its fixed ones plus a rare toy if one appeared there. */
export function upgradesOfGoal(state: GameState, i: number): Upgrade[] {
  const goal = GOALS[i];
  const toy = TOYS.find((t) => t.id === state.toyAt[i]);
  return toy ? [...goal.upgrades, toyUpgrade(toy, goal.at)] : goal.upgrades;
}

function findUpgrade(state: GameState, id: string): Upgrade | undefined {
  for (let i = 0; i < state.goals; i++) {
    const u = upgradesOfGoal(state, i).find((x) => x.id === id);
    if (u) return u;
  }
  return undefined;
}

function ownedUpgrades(state: GameState): Upgrade[] {
  return state.owned.map((id) => findUpgrade(state, id)).filter((u): u is Upgrade => !!u);
}

// ---------- Numbers ----------

/** Base value of one click: 1 + every snack. Home items click with this value too. */
export function clickValue(state: GameState): number {
  return ownedUpgrades(state).reduce((v, u) => (u.effect.kind === "snack" ? v + u.effect.perClick : v), 1);
}

/** Product of all toys you own (only your own clicks). */
export function toyMultiplier(state: GameState): number {
  return ownedUpgrades(state).reduce((m, u) => (u.effect.kind === "toy" ? m * u.effect.multiplier : m), 1);
}

export function boostMultiplier(state: GameState, target: "clicks" | "home", now: number): number {
  let m = 1;
  for (const b of state.boosts) {
    if (b.endsAt <= now) continue;
    const u = findUpgrade(state, b.id);
    if (u?.effect.kind === "boost" && u.effect.target === target) m *= u.effect.multiplier;
  }
  return m;
}

/** What one tap on Fed is worth right now. */
export function tapValue(state: GameState, now: number): number {
  return clickValue(state) * toyMultiplier(state) * boostMultiplier(state, "clicks", now);
}

/** Home item clicks per second (level-ups make an item faster). */
export function homeClicksPerSecond(state: GameState): number {
  const every: Partial<Record<HomeItemId, number>> = {};
  for (const u of ownedUpgrades(state)) {
    const e = u.effect;
    if (e.kind === "home" || e.kind === "levelUp") every[e.item] = Math.min(every[e.item] ?? Infinity, e.everySeconds);
  }
  // A level-up only counts if you own the item itself.
  return Object.entries(every).reduce((sum, [item, s]) => (state.owned.includes(item) ? sum + 1 / (s as number) : sum), 0);
}

/** Balance earned per second by home items right now. */
export function homeIncome(state: GameState, now: number): number {
  return homeClicksPerSecond(state) * clickValue(state) * boostMultiplier(state, "home", now);
}

// ---------- Cards ----------

export function cardStatus(state: GameState, u: Upgrade, now: number): CardStatus {
  const owned = state.owned.includes(u.id);
  if (u.effect.kind === "boost") {
    const running = state.boosts.some((b) => b.id === u.id && b.endsAt > now);
    if (running) return "active";
    if (owned) return "used";
  } else if (owned) {
    return "bought";
  }
  if (u.effect.kind === "levelUp" && !state.owned.includes(u.effect.item)) return "needsItem";
  return state.balance >= u.cost ? "affordable" : "tooExpensive";
}

export function boostSecondsLeft(state: GameState, id: string, now: number): number {
  const b = state.boosts.find((x) => x.id === id);
  return b ? Math.max(0, Math.ceil((b.endsAt - now) / 1000)) : 0;
}

// ---------- Goals and rare toys ----------

/**
 * When goal `i` unlocks, maybe a rare toy appears there.
 * Not on the first goal. 40% chance, and never more than 2 goals in a row without one.
 */
function rollToy(state: GameState, i: number, rand: number): string | undefined {
  if (i === 0) return undefined;
  const offered = Object.values(state.toyAt);
  const left = TOYS.filter((t) => !offered.includes(t.id));
  if (left.length === 0) return undefined;
  const drought = i >= 3 && !state.toyAt[i - 1] && !state.toyAt[i - 2];
  if (!drought && rand >= TOY_CHANCE) return undefined;
  const r = drought ? rand : rand / TOY_CHANCE; // reuse the roll, spread over 0..1
  return left[Math.min(left.length - 1, Math.floor(r * left.length))].id;
}

function unlockGoals(state: GameState, rand: number): GameState {
  let s = state;
  while (s.goals < GOALS.length && s.balance >= GOALS[s.goals].at) {
    const toy = rollToy(s, s.goals, rand);
    s = { ...s, goals: s.goals + 1, toyAt: toy ? { ...s.toyAt, [s.goals]: toy } : s.toyAt };
  }
  return s;
}

function earn(state: GameState, amount: number, rand: number): GameState {
  if (amount <= 0) return state;
  return unlockGoals({ ...state, balance: state.balance + amount, lifetime: state.lifetime + amount }, rand);
}

// ---------- Reducer ----------

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "rename": {
      const name = action.name.trim().slice(0, MAX_NAME_LENGTH);
      return { ...state, name: name || DEFAULT_NAME };
    }

    case "tap":
      return earn(state, tapValue(state, action.now), action.rand);

    case "tick": {
      const dt = Math.min(Math.max(action.now - state.lastTick, 0), MAX_TICK_MS) / 1000;
      // Pay home items using the boosts that were running during this tick.
      const income = homeIncome(state, action.now) * dt;
      const boosts = state.boosts.filter((b) => b.endsAt > action.now);
      return earn({ ...state, boosts, lastTick: action.now }, income, action.rand);
    }

    case "buy": {
      const u = findUpgrade(state, action.id);
      if (!u || cardStatus(state, u, action.now) !== "affordable") return state;
      const next = { ...state, balance: state.balance - u.cost, owned: [...state.owned, u.id] };
      if (u.effect.kind === "boost") next.boosts = [...state.boosts, { id: u.id, endsAt: action.now + u.effect.seconds * 1000 }];
      return next;
    }
  }
}
