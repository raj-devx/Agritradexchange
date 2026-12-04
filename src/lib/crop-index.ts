import { CATEGORIES } from "./commodities";

export type CropEntry = {
  slug: string;
  name: string;
  en: string;
  gu: string;
  categoryKey: string;
  categoryLabel: string;
  emoji: string;
};

export function stripParens(s: string): string {
  return s.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

export function cropSlug(en: string): string {
  return stripParens(en)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const CROPS: CropEntry[] = CATEGORIES.flatMap((c) =>
  c.crops.map((crop) => ({
    slug: cropSlug(crop.en),
    name: stripParens(crop.en),
    en: crop.en,
    gu: crop.gu,
    categoryKey: c.key,
    categoryLabel: c.label,
    emoji: c.emoji,
  })),
);

export function getCrop(slug: string): CropEntry | undefined {
  return CROPS.find((c) => c.slug === slug);
}
