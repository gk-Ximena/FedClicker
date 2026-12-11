import {
  MORE_CLICKS_BONUS,
  SUPER_BOOST_MULTIPLIER,
  SUPER_BOOST_SECONDS,
  UPGRADES,
  type UpgradeId,
} from "./upgrades";

/**
 * Everything the game needs to remember. Kept in one plain object so it can be
 * saved to disk later as-is.
 */
export type GameState = {
  /** Every click ever earned. Shown in the header. Never goes down. */
  totalClicks: number;
  /** Clicks available to spend on upgrades. */
  balance: number;
  /** More clicks is a one-time upgrade. */
  ownsMoreClicks: boolean;
  /** When the current Super Boost ends (ms timestamp), or null if none is running. */
  boostEndsAt: number | null;
};

export const initialGameState: GameState = {
  totalClicks: 0,
  balance: 0,
  ownsMoreClicks: false,
  boostEndsAt: null,
};

/** Actions carry the current time so the reducer stays pure and easy to test. */
export type GameAction =
  | { type: "tap"; now: number }
  | { type: "buy"; id: UpgradeId; now: number }
  | { type: "tick"; now: number };

export type UpgradeStatus = "affordable" | "tooExpensive" | "bought" | "active";

export function isBoostActive(state: GameState, now: number): boolean {
  return state.boostEndsAt !== null && now < state.boostEndsAt;
}

/** How many clicks one tap is worth right now. */
export function getClickValue(state: GameState, now: number): number {
  const base = 1 + (state.ownsMoreClicks ? MORE_CLICKS_BONUS : 0);
  return isBoostActive(state, now) ? base * SUPER_BOOST_MULTIPLIER : base;
}

export function getUpgradeStatus(state: GameState, id: UpgradeId, now: number): UpgradeStatus {
  if (id === "moreClicks" && state.ownsMoreClicks) return "bought";
  if (id === "superBoost" && isBoostActive(state, now)) return "active";
  return state.balance >= getCost(id) ? "affordable" : "tooExpensive";
}

function getCost(id: UpgradeId): number {
  const upgrade = UPGRADES.find((u) => u.id === id);
  if (!upgrade) throw new Error(`Unknown upgrade: ${id}`);
  return upgrade.cost;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "tap": {
      const value = getClickValue(state, action.now);
      return {
        ...state,
        totalClicks: state.totalClicks + value,
        balance: state.balance + value,
      };
    }

    case "buy": {
      // Ignore the purchase if it isn't allowed (already owned, boost running, not enough clicks).
      if (getUpgradeStatus(state, action.id, action.now) !== "affordable") return state;

      const balance = state.balance - getCost(action.id);
      if (action.id === "moreClicks") {
        return { ...state, balance, ownsMoreClicks: true };
      }
      return { ...state, balance, boostEndsAt: action.now + SUPER_BOOST_SECONDS * 1000 };
    }

    case "tick": {
      // Clear a finished boost.
      if (state.boostEndsAt !== null && action.now >= state.boostEndsAt) {
        return { ...state, boostEndsAt: null };
      }
      return state;
    }
  }
}
