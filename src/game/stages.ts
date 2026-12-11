/**
 * Fed's stages. Fed grows with LIFETIME clicks (they never go down),
 * so spending on upgrades never slows Fed's growth.
 */
import egg from "../assets/fed/1-egg.svg";
import legs from "../assets/fed/2-legs.svg";
import armsFace from "../assets/fed/3-arms-face.svg";
import hatched from "../assets/fed/4-hatched.svg";
import free from "../assets/fed/5-free.svg";

export type Stage = {
  id: "egg" | "legs" | "armsFace" | "hatched" | "free";
  /** Shown in the Journey card, e.g. "Egg + legs". */
  name: string;
  /** Lifetime clicks needed. */
  at: number;
  image: string;
  /** Little message when Fed reaches this stage. */
  message: string;
};

export const STAGES: Stage[] = [
  { id: "egg", name: "Egg", at: 0, image: egg, message: "" },
  { id: "legs", name: "Egg + legs", at: 40_000, image: legs, message: "Fed grew little legs!" },
  { id: "armsFace", name: "Arms + face", at: 3_000_000, image: armsFace, message: "Fed is peeking out of the shell!" },
  { id: "hatched", name: "Hatched", at: 60_000_000, image: hatched, message: "Fed hatched!" },
  // Endless mode. Placeholder threshold until the ending screen decides when the shell comes off.
  { id: "free", name: "Free", at: 100_000_000, image: free, message: "Fed shook off the shell!" },
];

export function stageIndex(lifetime: number): number {
  let i = 0;
  while (i + 1 < STAGES.length && lifetime >= STAGES[i + 1].at) i++;
  return i;
}

/** Where Fed is in its journey: current stage, next stage, and progress 0..1 toward it. */
export function journey(lifetime: number) {
  const index = stageIndex(lifetime);
  const stage = STAGES[index];
  const next = STAGES[index + 1];
  const progress = next ? Math.min(1, (lifetime - stage.at) / (next.at - stage.at)) : 1;
  return { index, stage, next, progress };
}
