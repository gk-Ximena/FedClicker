type UpgradePanelProps = {
  balance: number;
};

export function UpgradePanel({ balance }: UpgradePanelProps) {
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

      {/* Upgrade cards (More clicks, Super Boost) arrive on feature/upgrades */}
    </section>
  );
}
