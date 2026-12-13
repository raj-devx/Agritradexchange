import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Minus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/container";
import { LineChart } from "@/components/line-chart";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { CROPS } from "@/lib/crop-index";
import { CATEGORIES } from "@/lib/commodities";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { toKg } from "@/lib/units";
import { formatInr, getPriceSummaries, getPriceTrend } from "@/lib/prices";
import { projectTrend } from "@/lib/price-match";

export const instant = false;

export const metadata: Metadata = {
  title: "Market Insights — Mandi Prices & Demand Trends",
  description:
    "Daily mandi prices, 60-day price trends and live buyer demand for groundnut, cumin, cotton, pulses and other agri commodities across Gujarat and India.",
  alternates: { canonical: "/market-insights" },
};

const TABS = [
  { key: "trends", label: "Price Trends" },
  { key: "demand", label: "Demand Insights" },
  { key: "forecast", label: "Crop Forecast" },
  { key: "regional", label: "Regional Rates" },
];
const perKg = (n: number) => `₹${(n / 100).toFixed(n / 100 >= 100 ? 0 : 1)}`;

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
  searchParams: Promise<{ commodity?: string; page?: string; tab?: string }>;
}) {
  await connection();
  const { commodity: wanted, page, tab: rawTab } = await searchParams;
  const tab = TABS.some((t) => t.key === rawTab) ? (rawTab as string) : "trends";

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

  const card = "rounded-2xl bg-white p-5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5";
  const proj = projectTrend(trend.map((p) => p.avgModal), 7);
  const qs = (t: string, extra: Record<string, string> = {}) => {
    const sp = new URLSearchParams({ tab: t, ...(selected ? { commodity: selected.commodity } : {}), ...extra });
    return `/market-insights?${sp}`;
  };
  const tabHref = (t: string) => qs(t);
  const chartPoints = trend.map((p) => ({ label: dateLabel(p.date), value: p.avgModal / 100 }));

  const Empty = (
    <div className="rounded-2xl border border-dashed border-black/15 bg-white p-12 text-center">
      <h2 className="font-display text-xl font-bold text-brand">Price data is being set up</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-ink/60">Daily mandi prices will appear here as soon as the first batch is loaded.</p>
    </div>
  );

  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <section className="pb-16 pt-10 sm:pt-14">
        <Container className="space-y-6">
          <div>
            <h1 className="text-4xl font-extrabold text-ink sm:text-5xl">Market Insights</h1>
            <p className="mt-2 text-base text-ink/70">Real-time prices, trends, and forecasts</p>
          </div>

          <nav className="flex flex-wrap gap-3" aria-label="Insight sections">
            {TABS.map((t) => (
              <Link
                key={t.key}
                href={tabHref(t.key)}
                aria-current={tab === t.key ? "page" : undefined}
                className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${tab === t.key ? "bg-[#14732b] text-white shadow-md" : "bg-white text-ink shadow-[0_1px_4px_rgba(0,0,0,0.08)] ring-1 ring-black/5 hover:text-leaf"}`}
              >
                {t.label}
              </Link>
            ))}
          </nav>

          {tab !== "demand" && summaries.length > 0 && (
            <div className="flex flex-wrap gap-2" aria-label="Commodity">
              {summaries.map((s) => (
                <Link
                  key={s.commodity}
                  href={`/market-insights?${new URLSearchParams({ tab, commodity: s.commodity })}`}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${s.commodity === selected.commodity ? "bg-leaf/15 text-[#14532d] ring-1 ring-leaf/40" : "bg-white text-ink/70 ring-1 ring-black/10 hover:text-leaf"}`}
                >
                  {s.commodity}
                </Link>
              ))}
            </div>
          )}

          {tab === "trends" && (summaries.length === 0 ? Empty : (
            <>
              <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
                <div className={card}>
                  <h2 className="text-xl font-extrabold text-ink">{selected.commodity} – Price Trend</h2>
                  <p className="text-xs text-ink/55">Average modal price across reporting mandis · ₹ per kg</p>
                  <div className="mt-4">
                    {trend.length >= 2 ? (
                      <LineChart points={chartPoints} format={(n) => `₹${n.toFixed(1)}`} />
                    ) : (
                      <p className="rounded-lg bg-cream p-6 text-center text-sm text-ink/60">A trend line needs at least two days of data.</p>
                    )}
                  </div>
                </div>
                <div className={`${card} flex flex-col`}>
                  <p className="text-sm text-ink/70">Current Price</p>
                  <p className="mt-1 text-3xl font-extrabold text-ink">{perKg(selected.avgModal)} <span className="text-lg font-bold">/ kg</span></p>
                  <p className="mt-1 text-sm font-semibold">
                    <Change pct={weekChange} /> <span className="font-normal text-ink/55">(vs last week)</span>
                  </p>
                  <hr className="my-5 border-black/10" />
                  <p className="text-sm text-ink/70">Forecast</p>
                  {proj ? (
                    <>
                      <p className="mt-1 text-2xl font-extrabold text-ink">{perKg(proj.low)} – {perKg(proj.high)} <span className="text-base font-bold">/ kg</span></p>
                      <p className="text-sm text-ink/55">(next 7 days)</p>
                    </>
                  ) : (
                    <p className="mt-1 text-sm text-ink/55">Needs about a week of price history.</p>
                  )}
                  <p className="mt-auto pt-4 text-[11px] leading-snug text-ink/45">Trend projection from recent prices — indicative, not a guarantee.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/50">60-day high</p><p className="mt-1 text-2xl font-extrabold text-ink">{trend.length ? perKg(hi) : "—"}<span className="text-sm font-semibold"> /kg</span></p></div>
                <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/50">60-day low</p><p className="mt-1 text-2xl font-extrabold text-ink">{trend.length ? perKg(lo) : "—"}<span className="text-sm font-semibold"> /kg</span></p></div>
                <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Day range</p><p className="mt-1 text-lg font-bold text-ink">{perKg(selected.minPrice)} – {perKg(selected.maxPrice)}</p></div>
                <div className={card}><p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Mandis reporting</p><p className="mt-1 text-2xl font-extrabold text-ink">{selected.markets}</p><p className="text-xs text-ink/50">as of {dateLong(selected.latestDate)}</p></div>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-white shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <caption className="px-5 pt-5 pb-3 text-left text-lg font-extrabold text-ink">All commodities</caption>
                  <thead><tr className="bg-[#f2f6f2] text-xs uppercase tracking-wider text-ink/55"><th className="px-5 py-3">Commodity</th><th className="px-4 py-3">Avg modal / quintal</th><th className="px-4 py-3">Range</th><th className="px-4 py-3">Change</th><th className="px-4 py-3">Mandis</th><th className="px-4 py-3">Date</th></tr></thead>
                  <tbody>
                    {summaries.map((s) => (
                      <tr key={s.commodity} className="border-t border-black/5">
                        <td className="px-5 py-3 font-medium"><Link className="text-brand hover:text-leaf" href={`/market-insights?${new URLSearchParams({ tab: "trends", commodity: s.commodity })}`}>{s.commodity}</Link></td>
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
            </>
          ))}

          {tab === "forecast" && (summaries.length === 0 ? Empty : (
            <div className={card}>
              <h2 className="text-xl font-extrabold text-ink">{selected.commodity} – 7-day outlook</h2>
              <p className="text-xs text-ink/55">Straight-line projection of the last three weeks of average mandi prices · ₹ per kg</p>
              {proj ? (
                <>
                  <div className="mt-4"><LineChart points={[...chartPoints.slice(-21), ...proj.next.map((v, i) => ({ label: `+${i + 1}d`, value: v / 100 }))]} format={(n) => `₹${n.toFixed(1)}`} /></div>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-4 lg:grid-cols-7">
                    {proj.next.map((v, i) => (
                      <li key={i} className="rounded-xl bg-[#f2f6f2] px-3 py-2.5 text-center"><p className="text-xs text-ink/55">+{i + 1} day{i ? "s" : ""}</p><p className="font-bold text-ink">{perKg(v)}</p></li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-4 rounded-lg bg-cream p-6 text-center text-sm text-ink/60">A forecast needs about a week of price history for this commodity.</p>
              )}
              <p className="mt-4 text-xs text-ink/50">Indicative statistical projection, not advice or a guarantee. Weather, arrivals and policy can move prices sharply.</p>
            </div>
          ))}

          {tab === "regional" && (summaries.length === 0 ? Empty : (
            <div>
              <div className="overflow-x-auto rounded-2xl bg-white shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="px-5 pt-5 pb-3 text-left text-lg font-extrabold text-ink">{selected.commodity} by mandi · {dateLong(selected.latestDate)}</caption>
                  <thead><tr className="bg-[#f2f6f2] text-xs uppercase tracking-wider text-ink/55"><th className="px-5 py-3">Mandi</th><th className="px-4 py-3">State</th><th className="px-4 py-3">Min</th><th className="px-4 py-3">Modal</th><th className="px-4 py-3">Max</th></tr></thead>
                  <tbody>
                    {markets.map((m) => (
                      <tr key={m.id} className="border-t border-black/5">
                        <td className="px-5 py-3 font-medium text-ink">{m.market}</td>
                        <td className="px-4 py-3 text-ink/60">{m.state}</td>
                        <td className="px-4 py-3">{formatInr(m.minPrice)}</td>
                        <td className="px-4 py-3 font-semibold">{formatInr(m.modalPrice)}</td>
                        <td className="px-4 py-3">{formatInr(m.maxPrice)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination info={info} basePath="/market-insights" params={{ commodity: selected.commodity, tab: "regional" }} noun="mandis" />
            </div>
          ))}

          {tab === "demand" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div className={card}>
                <h2 className="text-xl font-extrabold text-ink">Open buyer demand</h2>
                <p className="text-xs text-ink/55">Live requirements on AgriTradeXchange, by total quantity.</p>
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
                <h2 className="text-xl font-extrabold text-ink">Available supply</h2>
                <p className="text-xs text-ink/55">Quality-assessed lots listed in the marketplace, by category.</p>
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
                  <Link href="/marketplace" className="rounded-lg bg-[#14732b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0f5c22]">Browse marketplace</Link>
                  {selectedCrop && <Link href={`/commodities/${selectedCrop.slug}`} className="rounded-lg border border-leaf px-4 py-2 text-sm font-semibold text-leaf hover:bg-leaf/5">{selectedCrop.name} guide</Link>}
                </div>
              </div>
            </div>
          )}

          <p className="text-xs leading-relaxed text-ink/50">
            Prices are daily mandi observations from Agmarknet / data.gov.in or entered by our team, averaged across reporting mandis. They are indicative market references, not quotes or offers; actual trade prices depend on quality, quantity, location and terms.
          </p>
        </Container>
      </section>
    </div>
  );
}
