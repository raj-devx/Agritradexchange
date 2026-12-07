export type PostSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Post = {
  slug: string;
  title: string;
  /** <= 160 chars, used as meta description */
  description: string;
  keywords: string[];
  /** ISO date YYYY-MM-DD */
  date: string;
  category: "Farmers" | "Buyers" | "Export" | "Quality" | "Market Guide";
  readMinutes: number;
  /** 1-2 sentence summary shown on cards */
  excerpt: string;
  /** Opening paragraph(s) before the first section */
  intro: string[];
  sections: PostSection[];
  faqs?: { q: string; a: string }[];
  /** crop slugs (see src/lib/crop-index.ts) to cross-link */
  relatedCrops?: string[];
};

/** Translated copy of a Post. Same slug, same structure; non-text fields (date, category, readMinutes, relatedCrops) come from the English post. */
export type PostTranslation = {
  title: string;
  description: string;
  keywords: string[];
  excerpt: string;
  intro: string[];
  sections: PostSection[];
  faqs?: { q: string; a: string }[];
};
