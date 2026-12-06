import { useCallback, useState } from "react";

/**
 * Holds the game's click numbers.
 *
 * - `totalClicks`: every click ever earned. Shown in the header. Never goes down.
 * - `balance`: clicks the player can spend on upgrades. Goes down when they buy one
 *   (spending arrives with the upgrades step).
 * - `clickValue`: how many clicks one tap is worth. Upgrades will raise it.
 */
export function useClicker() {
  const [totalClicks, setTotalClicks] = useState(0);
  const [balance, setBalance] = useState(0);
  const [clickValue] = useState(1);

  const tap = useCallback(() => {
    setTotalClicks((n) => n + clickValue);
    setBalance((n) => n + clickValue);
    return clickValue;
  }, [clickValue]);

  return { totalClicks, balance, clickValue, tap };
}
