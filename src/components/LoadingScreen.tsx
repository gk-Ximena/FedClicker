import { useEffect, useRef, useState } from "react";
import { STAGES } from "../game/stages";
import { GOALS, TOYS, lockIcon } from "../game/upgrades";

/** The loading screen always shows at least this long, so the egg has time to fill. */
const MIN_MS = 1600;
/** "Ready!" stays this long before the screen fades into the game. */
const READY_MS = 450;
const FADE_MS = 400;

/** Egg outline in a 120 × 152 box (same shape as Fed's egg in Figma). */
const EGG = "M60 0C96.4 0 120 57.6 120 96C120 129.6 93.2 152 60 152C26.8 152 0 129.6 0 96C0 57.6 23.6 0 60 0Z";
/**
 * Wavy liquid surface: one wave every 80 px, from x = -120 to 280 (wider than the egg)
 * so it can slide 80 px sideways and loop without a seam.
 */
const WAVE = (() => {
  let d = "M-120 0";
  for (let x = -120; x < 280; x += 80) d += ` Q${x + 20} -5 ${x + 40} 0 Q${x + 60} 5 ${x + 80} 0`;
  return `${d} L280 170 L-120 170Z`;
})();

function message(p: number) {
  if (p >= 1) return "Ready!";
  if (p >= 0.7) return "Fed is waking up…";
  if (p >= 0.35) return "Fluffing the blankets…";
  return "Warming up the nest…";
}

/** Everything worth having ready before the game shows: Fed's stages, icons and fonts. */
function assetsToLoad(): string[] {
  const icons = [...GOALS.flatMap((g) => g.upgrades.map((u) => u.icon)), ...TOYS.map((t) => t.icon), lockIcon];
  return [...new Set([...STAGES.map((s) => s.image), ...icons])];
}

type LoadingScreenProps = {
  /** Called after the fade-out, when the game should take over. */
  onDone: () => void;
};

export function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const loaded = useRef(0);
  const total = useRef(1);

  // Preload images and fonts; progress = the slower of "assets loaded" and "minimum time".
  useEffect(() => {
    const urls = assetsToLoad();
    total.current = urls.length + 1; // +1 for the fonts
    const done = () => (loaded.current += 1);
    for (const url of urls) {
      const img = new Image();
      img.onload = img.onerror = done;
      img.src = url;
    }
    document.fonts.ready.then(done, done);

    const start = performance.now();
    let frame = 0;
    const step = () => {
      const p = Math.min(loaded.current / total.current, (performance.now() - start) / MIN_MS, 1);
      setProgress(p);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  // At 100%: show "Ready!", fade out, then hand over to the game.
  useEffect(() => {
    if (progress < 1) return;
    const t1 = setTimeout(() => setLeaving(true), READY_MS);
    const t2 = setTimeout(onDone, READY_MS + FADE_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [progress, onDone]);

  const pct = Math.floor(progress * 100);
  const level = 152 * (1 - progress) - (progress >= 1 ? 8 : 0);

  return (
    <div className={`loading${leaving ? " loading--leaving" : ""}`} data-tauri-drag-region>
      <h1 className="loading__title">Fed Clicker</h1>

      <svg className="loading__egg" viewBox="-4 -4 128 160" aria-hidden="true">
        <defs>
          <clipPath id="egg-clip">
            <path d={EGG} />
          </clipPath>
        </defs>
        <path d={EGG} className="loading__inside" />
        <g clipPath="url(#egg-clip)">
          <g className="loading__level" style={{ transform: `translateY(${level}px)` }}>
            <path d={WAVE} className="loading__wave loading__wave--back" />
            <path d={WAVE} className="loading__wave" />
            {progress > 0 && progress < 1 && (
              <g className="loading__bubbles">
                <circle cx="40" cy="34" r="4" />
                <circle cx="72" cy="54" r="3" />
                <circle cx="58" cy="80" r="3.5" />
              </g>
            )}
          </g>
        </g>
        <path d={EGG} className="loading__outline" />
        <path d="M78 18L84 30L78 38L87 48" className={`loading__crack${progress >= 0.72 ? " loading__crack--on" : ""}`} />
      </svg>

      <p className="loading__percent">{pct}%</p>
      <p className="loading__message" role="status">
        {message(progress)}
      </p>
      <div
        className="loading__bar"
        role="progressbar"
        aria-label="Loading"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
