import type { UpgradeStatus } from "../game/gameState";
import { UPGRADES, type UpgradeId } from "../game/upgrades";
import { UpgradeCard } from "./UpgradeCard";

type UpgradePanelProps = {
  balance: number;
  boostSecondsLeft: number;
  statusOf: (id: UpgradeId) => UpgradeStatus;
  onBuy: (id: UpgradeId) => void;
};

export function UpgradePanel({ balance, boostSecondsLeft, statusOf, onBuy }: UpgradePanelProps) {
  return (
    <section className="panel" aria-labelledby="upgrades-title">
      <h2 className="panel__title" id="upgrades-title">
        UPGRADES
      </h2>

      {/* Balance: clicks available to spend, between two lines */}
      <div className="panel__balance">
        <span className="panel__line" aria-hidden="true" />
        <span className="panel__amount">
          <span className="visually-hidden">Balance: </span>
          {balance.toLocaleString()}
          <span className="visually-hidden"> clicks</span>
        </span>
        <span className="panel__line" aria-hidden="true" />
      </div>

      <ul className="panel__list">
        {UPGRADES.map((upgrade) => (
          <li key={upgrade.id}>
            <UpgradeCard
              upgrade={upgrade}
              status={statusOf(upgrade.id)}
              secondsLeft={boostSecondsLeft}
              onBuy={() => onBuy(upgrade.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
