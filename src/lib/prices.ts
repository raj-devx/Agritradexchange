import "server-only";
import { prisma } from "@/lib/prisma";

export type CommodityPriceSummary = {
  commodity: string;
  latestDate: Date;
  avgModal: number;
  minPrice: number;
  maxPrice: number;
  markets: number;
  prevAvgModal: number | null;
  changePct: number | null;
};

const DAY = 86_400_000;

/**
 * One row per commodity: latest observation day (network-wide average of modal
 * price, lowest min / highest max across markets) plus the change against the
 * previous day that has data. Aggregated in SQL so it stays cheap at scale.
 */
export async function getPriceSummaries(lookbackDays = 21): Promise<CommodityPriceSummary[]> {
  const since = new Date(Date.now() - lookbackDays * DAY);
  const rows = await prisma.priceEntry.groupBy({
    by: ["commodity", "priceDate"],
    where: { priceDate: { gte: since } },
    _avg: { modalPrice: true },
    _min: { minPrice: true },
    _max: { maxPrice: true },
    _count: { _all: true },
    orderBy: [{ commodity: "asc" }, { priceDate: "desc" }],
  });

  const byCommodity = new Map<string, typeof rows>();
  for (const r of rows) {
    const list = byCommodity.get(r.commodity) ?? [];
    list.push(r);
    byCommodity.set(r.commodity, list);
  }

  const out: CommodityPriceSummary[] = [];
  for (const [commodity, list] of byCommodity) {
    const [latest, prev] = list; // newest first
    const avg = latest._avg.modalPrice ?? 0;
    const prevAvg = prev?._avg.modalPrice ?? null;
    out.push({
      commodity,
      latestDate: latest.priceDate,
      avgModal: Math.round(avg),
      minPrice: Math.round(latest._min.minPrice ?? 0),
      maxPrice: Math.round(latest._max.maxPrice ?? 0),
      markets: latest._count._all,
      prevAvgModal: prevAvg === null ? null : Math.round(prevAvg),
      changePct: prevAvg && prevAvg > 0 ? ((avg - prevAvg) / prevAvg) * 100 : null,
    });
  }
  return out.sort((a, b) => a.commodity.localeCompare(b.commodity));
}

export type TrendPoint = { date: Date; avgModal: number; minPrice: number; maxPrice: number };

/** Daily network-average modal price for one commodity, oldest first. */
export async function getPriceTrend(commodity: string, days = 60): Promise<TrendPoint[]> {
  const rows = await prisma.priceEntry.groupBy({
    by: ["priceDate"],
    where: { commodity, priceDate: { gte: new Date(Date.now() - days * DAY) } },
    _avg: { modalPrice: true },
    _min: { minPrice: true },
    _max: { maxPrice: true },
    orderBy: { priceDate: "asc" },
  });
  return rows.map((r) => ({
    date: r.priceDate,
    avgModal: Math.round(r._avg.modalPrice ?? 0),
    minPrice: Math.round(r._min.minPrice ?? 0),
    maxPrice: Math.round(r._max.maxPrice ?? 0),
  }));
}

export const formatInr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
