import { useRef, useState, type MouseEvent } from "react";
import { STAGES } from "../game/stages";

type Float = { id: number; x: number; y: number; value: number };

type MiniWidgetProps = {
  balance: number;
  stage: number;
  /** A cozy boost that is running right now, if any. */
  boost?: { icon: string; text: string };
  onTap: () => number;
  onExpand: () => void;
};

/**
 * Mini mode (150 × 196): a small window that stays on top of other apps.
 * Shows the balance, Fed (tap to earn) and a tiny timer while a boost runs.
 */
export function MiniWidget({ balance, stage, boost, onTap, onExpand }: MiniWidgetProps) {
  const [floats, setFloats] = useState<Float[]>([]);
  const nextId = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const shown = Math.floor(balance).toLocaleString();

  function tap(event: MouseEvent<HTMLButtonElement>) {
    const value = onTap();
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    const fromPointer = event.detail > 0;
    const x = fromPointer ? event.clientX - rect.left : rect.width / 2;
    const y = fromPointer ? event.clientY - rect.top : rect.height / 2;
    const id = nextId.current++;
    setFloats((list) => [...list, { id, x, y, value }]);
  }

  return (
    // The whole widget is a drag handle, except Fed and the expand button.
    <div className="mini" ref={box} data-tauri-drag-region>
      <p className="mini__balance" aria-label={`Balance: ${shown} clicks`} data-tauri-drag-region>
        {shown}
      </p>

      <button className="mini__expand" onClick={onExpand} aria-label="Open the full window" title="Open the full window">
        <svg viewBox="0 0 22 22" aria-hidden="true">
          <path d="M12 5H17V10M17 5L11 11M10 17H5V12M5 17L11 11" />
        </svg>
      </button>

      <button className="mini__fed fed-button" onClick={tap} aria-label="Tap Fed">
        <img key={stage} className="fed--grow" src={STAGES[stage].image} alt="" draggable={false} />
      </button>

      {boost && (
        <p className="mini__boost" data-tauri-drag-region>
          <img src={boost.icon} alt="" />
          {boost.text}
        </p>
      )}

      {floats.map((f) => (
        <span
          key={f.id}
          className="float float--small"
          style={{ left: f.x, top: f.y }}
          onAnimationEnd={() => setFloats((list) => list.filter((x) => x.id !== f.id))}
          aria-hidden="true"
        >
          +{f.value}
        </span>
      ))}
    </div>
  );
}
