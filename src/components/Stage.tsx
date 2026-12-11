import { useEffect, useRef, useState, type MouseEvent } from "react";
import { STAGES } from "../game/stages";
import { Fed } from "./Fed";

type Float = { id: number; x: number; y: number; value: number };

type StageProps = {
  /** Fed's current stage (index in STAGES). */
  stage: number;
  onTap: () => number;
};

/** How long the "Fed grew…" message stays. */
const MESSAGE_MS = 3500;

export function Stage({ stage, onTap }: StageProps) {
  const [floats, setFloats] = useState<Float[]>([]);
  const [message, setMessage] = useState("");

  // When Fed reaches a new stage (not on first load), show its message for a moment.
  const shownStage = useRef(stage);
  useEffect(() => {
    if (stage > shownStage.current) {
      setMessage(STAGES[stage].message);
      const timer = setTimeout(() => setMessage(""), MESSAGE_MS);
      shownStage.current = stage;
      return () => clearTimeout(timer);
    }
    shownStage.current = stage;
  }, [stage]);
  const nextId = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);

  function handleTap(event: MouseEvent<HTMLButtonElement>) {
    const value = onTap();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Keyboard presses (Enter/Space) have no pointer position: float from the center.
    const fromPointer = event.detail > 0;
    const x = fromPointer ? event.clientX - rect.left : rect.width / 2;
    const y = fromPointer ? event.clientY - rect.top : rect.height / 2;

    const id = nextId.current++;
    setFloats((list) => [...list, { id, x, y, value }]);
  }

  function removeFloat(id: number) {
    setFloats((list) => list.filter((f) => f.id !== id));
  }

  return (
    <div className="stage" ref={stageRef}>
      <button className="fed-button" onClick={handleTap} aria-label="Tap Fed">
        <Fed stage={stage} />
      </button>

      <p className="stage__message" role="status">
        {message}
      </p>

      {floats.map((f) => (
        <span
          key={f.id}
          className="float"
          style={{ left: f.x, top: f.y }}
          onAnimationEnd={() => removeFloat(f.id)}
          aria-hidden="true"
        >
          +{f.value}
        </span>
      ))}
    </div>
  );
}
