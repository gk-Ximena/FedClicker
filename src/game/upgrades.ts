/**
 * Every upgrade in Fed Clicker, grouped by goal.
 * Numbers come from the pacing simulation in the design doc and will be tuned.
 */
import berryBowl from "../assets/icons/berry-bowl.svg";
import bookshelf from "../assets/icons/bookshelf.svg";
import cookie from "../assets/icons/cookie.svg";
import cookieJar from "../assets/icons/cookie-jar.svg";
import cozyRug from "../assets/icons/cozy-rug.svg";
import heatLamp from "../assets/icons/heat-lamp.svg";
import honeyToast from "../assets/icons/honey-toast.svg";
import littlePlant from "../assets/icons/little-plant.svg";
import lullaby from "../assets/icons/lullaby.svg";
import musicBox from "../assets/icons/music-box.svg";
import rattle from "../assets/icons/rattle.svg";
import readingLamp from "../assets/icons/reading-lamp.svg";
import rubberBall from "../assets/icons/rubber-ball.svg";
import softNest from "../assets/icons/soft-nest.svg";
import starMobile from "../assets/icons/star-mobile.svg";
import sunnyWindow from "../assets/icons/sunny-window.svg";
import teaParty from "../assets/icons/tea-party.svg";
import warmBlanket from "../assets/icons/warm-blanket.svg";
import warmTea from "../assets/icons/warm-tea.svg";
import windowSeat from "../assets/icons/window-seat.svg";
export { default as lockIcon } from "../assets/icons/lock.svg";

export type HomeItemId =
  | "sunnyWindow"
  | "littlePlant"
  | "cozyRug"
  | "readingLamp"
  | "bookshelf"
  | "windowSeat";

/** What an upgrade does. */
export type Effect =
  /** Snack: every click is worth more. */
  | { kind: "snack"; perClick: number }
  /** Home item: stays in the scene and clicks on its own every `everySeconds`. */
  | { kind: "home"; item: HomeItemId; everySeconds: number }
  /** Level-up: a home item you own clicks faster. */
  | { kind: "levelUp"; item: HomeItemId; everySeconds: number }
  /** Cozy boost: one use, multiplies your clicks or your home items for a while. */
  | { kind: "boost"; target: "clicks" | "home"; multiplier: number; seconds: number }
  /** Rare toy: multiplies your own clicks forever (not home items). */
  | { kind: "toy"; multiplier: number };

export type Category = Effect["kind"];

export type Upgrade = {
  id: string;
  name: string;
  icon: string;
  cost: number;
  effect: Effect;
};

const HOME_NAMES: Record<HomeItemId, string> = {
  sunnyWindow: "Sunny Window",
  littlePlant: "Little Plant",
  cozyRug: "Cozy Rug",
  readingLamp: "Reading Lamp",
  bookshelf: "Bookshelf",
  windowSeat: "Window Seat",
};

const HOME_ICONS: Record<HomeItemId, string> = {
  sunnyWindow,
  littlePlant,
  cozyRug,
  readingLamp,
  bookshelf,
  windowSeat,
};

// Small builders keep the table below readable.
const snack = (id: string, name: string, icon: string, cost: number, perClick: number): Upgrade => ({
  id, name, icon, cost, effect: { kind: "snack", perClick },
});
const home = (item: HomeItemId, cost: number, everySeconds: number): Upgrade => ({
  id: item, name: HOME_NAMES[item], icon: HOME_ICONS[item], cost, effect: { kind: "home", item, everySeconds },
});
const levelUp = (item: HomeItemId, cost: number, everySeconds: number): Upgrade => ({
  id: `${item}Lv2`, name: HOME_NAMES[item], icon: HOME_ICONS[item], cost, effect: { kind: "levelUp", item, everySeconds },
});
const boost = (id: string, name: string, icon: string, cost: number, target: "clicks" | "home", multiplier: number, seconds: number): Upgrade => ({
  id, name, icon, cost, effect: { kind: "boost", target, multiplier, seconds },
});

/** Goals unlock when your CURRENT BALANCE reaches `at`. */
export type Goal = { at: number; upgrades: Upgrade[] };

