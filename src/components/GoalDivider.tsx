import { lockIcon } from "../game/upgrades";

type GoalDividerProps = {
  at: number;
  reached: boolean;
};

/** The goal number between two lines. Locked goals are dim with a lock. */
export function GoalDivider({ at, reached }: GoalDividerProps) {
  return (
    <div className={`goal ${reached ? "goal--reached" : "goal--locked"}`}>
      <span className="goal__line" aria-hidden="true" />
      <span className="goal__label">
        {!reached && <img className="goal__lock" src={lockIcon} alt="" />}
        <span className="visually-hidden">{reached ? "Goal reached: " : "Next goal: "}</span>
        {at.toLocaleString()}
      </span>
      <span className="goal__line" aria-hidden="true" />
    </div>
  );
}
