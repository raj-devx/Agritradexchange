import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CROPS } from "@/lib/crop-index";
import { CATEGORIES } from "@/lib/commodities";
import { POSTS } from "@/lib/blog";
import { BLOG_LANGS, hasTranslation } from "@/lib/blog/localized";

const STATIC: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/commodities", priority: 0.9, freq: "weekly" },
  { path: "/for-farmers", priority: 0.9, freq: "monthly" },
  { path: "/for-buyers", priority: 0.9, freq: "monthly" },
  { path: "/requirements", priority: 0.8, freq: "daily" },
  { path: "/how-it-works", priority: 0.7, freq: "monthly" },
  { path: "/blog", priority: 0.8, freq: "weekly" },
  { path: "/about", priority: 0.6, freq: "monthly" },
  { path: "/contact", priority: 0.6, freq: "monthly" },
  { path: "/register/farmer", priority: 0.8, freq: "monthly" },
  { path: "/register/buyer", priority: 0.8, freq: "monthly" },
  { path: "/buyers/post-requirement", priority: 0.8, freq: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...STATIC.map((s) => ({
      url: `${SITE_URL}${s.path}`,
      lastModified: now,
      changeFrequency: s.freq,
      priority: s.priority,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE_URL}/commodities/category/${c.key}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...CROPS.map((c) => ({
      url: `${SITE_URL}/commodities/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...BLOG_LANGS.flatMap((l) => [
      { url: `${SITE_URL}/${l}/blog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
      ...POSTS.filter((p) => hasTranslation(l, p.slug)).map((p) => ({
        url: `${SITE_URL}/${l}/blog/${p.slug}`,
        lastModified: new Date(p.date),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
    ]),
  ];
}
