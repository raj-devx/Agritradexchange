// Cinematic hero photographs (Wikimedia Commons, see public/img/photos/CREDITS.md).
export const HERO = {
  spice: "/img/heroes/spice.webp",
  terrace: "/img/heroes/terrace.webp",
  harvest: "/img/heroes/harvest.webp",
  market: "/img/heroes/market.webp",
  tea: "/img/heroes/tea.webp",
  cane: "/img/heroes/cane.webp",
  paddy: "/img/heroes/paddy.webp",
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
