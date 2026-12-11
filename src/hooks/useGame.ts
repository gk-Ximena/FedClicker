import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { gameReducer, tapValue } from "../game/gameState";
import { loadGame, saveGame } from "../game/save";

/** How often home items get paid and timers refresh. */
const TICK_MS = 250;
/** Autosave interval. Important moments (buying, renaming, hiding, closing) save right away. */
const SAVE_MS = 5000;

/** Connects the game rules (src/game) to React. */
export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, Date.now(), loadGame);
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

  // ---------- Saving ----------
  const save = useCallback(() => saveGame(stateRef.current, Date.now()), []);

  // Every few seconds, and when the window is hidden or the page is closing.
  useEffect(() => {
    const timer = setInterval(save, SAVE_MS);
    const onHide = () => document.visibilityState === "hidden" && save();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("beforeunload", save);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("beforeunload", save);
    };
  }, [save]);

  // Right after something important changes: a purchase, a new goal, a new name.
  useEffect(() => {
    save();
  }, [save, state.owned.length, state.goals, state.name]);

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

  return { state, now, tap, buy, rename, save };
}
