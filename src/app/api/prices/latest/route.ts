import { NextResponse } from "next/server";
import { getPriceSummaries } from "@/lib/prices";

/** Public, read-only latest network-wide mandi price per commodity (modal, ₹/quintal). */
export async function GET() {
  try {
    const rows = await getPriceSummaries();
    return NextResponse.json(
      {
        items: rows.map((r) => ({
          commodity: r.commodity,
          date: r.latestDate.toISOString().slice(0, 10),
          modal: r.avgModal,
          min: r.minPrice,
          max: r.maxPrice,
          markets: r.markets,
          changePct: r.changePct,
        })),
      },
      { headers: { "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600" } },
    );
  } catch {
    return NextResponse.json({ items: [] }, { status: 200 });
  }
}
