import { useCallback, useRef, useState } from "react";
import { Header } from "./components/Header";
import { JourneyBadge } from "./components/JourneyBadge";
import { JourneyCard } from "./components/JourneyCard";
import { LoadingScreen } from "./components/LoadingScreen";
import { MiniWidget } from "./components/MiniWidget";
import { Stage } from "./components/Stage";
import { UpgradePanel } from "./components/UpgradePanel";
import { boostSecondsLeft, upgradesOfGoal } from "./game/gameState";
import { journey } from "./game/stages";
import { useGame } from "./hooks/useGame";
import { setMiniMode } from "./platform/window";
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

  // The first boost that is running, e.g. "Warm Blanket x2 · 42s" (header) / "x2 · 42s" (mini).
  const running = state.boosts.find((b) => b.endsAt > now);
  let boostLabel: string | undefined;
  let miniBoost: { icon: string; text: string } | undefined;
  if (running) {
    for (let i = 0; i < state.goals && !boostLabel; i++) {
      const u = upgradesOfGoal(state, i).find((x) => x.id === running.id);
      if (u?.effect.kind === "boost") {
        const short = `x${u.effect.multiplier} · ${boostSecondsLeft(state, u.id, now)}s`;
        boostLabel = `${u.name} ${short}`;
        miniBoost = { icon: u.icon, text: short };
      }
    }
  }

  // Mini mode: a small widget that stays on top of other apps.
  const [mini, setMini] = useState(false);
  const enterMini = useCallback(() => {
    setJourneyOpen(false);
    setMini(true);
    setMiniMode(true);
  }, []);
  const exitMini = useCallback(() => {
    setMini(false);
    setMiniMode(false);
  }, []);

  if (mini) {
    return (
      <main className="game game--mini">
        <MiniWidget balance={state.balance} stage={stage} boost={miniBoost} onTap={tap} onExpand={exitMini} />
      </main>
    );
  }

  return (
    <main className="game">
      <Header
        balance={state.balance}
        boostLabel={boostLabel}
        onBeforeClose={save}
        onMiniMode={enterMini}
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
        <JourneyCard
          name={state.name}
          lifetime={state.lifetime}
          onRename={rename}
          onClose={closeJourney}
          onMiniMode={enterMini}
        />
      )}
      <Stage stage={stage} onTap={tap} />
      <UpgradePanel state={state} now={now} onBuy={buy} />
      {loading && <LoadingScreen onDone={finishLoading} />}
    </main>
  );
}

export default App;
