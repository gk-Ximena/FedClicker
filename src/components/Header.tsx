import { getCurrentWindow } from "@tauri-apps/api/window";

type HeaderProps = {
  /** The coins: clicks you can spend. */
  balance: number;
  /** Shown under the balance only while a boost is running, e.g. "Warm Blanket x2 · 42s". */
  boostLabel?: string;
};

export function Header({ balance, boostLabel }: HeaderProps) {
  const shown = Math.floor(balance).toLocaleString();
  return (
    // The header doubles as the window's drag handle (the window has no title bar).
    <header className="header" data-tauri-drag-region>
      {/* Profile: placeholder until profiles are designed */}
      <div className="header__profile" aria-hidden="true" />

      <div className="header__info" data-tauri-drag-region>
        <span className="header__total" aria-label={`Balance: ${shown} clicks`}>
          {shown}
        </span>
        {boostLabel && <span className="header__boost">{boostLabel}</span>}
      </div>

      <button
        className="header__close"
        onClick={() => getCurrentWindow().close()}
        aria-label="Close Fed Clicker"
      >
        X
      </button>
    </header>
  );
}
