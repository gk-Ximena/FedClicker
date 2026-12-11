import { STAGES } from "../game/stages";

/** Fed, drawn for each stage in Figma (all on the same 201 × 259 canvas). */
export function Fed({ stage }: { stage: number }) {
  // `key` restarts the grow animation whenever the stage changes.
  return (
    <img key={stage} className="fed fed--grow" src={STAGES[stage].image} width={201} height={259} alt="" draggable={false} />
  );
}
