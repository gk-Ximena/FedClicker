import { Header } from "./components/Header";
import { Stage } from "./components/Stage";
import { UpgradePanel } from "./components/UpgradePanel";
import { SUPER_BOOST_MULTIPLIER } from "./game/upgrades";
import { useClicker } from "./hooks/useClicker";
import "./App.css";

function App() {
  const game = useClicker();

  return (
    <main className="game">
      <Header
        totalClicks={game.totalClicks}
        boostLabel={
          game.boostActive
            ? `Boost x${SUPER_BOOST_MULTIPLIER} · ${game.boostSecondsLeft}s`
            : undefined
        }
      />
      <Stage onTap={game.tap} />
      <UpgradePanel
        balance={game.balance}
        boostSecondsLeft={game.boostSecondsLeft}
        statusOf={game.statusOf}
        onBuy={game.buy}
      />
    </main>
  );
}

export default App;
