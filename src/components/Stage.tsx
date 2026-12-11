import { useRef, useState, type MouseEvent } from "react";
import { Fed } from "./Fed";

type Float = { id: number; x: number; y: number; value: number };

type StageProps = {
  onTap: () => number;
};

export function Stage({ onTap }: StageProps) {
  const [floats, setFloats] = useState<Float[]>([]);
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
        <Fed />
      </button>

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
