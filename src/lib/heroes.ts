// Cinematic hero photographs (Wikimedia Commons, see public/img/photos/CREDITS.md).
export const HERO = {
  spice: "/img/heroes/spice.jpg",
  terrace: "/img/heroes/terrace.jpg",
  harvest: "/img/heroes/harvest.jpg",
  market: "/img/heroes/market.jpg",
  tea: "/img/heroes/tea.jpg",
  cane: "/img/heroes/cane.jpg",
  paddy: "/img/heroes/paddy.jpg",
} as const;

export const HERO_BY_CATEGORY: Record<string, string> = {
  grains: HERO.harvest,
  oilseeds: HERO.paddy,
  fiber: HERO.cane,
  spices: HERO.spice,
  pulses: HERO.terrace,
  commercial: HERO.cane,
  fruits: HERO.tea,
  vegetables: HERO.market,
};
