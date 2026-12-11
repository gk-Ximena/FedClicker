import { useCallback, useRef, useState } from "react";
import { Header } from "./components/Header";
import { JourneyBadge } from "./components/JourneyBadge";
import { JourneyCard } from "./components/JourneyCard";
import { LoadingScreen } from "./components/LoadingScreen";
import { Stage } from "./components/Stage";
import { UpgradePanel } from "./components/UpgradePanel";
import { boostSecondsLeft, upgradesOfGoal } from "./game/gameState";
import { journey } from "./game/stages";
import { useGame } from "./hooks/useGame";
import "./App.css";

function App() {
  const { state, now, tap, buy, rename, save } = useGame();
  const { index: stage, progress } = journey(state.lifetime);

  // Journey card open/close. Focus goes back to the badge when it closes.
  const [journeyOpen, setJourneyOpen] = useState(false);
  const badgeRef = useRef<HTMLButtonElement>(null);
  // The loading screen covers the game until it has finished.
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  const closeJourney = useCallback(() => {
    setJourneyOpen(false);
    badgeRef.current?.focus();
  }, []);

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
      <Header
        balance={state.balance}
        boostLabel={boostLabel}
        onBeforeClose={save}
        badge={
          <JourneyBadge
            ref={badgeRef}
            stage={stage}
            progress={progress}
            open={journeyOpen}
            onClick={() => (journeyOpen ? closeJourney() : setJourneyOpen(true))}
          />
        }
      />
      {journeyOpen && (
        <JourneyCard name={state.name} lifetime={state.lifetime} onRename={rename} onClose={closeJourney} />
      )}
      <Stage stage={stage} onTap={tap} />
      <UpgradePanel state={state} now={now} onBuy={buy} />
      {loading && <LoadingScreen onDone={finishLoading} />}
    </main>
  );
}

export default App;
