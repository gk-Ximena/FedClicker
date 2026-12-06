import { getCurrentWindow } from "@tauri-apps/api/window";

type HeaderProps = {
  totalClicks: number;
  /** Shown under the total only while a boost is running, e.g. "Boost x2". */
  boostLabel?: string;
};

export function Header({ totalClicks, boostLabel }: HeaderProps) {
  return (
    // The header doubles as the window's drag handle (the window has no title bar).
    <header className="header" data-tauri-drag-region>
      {/* Profile: placeholder until profiles are designed */}
      <div className="header__profile" aria-hidden="true" />

      <div className="header__info" data-tauri-drag-region>
        <span className="header__total" aria-label={`${totalClicks.toLocaleString()} clicks`}>
          {totalClicks.toLocaleString()}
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
