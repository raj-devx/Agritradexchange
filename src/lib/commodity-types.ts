export type CommodityDetail = {
  slug: string;
  /** <= 60 chars */
  metaTitle: string;
  /** <= 160 chars */
  metaDescription: string;
  keywords: string[];
  /** 2 short paragraphs */
  overview: string[];
  /** major growing regions (Gujarat first where relevant) */
  regions: string[];
  /** general sowing / harvest / market-arrival window */
  season: string;
  /** commonly discussed grades / specs (hedged, no invented standards) */
  grades: string[];
  packaging: string[];
  uses: string[];
  qualityChecks: string[];
  /** practical tips for farmers and buyers */
  tips: string[];
  /** 3-4 FAQs */
  faqs: { q: string; a: string }[];
};
export type CommodityDetailMap = Record<string, CommodityDetail>;
