import { useEffect, useRef } from "react";
import { boostSecondsLeft, cardStatus, upgradesOfGoal, type GameState } from "../game/gameState";
import { GOALS } from "../game/upgrades";
import { GoalDivider } from "./GoalDivider";
import { LockedCard, UpgradeCard } from "./UpgradeCard";

type UpgradePanelProps = {
  state: GameState;
  now: number;
  onBuy: (id: string) => void;
};

const homeName = (item: string) =>
  GOALS.flatMap((g) => g.upgrades).find((u) => u.id === item)?.name ?? item;

export function UpgradePanel({ state, now, onBuy }: UpgradePanelProps) {
  const next = state.goals < GOALS.length ? GOALS[state.goals] : undefined;

  // When a new goal unlocks, scroll the panel (only the panel, not the window) to it.
  const panel = useRef<HTMLElement>(null);
  const newest = useRef<HTMLDivElement>(null);
  const seen = useRef(state.goals);
  useEffect(() => {
    if (state.goals > seen.current && panel.current && newest.current) {
      panel.current.scrollTo({ top: newest.current.offsetTop, behavior: "smooth" });
    }
    seen.current = state.goals;
  }, [state.goals]);

  return (
    <section className="panel" ref={panel} aria-labelledby="upgrades-title">
      <h2 className="panel__title" id="upgrades-title">
        UPGRADES
      </h2>

      {GOALS.slice(0, state.goals).map((goal, i) => (
        <div key={goal.at} className="goal-group" ref={i === state.goals - 1 ? newest : undefined}>
          <GoalDivider at={goal.at} reached />
          <ul className="panel__list">
            {upgradesOfGoal(state, i).map((u) => (
              <li key={u.id}>
                <UpgradeCard
                  upgrade={u}
                  status={cardStatus(state, u, now)}
                  secondsLeft={boostSecondsLeft(state, u.id, now)}
                  needs={u.effect.kind === "levelUp" ? homeName(u.effect.item) : undefined}
                  onBuy={() => onBuy(u.id)}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}

      {next ? (
        <div className="goal-group" key={`locked-${next.at}`}>
          <GoalDivider at={next.at} reached={false} />
          <ul className="panel__list">
            {next.upgrades.map((u) => (
              <li key={u.id}>
                <LockedCard goalAt={next.at} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="panel__done">Every goal reached. More coming soon!</p>
      )}
    </section>
  );
}
