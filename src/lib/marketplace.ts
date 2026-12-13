import { CROPS, stripParens, type CropEntry } from "@/lib/crop-index";

/** Match a farmer's free-text crop name to our crop list (for artwork / links). */
export function matchCrop(cropName: string, categoryKey?: string): CropEntry | undefined {
  const norm = (s: string) => stripParens(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const n = norm(cropName);
  if (!n) return undefined;
  const exact = CROPS.find((c) => norm(c.en) === n || c.slug === n.replace(/ /g, "-"));
  if (exact) return exact;
  // loose: either name contains the other, preferring the same category
  const loose = CROPS.filter((c) => {
    const cn = norm(c.en);
    return cn.length > 2 && (n.includes(cn) || cn.includes(n));
  });
  return loose.find((c) => c.categoryKey === categoryKey) ?? loose[0];
}

/** Public-safe listing: no farmer name, phone, village or photos. */
export type Listing = {
  id: string;
  cropName: string;
  cropCategory: string;
  quantity: number;
  unit: string;
  district: string;
  state: string;
  harvestDate: string | null;
  listedAt: Date;
  grade: string | null;
  moisture: string | null;
  assessedQty: number | null;
  assessedUnit: string | null;
  pricePerKg: number | null; // asking price set by ops; null = price on request
};

export const LISTING_SELECT = {
  id: true,
  cropName: true,
  cropCategory: true,
  expectedQuantity: true,
  unit: true,
  district: true,
  state: true,
  harvestDate: true,
  pricePerKg: true,
  createdAt: true,
  inspection: { select: { grade: true, moisture: true, assessedQty: true, unit: true } },
} as const;

type Row = {
  id: string; cropName: string; cropCategory: string; expectedQuantity: number; unit: string;
  district: string; state: string; harvestDate: string | null; pricePerKg: number | null; createdAt: Date;
  inspection: { grade: string; moisture: string | null; assessedQty: number; unit: string } | null;
};

export function toListing(r: Row): Listing {
  return {
    id: r.id,
    cropName: r.cropName,
    cropCategory: r.cropCategory,
    quantity: r.expectedQuantity,
    unit: r.unit,
    district: r.district,
    state: r.state,
    harvestDate: r.harvestDate,
    pricePerKg: r.pricePerKg,
    listedAt: r.createdAt,
    grade: r.inspection?.grade ?? null,
    moisture: r.inspection?.moisture ?? null,
    assessedQty: r.inspection?.assessedQty ?? null,
    assessedUnit: r.inspection?.unit ?? null,
  };
}
