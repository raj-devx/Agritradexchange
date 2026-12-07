import type { Post, PostTranslation } from "./types";
import { POSTS } from "./index";
import { HI_1 } from "./hi-1";
import { HI_2 } from "./hi-2";

export type BlogLang = "hi";
export const BLOG_LANGS: BlogLang[] = ["hi"];

const TRANSLATIONS: Record<BlogLang, Record<string, PostTranslation>> = {
  hi: { ...HI_1, ...HI_2 },
};

export function getLocalizedPost(lang: BlogLang, slug: string): Post | undefined {
  const base = POSTS.find((p) => p.slug === slug);
  const tr = TRANSLATIONS[lang][slug];
  if (!base || !tr) return undefined;
  return { ...base, ...tr };
}

export function getLocalizedPosts(lang: BlogLang): Post[] {
  return POSTS.map((p) => getLocalizedPost(lang, p.slug)).filter((p): p is Post => !!p);
}

export function hasTranslation(lang: BlogLang, slug: string): boolean {
  return !!TRANSLATIONS[lang][slug];
}

export const LANG_NAME: Record<BlogLang | "en", string> = { en: "English", hi: "हिन्दी" };
export const LOCALE: Record<BlogLang, string> = { hi: "hi-IN" };
export const OG_LOCALE: Record<BlogLang, string> = { hi: "hi_IN" };

export const blogPath = (lang: BlogLang | "en", slug?: string) =>
  `${lang === "en" ? "" : `/${lang}`}/blog${slug ? `/${slug}` : ""}`;

export const BLOG_UI: Record<
  BlogLang,
  {
    home: string; blog: string; minRead: string; read: string; inArticle: string; faqs: string; faqHeading: string;
    related: string; more: string; ctaTitle: string; ctaSub: string; ctaFarmer: string; ctaBuyer: string;
    indexEyebrow: string; indexTitle: string; indexSub: string; indexDesc: string;
    categories: Record<Post["category"], string>;
  }
> = {
  hi: {
    home: "होम", blog: "ब्लॉग", minRead: "मिनट पढ़ें", read: "पढ़ें", inArticle: "इस लेख में", faqs: "FAQ",
    faqHeading: "अक्सर पूछे जाने वाले प्रश्न", related: "संबंधित फसल गाइड", more: "और लेख",
    ctaTitle: "समझदारी से व्यापार करने के लिए तैयार?",
    ctaSub: "किसान अपनी उपज मुफ़्त में रजिस्टर कर सकते हैं; खरीदार अपनी ज़रूरत पोस्ट कर मैचिंग पा सकते हैं।",
    ctaFarmer: "अपनी उपज रजिस्टर करें", ctaBuyer: "ज़रूरत पोस्ट करें",
    indexEyebrow: "जानकारी", indexTitle: "कृषि व्यापार: जानकारी और गाइड",
    indexSub: "किसानों और खरीदारों के लिए सरल, व्यावहारिक लेख — उपज की ग्रेडिंग, भाव, भंडारण और व्यापार कैसे होता है।",
    indexDesc: "भारत में कृषि उपज बेचने और खरीदने की व्यावहारिक गाइड — ग्रेडिंग, मंडी बनाम सीधी बिक्री, निर्यात की बुनियादी बातें, भंडारण और गुणवत्ता।",
    categories: { Farmers: "किसानों के लिए", Buyers: "खरीदारों के लिए", Export: "निर्यात", Quality: "गुणवत्ता", "Market Guide": "बाज़ार गाइड" },
  },
};

export function formatLocalDate(lang: BlogLang, iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(LOCALE[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
