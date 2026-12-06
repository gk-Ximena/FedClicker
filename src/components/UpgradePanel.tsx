type UpgradePanelProps = {
  balance: number;
};

export function UpgradePanel({ balance }: UpgradePanelProps) {
  return (
    <section className="panel" aria-label="Upgrades">
      <p className="balance">
        Balance: <strong>{balance.toLocaleString()}</strong> clicks
      </p>
      <h2 className="panel__title">Upgrades</h2>
      <p className="panel__empty">Upgrades arrive in the next step.</p>
    </section>
  );
}
