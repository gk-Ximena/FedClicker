import type { CardStatus } from "../game/gameState";
import { describe, lockIcon, type Upgrade } from "../game/upgrades";
import { Tag } from "./Tag";

type UpgradeCardProps = {
  upgrade: Upgrade;
  status: CardStatus;
  /** Seconds left on a running boost. */
  secondsLeft?: number;
  /** Name of the home item a level-up needs (for "Needs … first"). */
  needs?: string;
  onBuy: () => void;
};

function priceLabel(u: Upgrade, status: CardStatus, secondsLeft = 0) {
  if (status === "bought") return "Owned";
  if (status === "used") return "Used";
  if (status === "active") return `${secondsLeft}s`;
  return u.cost.toLocaleString();
}

/** Extra words for screen readers, since the states are mostly visual. */
const SR: Record<CardStatus, string> = {
  affordable: "",
  tooExpensive: ", not enough clicks yet",
  needsItem: ", needs its home item first",
  bought: ", already bought",
  used: ", already used",
  active: ", running",
};

export function UpgradeCard({ upgrade, status, secondsLeft, needs, onBuy }: UpgradeCardProps) {
  const description = status === "needsItem" && needs ? `Needs ${needs} first` : describe(upgrade);
  return (
    <button className={`upgrade-card upgrade-card--${status}`} onClick={onBuy} disabled={status !== "affordable"}>
      <img className="upgrade-card__icon" src={upgrade.icon} alt="" draggable={false} />
      <span className="upgrade-card__name">{upgrade.name}</span>
      <span className="upgrade-card__price">
        {priceLabel(upgrade, status, secondsLeft)}
        <span className="visually-hidden">
          {status === "affordable" || status === "tooExpensive" ? " clicks" : ""}
          {SR[status]}
        </span>
      </span>
      <span className="upgrade-card__description">{description}</span>
      <Tag category={upgrade.effect.kind} />
    </button>
  );
}

/** A card from a goal you haven't reached yet: no spoilers. */
export function LockedCard({ goalAt }: { goalAt: number }) {
  return (
    <div className="upgrade-card upgrade-card--locked" aria-label={`Locked upgrade. Reach ${goalAt.toLocaleString()} to unlock`}>
      <img className="upgrade-card__icon" src={lockIcon} alt="" draggable={false} />
      <span className="upgrade-card__name">???</span>
      <span className="upgrade-card__description">Reach {goalAt.toLocaleString()} to unlock</span>
    </div>
  );
}
