import { Header } from "./components/Header";
import { Stage } from "./components/Stage";
import { UpgradePanel } from "./components/UpgradePanel";
import { boostSecondsLeft, upgradesOfGoal } from "./game/gameState";
import { useGame } from "./hooks/useGame";
import "./App.css";

function App() {
  const { state, now, tap, buy } = useGame();

  // Header label for the first boost that is running, e.g. "Warm Blanket x2 · 42s".
  const running = state.boosts.find((b) => b.endsAt > now);
  let boostLabel: string | undefined;
  if (running) {
    for (let i = 0; i < state.goals && !boostLabel; i++) {
      const u = upgradesOfGoal(state, i).find((x) => x.id === running.id);
      if (u?.effect.kind === "boost") boostLabel = `${u.name} x${u.effect.multiplier} · ${boostSecondsLeft(state, u.id, now)}s`;
    }
  }

  return (
    <main className="game">
      <Header balance={state.balance} boostLabel={boostLabel} />
      <Stage onTap={tap} />
      <UpgradePanel state={state} now={now} onBuy={buy} />
    </main>
  );
}

export default App;
