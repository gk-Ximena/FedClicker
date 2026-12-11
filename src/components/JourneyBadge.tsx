import { forwardRef } from "react";
import { STAGES } from "../game/stages";

type JourneyBadgeProps = {
  stage: number;
  /** 0..1 toward the next stage. */
  progress: number;
  open: boolean;
  onClick: () => void;
};

const R = 20.5; // ring radius inside the 45 × 45 badge
const C = 2 * Math.PI * R;

/** Round header badge: Fed's current stage inside a ring that fills toward the next stage. */
export const JourneyBadge = forwardRef<HTMLButtonElement, JourneyBadgeProps>(function JourneyBadge(
  { stage, progress, open, onClick },
  ref,
) {
  const late = stage >= 3; // hatched and free Fed are drawn bigger in the badge
  return (
    <button
      ref={ref}
      className="journey-badge"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-label={`Fed's journey: ${STAGES[stage].name}, ${Math.round(progress * 100)}% to the next stage`}
    >
      <svg className="journey-badge__ring" viewBox="0 0 45 45" aria-hidden="true">
        <circle className="journey-badge__track" cx="22.5" cy="22.5" r={R} />
        <circle
          className="journey-badge__progress"
          cx="22.5"
          cy="22.5"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>
      <span className="journey-badge__thumb" aria-hidden="true">
        <img className={late ? "journey-badge__fed journey-badge__fed--late" : "journey-badge__fed"} src={STAGES[stage].image} alt="" draggable={false} />
      </span>
    </button>
  );
});
