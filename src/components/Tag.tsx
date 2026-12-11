import type { Category } from "../game/upgrades";

const LABEL: Record<Category, string> = {
  snack: "Snack",
  home: "Home",
  levelUp: "Lv 2",
  boost: "Boost",
  toy: "Rare toy",
};

/** Small colored pill that says what kind of upgrade a card is. */
export function Tag({ category }: { category: Category }) {
  return <span className={`tag tag--${category}`}>{LABEL[category]}</span>;
}
