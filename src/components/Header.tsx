type HeaderProps = {
  totalClicks: number;
};

export function Header({ totalClicks }: HeaderProps) {
  return (
    <header className="header">
      <span className="header__label">Clicks</span>
      <span className="header__total" aria-live="polite">
        {totalClicks.toLocaleString()}
      </span>
    </header>
  );
}
