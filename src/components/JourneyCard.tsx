import { useEffect, useRef, useState } from "react";
import { MAX_NAME_LENGTH } from "../game/gameState";
import { journey, STAGES } from "../game/stages";

type JourneyCardProps = {
  name: string;
  lifetime: number;
  onRename: (name: string) => void;
  onClose: () => void;
  onMiniMode: () => void;
};

/** Pop-up from the Journey badge: Fed's name, stage, lifetime clicks and progress. */
export function JourneyCard({ name, lifetime, onRename, onClose, onMiniMode }: JourneyCardProps) {
  const { index, stage, next, progress } = journey(lifetime);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const card = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const nameButton = useRef<HTMLButtonElement>(null);
  const editingRef = useRef(editing);
  editingRef.current = editing;

  // Close with Escape (from anywhere while open), or by clicking outside the card.
  useEffect(() => {
    card.current?.focus();
    function onDown(e: MouseEvent) {
      const target = e.target as Element;
      if (!card.current?.contains(target) && !target.closest(".journey-badge")) onClose();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (editingRef.current) {
        setDraft(name);
        setEditing(false);
      } else onClose();
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose, name]);

  // Entering edit mode selects the name; leaving it puts focus back on the name.
  const wasEditing = useRef(false);
  useEffect(() => {
    if (editing) input.current?.select();
    else if (wasEditing.current) nameButton.current?.focus();
    wasEditing.current = editing;
  }, [editing]);

  function save() {
    if (!editingRef.current) return;
    onRename(draft);
    setEditing(false);
  }

  return (
    <div className="journey-card" role="dialog" aria-label="Fed's journey" tabIndex={-1} ref={card}>
      <div className="journey-card__top">
        <img className="journey-card__fed" src={stage.image} alt="" draggable={false} />
        <div className="journey-card__who">
          {editing ? (
            <input
              ref={input}
              className="journey-card__input"
              value={draft}
              maxLength={MAX_NAME_LENGTH}
              aria-label="Fed's name"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                // preventDefault: otherwise the same Enter "clicks" the name button that gets focus next
                if (e.key === "Enter") {
                  e.preventDefault();
                  save();
                }
              }}
              onBlur={save}
            />
          ) : (
            <button ref={nameButton} className="journey-card__name" onClick={() => { setDraft(name); setEditing(true); }}>
              {name}
              <span className="journey-card__hint">tap to rename</span>
            </button>
          )}
          <span className="journey-card__stage">
            Stage {index + 1} · {stage.name}
          </span>
        </div>
      </div>

      <p className="journey-card__line">Lifetime clicks: {Math.floor(lifetime).toLocaleString()}</p>

      <div
        className="journey-card__bar"
        role="progressbar"
        aria-label="Progress to the next stage"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span style={{ width: `${progress * 100}%` }} />
      </div>

      <p className="journey-card__muted">
        {next ? `Next stage at ${next.at.toLocaleString()} · keep it cozy!` : `${STAGES[index].name}: Fed is all grown up!`}
      </p>

      <div className="journey-card__buttons">
        <button disabled title="Coming soon">Settings</button>
        <button onClick={onMiniMode}>Mini mode</button>
      </div>
    </div>
  );
}