export const GOALS: Goal[] = [
  { at: 1_000, upgrades: [
    snack("cookie", "Cookie", cookie, 250, 1),
    home("sunnyWindow", 600, 20),
    boost("warmBlanket", "Warm Blanket", warmBlanket, 400, "clicks", 2, 60),
  ] },
  { at: 4_000, upgrades: [
    snack("warmTea", "Warm Tea", warmTea, 1_200, 3),
    home("littlePlant", 2_500, 15),
  ] },
  { at: 25_000, upgrades: [
    snack("cookieJar", "Cookie Jar", cookieJar, 8_000, 8),
    home("cozyRug", 15_000, 6),
    levelUp("sunnyWindow", 12_000, 10),
    boost("lullaby", "Lullaby", lullaby, 5_000, "home", 2, 120),
  ] },
  { at: 100_000, upgrades: [
    snack("berryBowl", "Berry Bowl", berryBowl, 30_000, 20),
    home("readingLamp", 60_000, 3),
    levelUp("littlePlant", 45_000, 6),
  ] },
  { at: 400_000, upgrades: [
    snack("honeyToast", "Honey Toast", honeyToast, 120_000, 50),
    home("bookshelf", 250_000, 1),
    levelUp("cozyRug", 180_000, 2),
    boost("heatLamp", "Heat Lamp", heatLamp, 60_000, "clicks", 3, 90),
  ] },
  { at: 1_500_000, upgrades: [
    snack("teaParty", "Tea Party", teaParty, 450_000, 120),
    home("windowSeat", 900_000, 0.5),
    levelUp("bookshelf", 700_000, 0.5),
    boost("softNest", "Soft Nest", softNest, 200_000, "home", 3, 180),
  ] },
];

/**
 * Rare toys. They are not in a fixed goal: when a goal unlocks there's a chance
 * one of them shows up there (see `rollToy` in gameState.ts).
 */
export type Toy = { id: string; name: string; icon: string; multiplier: number };
export const TOYS: Toy[] = [
  { id: "rattle", name: "Rattle", icon: rattle, multiplier: 2 },
  { id: "rubberBall", name: "Rubber Ball", icon: rubberBall, multiplier: 2 },
  { id: "musicBox", name: "Music Box", icon: musicBox, multiplier: 3 },
  { id: "starMobile", name: "Star Mobile", icon: starMobile, multiplier: 5 },
];
/** Chance that a toy appears when a goal unlocks (from the 2nd goal on). */
export const TOY_CHANCE = 0.4;
/** A toy costs this share of its goal, rounded to a friendly number. */
export const TOY_PRICE_SHARE = 0.8;

export function toyUpgrade(toy: Toy, goalAt: number): Upgrade {
  return {
    id: toy.id,
    name: toy.name,
    icon: toy.icon,
    cost: friendly(goalAt * TOY_PRICE_SHARE),
    effect: { kind: "toy", multiplier: toy.multiplier },
  };
}

/** 3,200 → 3,200; 81,234 → 81,000; 1,234,567 → 1,200,000 */
function friendly(n: number): number {
  const step = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1);
  return Math.round(n / step) * step;
}

/** Text under the card name. */
export function describe(u: Upgrade): string {
  const e = u.effect;
  switch (e.kind) {
    case "snack":
      return `+${e.perClick} per click`;
    case "home":
      return every(e.everySeconds);
    case "levelUp":
      return `Now ${every(e.everySeconds).replace("1 click ", "").replace(" clicks", "")}`;
    case "boost":
      return `${e.target === "clicks" ? "Clicks" : "Home items"} x${e.multiplier} for ${duration(e.seconds)}`;
    case "toy":
      return `Your clicks x${e.multiplier} forever`;
  }
}

function every(s: number): string {
  if (s < 1) return `${Math.round(1 / s)} clicks every second`;
  if (s === 1) return "1 click every second";
  return `1 click every ${s} s`;
}

function duration(s: number): string {
  return s % 60 === 0 ? `${s / 60} min` : `${s} s`;
}
