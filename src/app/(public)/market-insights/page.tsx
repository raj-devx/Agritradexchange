import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Minus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { LineChart } from "@/components/line-chart";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { CROPS } from "@/lib/crop-index";
import { CATEGORIES } from "@/lib/commodities";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { toKg } from "@/lib/units";
import { formatInr, getPriceSummaries, getPriceTrend } from "@/lib/prices";

export const instant = false;

export const metadata: Metadata = {
  title: "Market Insights — Mandi Prices & Demand Trends",
  description:
    "Daily mandi prices, 60-day price trends and live buyer demand for groundnut, cumin, cotton, pulses and other agri commodities across Gujarat and India.",
  alternates: { canonical: "/market-insights" },
};

const dateLabel = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
const dateLong = (d: Date) => d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Change({ pct }: { pct: number | null }) {
  if (pct === null) return <span className="text-ink/40">—</span>;
  const up = pct > 0.05, down = pct < -0.05;
  const Icon = up ? ArrowUpRight : down ? ArrowDownRight : Minus;
  return (
    <span className={`inline-flex items-center gap-0.5 font-semibold ${up ? "text-leaf-600" : down ? "text-red-600" : "text-ink/50"}`}>
      <Icon className="size-3.5" /> {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

export default async function MarketInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ commodity?: string; page?: string }>;
}) {
  await connection();
  const { commodity: wanted, page } = await searchParams;

  const [summaries, demandRaw, supplyRaw] = await Promise.all([
    getPriceSummaries(),
    prisma.buyerRequirement.groupBy({
      by: ["commodity", "unit"],
      where: { status: { not: "Closed" } },
      _sum: { requiredQuantity: true },
      _count: { _all: true },
    }),
    prisma.farmerRegistration.groupBy({
      by: ["cropCategory"],
      where: { status: { in: [...MARKETPLACE_STATUSES] } },
      _count: { _all: true },
    }),
  ]);

  const selected = summaries.find((s) => s.commodity === wanted) ?? summaries.slice().sort((a, b) => b.markets - a.markets)[0];
  const trend = selected ? await getPriceTrend(selected.commodity, 60) : [];
  const marketsTotal = selected ? await prisma.priceEntry.count({ where: { commodity: selected.commodity, priceDate: selected.latestDate } }) : 0;
  const info = pageInfo(page, marketsTotal, 10);
  const markets = selected
    ? await prisma.priceEntry.findMany({
        where: { commodity: selected.commodity, priceDate: selected.latestDate },
        orderBy: { modalPrice: "desc" },
        skip: info.skip,
        take: info.pageSize,
      })
    : [];

  // trend statistics
  const latest = trend.at(-1);
  const weekAgo = latest ? trend.filter((p) => latest.date.getTime() - p.date.getTime() >= 7 * 86_400_000).at(-1) : undefined;
  const weekChange = latest && weekAgo && weekAgo.avgModal > 0 ? ((latest.avgModal - weekAgo.avgModal) / weekAgo.avgModal) * 100 : null;
  const hi = trend.length ? Math.max(...trend.map((p) => p.avgModal)) : 0;
  const lo = trend.length ? Math.min(...trend.map((p) => p.avgModal)) : 0;

  // demand: collapse units to kg per commodity
  const demandMap = new Map<string, { kg: number; count: number }>();
  for (const d of demandRaw) {
    const cur = demandMap.get(d.commodity) ?? { kg: 0, count: 0 };
    cur.kg += toKg(d._sum.requiredQuantity ?? 0, d.unit);
    cur.count += d._count._all;
    demandMap.set(d.commodity, cur);
  }
  const demand = [...demandMap.entries()].sort((a, b) => b[1].kg - a[1].kg).slice(0, 6);
  const maxKg = Math.max(1, ...demand.map(([, v]) => v.kg));
  const supply = supplyRaw.map((s) => ({ label: CATEGORIES.find((c) => c.key === s.cropCategory)?.label ?? s.cropCategory, count: s._count._all })).sort((a, b) => b.count - a.count);
  const selectedCrop = selected ? CROPS.find((c) => c.name === selected.commodity) : undefined;

  const card = "rounded-2xl border border-black/5 bg-white p-5 shadow-[var(--shadow-soft)]";

  return (
    <>
      <PageHeader
        eyebrow="Market Insights"
        title="Mandi prices and demand, in one place"
        subtitle="Daily prices across mandis, 60-day trends, and what buyers on AgriTradeXchange are asking for right now."
      />

      <section className="py-10 sm:py-14">
        <Container className="space-y-10">
          {summaries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-black/15 bg-cream p-12 text-center">
              <h2 className="font-display text-xl font-bold text-brand">Price data is being set up</h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-ink/60">
                Daily mandi prices will appear here as soon as the first batch is loaded. Live buyer demand is shown below.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Commodity">
                {summaries.map((s) => (
                  <Link
                    key={s.commodity}
                    href={`/market-insights?commodity=${encodeURIComponent(s.commodity)}`}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${s.commodity === selected.commodity ? "border-leaf bg-leaf text-white" : "border-black/10 bg-white text-ink/70 hover:border-leaf/40 hover:text-brand"}`}
                  >
                    {s.commodity}
                  </Link>
                ))}
              </div>

              <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
                <div className={card}>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-2xl text-brand">{selected.commodity} — price trend</h2>
                      <p className="text-xs text-ink/50">Average modal price across reporting mandis · ₹ per quintal</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-extrabold text-ink">{formatInr(selected.avgModal)}</p>
                      <p className="text-xs text-ink/50">as of {dateLong(selected.latestDate)}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    {trend.length >= 2 ? (
                      <LineChart points={trend.map((p) => ({ label: dateLabel(p.date), value: p.avgModal }))} format={formatInr} />
                    ) : (
                      <p className="rounded-lg bg-cream p-6 text-center text-sm text-ink/60">A trend line needs at least two days of data.</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                  <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/45">7-day change</p><p className="mt-1 text-2xl font-extrabold"><Change pct={weekChange} /></p></div>
                  <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/45">60-day high</p><p className="mt-1 text-2xl font-extrabold text-ink">{trend.length ? formatInr(hi) : "—"}</p></div>
                  <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/45">60-day low</p><p className="mt-1 text-2xl font-extrabold text-ink">{trend.length ? formatInr(lo) : "—"}</p></div>
                  <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/45">Day range</p><p className="mt-1 text-lg font-bold text-ink">{formatInr(selected.minPrice)} – {formatInr(selected.maxPrice)}</p><p className="text-xs text-ink/50">{selected.markets} mandis reporting</p></div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl text-brand">{selected.commodity} by mandi</h2>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-[var(--shadow-soft)]">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="bg-cream text-xs uppercase tracking-wider text-ink/50">
                        <th className="px-4 py-3">Mandi</th><th className="px-4 py-3">State</th><th className="px-4 py-3">Min</th><th className="px-4 py-3">Modal</th><th className="px-4 py-3">Max</th>
                      </tr>
                    </thead>
                    <tbody>
                      {markets.map((m) => (
                        <tr key={m.id} className="border-t border-black/5">
                          <td className="px-4 py-3 font-medium text-ink">{m.market}</td>
                          <td className="px-4 py-3 text-ink/60">{m.state}</td>
                          <td className="px-4 py-3">{formatInr(m.minPrice)}</td>
                          <td className="px-4 py-3 font-semibold">{formatInr(m.modalPrice)}</td>
                          <td className="px-4 py-3">{formatInr(m.maxPrice)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Pagination info={info} basePath="/market-insights" params={{ commodity: selected.commodity }} noun="mandis" />
              </div>

              <div>
                <h2 className="text-2xl text-brand">All commodities</h2>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-[var(--shadow-soft)]">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead>
                      <tr className="bg-cream text-xs uppercase tracking-wider text-ink/50">
                        <th className="px-4 py-3">Commodity</th><th className="px-4 py-3">Avg modal</th><th className="px-4 py-3">Range</th><th className="px-4 py-3">Change</th><th className="px-4 py-3">Mandis</th><th className="px-4 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summaries.map((s) => (
                        <tr key={s.commodity} className="border-t border-black/5">
                          <td className="px-4 py-3 font-medium"><Link className="text-brand hover:text-leaf" href={`/market-insights?commodity=${encodeURIComponent(s.commodity)}`}>{s.commodity}</Link></td>
                          <td className="px-4 py-3 font-semibold">{formatInr(s.avgModal)}</td>
                          <td className="px-4 py-3 text-ink/60">{formatInr(s.minPrice)} – {formatInr(s.maxPrice)}</td>
                          <td className="px-4 py-3"><Change pct={s.changePct} /></td>
                          <td className="px-4 py-3 text-ink/60">{s.markets}</td>
                          <td className="px-4 py-3 text-ink/60">{dateLabel(s.latestDate)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          <div className="grid gap-5 lg:grid-cols-2">
            <div className={card}>
              <h2 className="text-xl text-brand">Open buyer demand</h2>
              <p className="text-xs text-ink/50">Live requirements on AgriTradeXchange, by total quantity.</p>
              {demand.length === 0 ? (
                <p className="mt-4 text-sm text-ink/60">No open requirements at the moment.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {demand.map(([name, v]) => (
                    <li key={name}>
                      <div className="flex justify-between text-sm"><span className="font-medium text-ink">{name}</span><span className="text-ink/60">{(v.kg / 1000).toLocaleString("en-IN", { maximumFractionDigits: 1 })} t · {v.count} {v.count === 1 ? "requirement" : "requirements"}</span></div>
                      <div className="mt-1 h-2 rounded-full bg-leaf/10"><div className="h-2 rounded-full bg-leaf" style={{ width: `${Math.max(4, (v.kg / maxKg) * 100)}%` }} /></div>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/requirements" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:gap-2">See all requirements <ArrowRight className="size-4" /></Link>
            </div>
            <div className={card}>
              <h2 className="text-xl text-brand">Available supply</h2>
              <p className="text-xs text-ink/50">Quality-assessed lots listed in the marketplace, by category.</p>
              {supply.length === 0 ? (
                <p className="mt-4 text-sm text-ink/60">No assessed lots listed yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-black/5">
                  {supply.map((s) => (
                    <li key={s.label} className="flex justify-between py-2.5 text-sm"><span className="font-medium text-ink">{s.label}</span><span className="text-ink/60">{s.count} {s.count === 1 ? "lot" : "lots"}</span></li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/marketplace" className="rounded-lg bg-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-600">Browse marketplace</Link>
                {selectedCrop && <Link href={`/commodities/${selectedCrop.slug}`} className="rounded-lg border border-leaf px-4 py-2 text-sm font-semibold text-leaf hover:bg-leaf/5">{selectedCrop.name} guide</Link>}
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-ink/50">
            Prices are daily mandi observations (₹ per quintal) from Agmarknet / data.gov.in or entered by our team, averaged across reporting mandis. They are indicative market references, not quotes or offers; actual trade prices depend on quality, quantity, location and terms.
          </p>
        </Container>
      </section>
    </>
  );
}
