import moreClicksIcon from "../assets/icons/more-clicks.svg";
import superBoostIcon from "../assets/icons/super-boost.svg";

export type UpgradeId = "moreClicks" | "superBoost";

export type Upgrade = {
  id: UpgradeId;
  name: string;
  description: string;
  cost: number;
  icon: string;
};

/** Balancing numbers: tweak these to change how the game feels. */
export const MORE_CLICKS_BONUS = 5; // added to every click, once bought
export const SUPER_BOOST_MULTIPLIER = 10; // clicks are worth ×10…
export const SUPER_BOOST_SECONDS = 30; // …for this long

/** Upgrade cards, in the order they appear (from the Figma design). */
export const UPGRADES: Upgrade[] = [
  {
    id: "moreClicks",
    name: "More clicks",
    description: `+${MORE_CLICKS_BONUS} per click`,
    cost: 2500,
    icon: moreClicksIcon,
  },
  {
    id: "superBoost",
    name: "Super Boost",
    description: `x${SUPER_BOOST_MULTIPLIER} per click for ${SUPER_BOOST_SECONDS} seconds`,
    cost: 5000,
    icon: superBoostIcon,
  },
];
