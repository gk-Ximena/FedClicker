import type { UpgradeStatus } from "../game/gameState";
import type { Upgrade } from "../game/upgrades";

type UpgradeCardProps = {
  upgrade: Upgrade;
  status: UpgradeStatus;
  /** Seconds left on a running boost (only used when status is "active"). */
  secondsLeft?: number;
  onBuy: () => void;
};

/** What the right side of the card shows in each state. */
function priceLabel(upgrade: Upgrade, status: UpgradeStatus, secondsLeft = 0) {
  if (status === "bought") return "Owned";
  if (status === "active") return `${secondsLeft}s`;
  return upgrade.cost.toLocaleString();
}

/** Extra words for screen readers, since the states are mostly visual. */
const statusForScreenReaders: Record<UpgradeStatus, string> = {
  affordable: "",
  tooExpensive: ", not enough clicks yet",
  bought: ", already bought",
  active: ", running",
};

export function UpgradeCard({ upgrade, status, secondsLeft, onBuy }: UpgradeCardProps) {
  return (
    <button
      className={`upgrade-card upgrade-card--${status}`}
      onClick={onBuy}
      disabled={status !== "affordable"}
    >
      <img className="upgrade-card__icon" src={upgrade.icon} alt="" draggable={false} />
      <span className="upgrade-card__name">{upgrade.name}</span>
      <span className="upgrade-card__price">
        {priceLabel(upgrade, status, secondsLeft)}
        <span className="visually-hidden">
          {status === "affordable" || status === "tooExpensive" ? " clicks" : ""}
          {statusForScreenReaders[status]}
        </span>
      </span>
      <span className="upgrade-card__description">{upgrade.description}</span>
    </button>
  );
}
