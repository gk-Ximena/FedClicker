import { useCallback, useEffect, useReducer, useState } from "react";
import {
  gameReducer,
  getClickValue,
  getUpgradeStatus,
  initialGameState,
  isBoostActive,
} from "../game/gameState";
import type { UpgradeId } from "../game/upgrades";

/** Connects the game logic (src/game) to React. */
export function useClicker() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  // Current time, refreshed while a boost runs so the countdown updates.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (state.boostEndsAt === null) return;
    const timer = setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: "tick", now: t });
    }, 250);
    return () => clearInterval(timer);
  }, [state.boostEndsAt]);

  /** Tap Fed. Returns how many clicks the tap was worth (for the floating "+N"). */
  const tap = useCallback(() => {
    const t = Date.now();
    dispatch({ type: "tap", now: t });
    return getClickValue(state, t);
  }, [state]);

  const buy = useCallback((id: UpgradeId) => {
    const t = Date.now();
    setNow(t);
    dispatch({ type: "buy", id, now: t });
  }, []);

  const boostActive = isBoostActive(state, now);
  const boostSecondsLeft = boostActive ? Math.ceil((state.boostEndsAt! - now) / 1000) : 0;

  return {
    totalClicks: state.totalClicks,
    balance: state.balance,
    clickValue: getClickValue(state, now),
    boostActive,
    boostSecondsLeft,
    statusOf: (id: UpgradeId) => getUpgradeStatus(state, id, now),
    tap,
    buy,
  };
}
