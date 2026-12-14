// Real photographs (Wikimedia Commons, see public/img/photos/CREDITS.md), matched by crop name/slug.
const RULES: [RegExp, string][] = [
  [/basmati|rice|paddy/i, "rice"],
  [/wheat/i, "wheat"],
  [/maize|corn/i, "maize"],
  [/barley/i, "barley"],
  [/jowar|sorghum/i, "jowar"],
  [/bajra|millet|ragi/i, "bajra"],
  [/groundnut|peanut|shing/i, "groundnut"],
  [/soy/i, "soybean"],
  [/mustard|rai\b|sarson/i, "mustard"],
  [/sesame|til\b/i, "sesame"],
  [/cotton/i, "cotton"],
  [/turmeric/i, "turmeric"],
  [/cumin|jeera/i, "cumin"],
  [/coriander|dhana/i, "coriander"],
  [/chil+i/i, "redchilli"],
  [/chana|chickpea|gram\b/i, "chana"],
  [/toor|tur\b|pigeon|arhar/i, "toor"],
  [/moong|mung|green gram/i, "moong"],
  [/urad|black gram/i, "urad"],
  [/masoor|lentil/i, "masoor"],
  [/sugar/i, "sugar"],
  [/jaggery|gur\b/i, "jaggery"],
  [/tobacco/i, "tobacco"],
  [/mango/i, "mango"],
  [/banana/i, "banana"],
  [/apple/i, "apple"],
  [/pomegranate/i, "pomegranate"],
  [/grape/i, "grapes"],
  [/orange/i, "orange"],
  [/onion/i, "onion"],
  [/tomato/i, "tomato"],
  [/potato/i, "potato"],
  [/cauliflower/i, "cauliflower"],
  [/okra|bhindi/i, "okra"],
];

const BY_CATEGORY: Record<string, string> = {
  grains: "wheat",
  oilseeds: "groundnut",
  fiber: "cotton",
  spices: "turmeric",
  pulses: "chana",
  commercial: "sugar",
  fruits: "mango",
  vegetables: "tomato",
};

export function photoFor(name?: string, slug?: string, categoryKey?: string): string {
  const hay = `${name ?? ""} ${(slug ?? "").replace(/-/g, " ")}`;
  const hit = RULES.find(([re]) => re.test(hay));
  // green chilli should not use the dried red chilli photo
  const key = /green\s*chil+i/i.test(hay) ? "greenchilli" : hit?.[1] ?? BY_CATEGORY[categoryKey ?? ""] ?? "wheat";
  return `/img/photos/${key}.webp`;
}
