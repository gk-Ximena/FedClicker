import type { ReactNode } from "react";
import { closeWindow } from "../platform/window";

type HeaderProps = {
  /** The coins: clicks you can spend. */
  balance: number;
  /** Shown under the balance only while a boost is running, e.g. "Warm Blanket x2 · 42s". */
  boostLabel?: string;
  /** The Journey badge, on the left. */
  badge: ReactNode;
  /** Runs right before the window closes (saves the game). */
  onBeforeClose?: () => void;
  /** Switch to the small always-on-top widget. */
  onMiniMode: () => void;
};

export function Header({ balance, boostLabel, badge, onBeforeClose, onMiniMode }: HeaderProps) {
  const shown = Math.floor(balance).toLocaleString();
  return (
    // The header doubles as the window's drag handle (the window has no title bar).
    <header className="header" data-tauri-drag-region>
      {badge}

      <div className="header__info" data-tauri-drag-region>
        <span className="header__total" aria-label={`Balance: ${shown} clicks`}>
          {shown}
        </span>
        {boostLabel && <span className="header__boost">{boostLabel}</span>}
      </div>

      <button className="header__mini" onClick={onMiniMode} aria-label="Mini mode" title="Mini mode">
        <span className="header__mini-icon" aria-hidden="true" />
      </button>

      <button
        className="header__close"
        onClick={() => {
          onBeforeClose?.();
          closeWindow();
        }}
        aria-label="Close Fed Clicker"
      >
        X
      </button>
    </header>
  );
}
