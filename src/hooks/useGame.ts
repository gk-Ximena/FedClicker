import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { gameReducer, newGame, tapValue } from "../game/gameState";

/** How often home items get paid and timers refresh. */
const TICK_MS = 250;

/** Connects the game rules (src/game) to React. */
export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, Date.now(), newGame);
  // "now" re-renders the screen every tick, so countdowns and the balance stay fresh.
  const [now, setNow] = useState(() => Date.now());
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const timer = setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: "tick", now: t, rand: Math.random() });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  /** Tap Fed. Returns what the tap was worth (for the floating "+N"). */
  const tap = useCallback(() => {
    const t = Date.now();
    const value = tapValue(stateRef.current, t);
    dispatch({ type: "tap", now: t, rand: Math.random() });
    return value;
  }, []);

  const buy = useCallback((id: string) => {
    const t = Date.now();
    setNow(t);
    dispatch({ type: "buy", id, now: t });
  }, []);

  const rename = useCallback((name: string) => dispatch({ type: "rename", name }), []);

  return { state, now, tap, buy, rename };
}
