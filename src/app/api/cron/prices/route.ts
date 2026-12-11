import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { DEFAULT_STATES, aggregateRecords, fetchStateRecords } from "@/lib/agmarknet";

export const maxDuration = 60;

/**
 * Daily price import (Vercel Cron, see vercel.json). Secured with CRON_SECRET —
 * Vercel sends it as `Authorization: Bearer <CRON_SECRET>`. Needs DATA_GOV_API_KEY.
 * Optional PRICE_STATES="Gujarat,Rajasthan" overrides the state list.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const apiKey = process.env.DATA_GOV_API_KEY;
  if (!secret || !apiKey) {
    return NextResponse.json({ ok: false, error: "Price import is not configured." }, { status: 503 });
  }
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  const states = (process.env.PRICE_STATES ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const results: { state: string; fetched: number; saved: number; error?: string }[] = [];

  for (const state of states.length ? states : DEFAULT_STATES) {
    try {
      const records = await fetchStateRecords(apiKey, state);
      const rows = aggregateRecords(records);
      // chunked upserts keep each transaction small
      for (let i = 0; i < rows.length; i += 100) {
        await prisma.$transaction(
          rows.slice(i, i + 100).map((r) =>
            prisma.priceEntry.upsert({
              where: { commodity_market_priceDate: { commodity: r.commodity, market: r.market, priceDate: r.priceDate } },
              create: { ...r, source: "agmarknet" },
              update: { minPrice: r.minPrice, maxPrice: r.maxPrice, modalPrice: r.modalPrice, state: r.state },
            }),
          ),
        );
      }
      results.push({ state, fetched: records.length, saved: rows.length });
    } catch (e) {
      results.push({ state, fetched: 0, saved: 0, error: (e as Error).message });
    }
  }

  // keep the table bounded: drop observations older than 400 days
  await prisma.priceEntry.deleteMany({ where: { priceDate: { lt: new Date(Date.now() - 400 * 86_400_000) } } });

  const ok = results.some((r) => !r.error);
  return NextResponse.json({ ok, results }, { status: ok ? 200 : 502 });
}
