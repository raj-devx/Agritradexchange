import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { MarketplaceCard } from "@/components/marketplace-card";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { CATEGORIES } from "@/lib/commodities";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { LISTING_SELECT, toListing } from "@/lib/marketplace";

export const instant = false;

export const metadata: Metadata = {
  title: "Marketplace — Quality-Assessed Farm Produce",
  description:
    "Browse quality-assessed farm produce lots from verified Indian farmers — groundnut, cumin, cotton, pulses and more. Request a quote for the lots you need.",
  alternates: { canonical: "/marketplace" },
};

type SP = { q?: string; category?: string; state?: string; page?: string };

export default async function MarketplacePage({ searchParams }: { searchParams: Promise<SP> }) {
  await connection();
  const { q, category, state, page } = await searchParams;
  const validCategory = CATEGORIES.some((c) => c.key === category) ? category : undefined;

  const base = { status: { in: [...MARKETPLACE_STATUSES] } };
  const where = {
    ...base,
    ...(validCategory ? { cropCategory: validCategory } : {}),
    ...(state ? { state } : {}),
    ...(q ? { cropName: { contains: q.slice(0, 60), mode: "insensitive" as const } } : {}),
  };

  const [total, states] = await Promise.all([
    prisma.farmerRegistration.count({ where }),
    prisma.farmerRegistration.groupBy({ by: ["state"], where: base, orderBy: { state: "asc" } }),
  ]);
  const info = pageInfo(page, total, 12);
  const rows = await prisma.farmerRegistration.findMany({
    where,
    select: LISTING_SELECT,
    orderBy: { createdAt: "desc" },
    skip: info.skip,
    take: info.pageSize,
  });
  const listings = rows.map(toListing);

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${active ? "border-leaf bg-leaf text-white" : "border-black/10 bg-white text-ink/70 hover:border-leaf/40 hover:text-brand"}`;
  const chipHref = (cat?: string) => {
    const sp = new URLSearchParams();
    if (cat) sp.set("category", cat);
    if (q) sp.set("q", q);
    if (state) sp.set("state", state);
    const s = sp.toString();
    return s ? `/marketplace?${s}` : "/marketplace";
  };

  return (
    <>
      <PageHeader
        eyebrow="Marketplace"
        title="Quality-assessed produce from verified farmers"
        subtitle="Every lot here has been inspected by our field team. Farmer identity and contact details stay private — request a quote and we connect you."
      />
      <section className="py-10 sm:py-14">
        <Container>
          <form action="/marketplace" className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-[var(--shadow-soft)] sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search crops</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
              <input name="q" defaultValue={q} placeholder="Search a crop, e.g. groundnut, cumin…" className="w-full rounded-lg border border-black/10 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25" />
            </label>
            <label>
              <span className="sr-only">State</span>
              <select name="state" defaultValue={state ?? ""} className="w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 text-sm outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25 sm:w-48">
                <option value="">All states</option>
                {states.map((s) => <option key={s.state} value={s.state}>{s.state}</option>)}
              </select>
            </label>
            {validCategory && <input type="hidden" name="category" value={validCategory} />}
            <button className="rounded-lg bg-leaf px-6 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600">Search</button>
          </form>

          <nav aria-label="Categories" className="mt-5 flex flex-wrap gap-2">
            <Link href={chipHref()} className={chip(!validCategory)}>All</Link>
            {CATEGORIES.map((c) => (
              <Link key={c.key} href={chipHref(c.key)} className={chip(validCategory === c.key)}>{c.label}</Link>
            ))}
          </nav>

          {listings.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-black/15 bg-cream p-12 text-center">
              <h2 className="font-display text-xl font-bold text-brand">No lots match right now</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
                Lots appear here once our field team has assessed their quality. Tell us what you need and we will source it.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/buyers/post-requirement" className="rounded-lg bg-leaf px-5 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600">Post a requirement</Link>
                <Link href="/marketplace" className="rounded-lg border border-leaf px-5 py-2.5 text-sm font-semibold text-leaf hover:bg-leaf/5">Clear filters</Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {listings.map((l) => <MarketplaceCard key={l.id} listing={l} />)}
            </div>
          )}
          <Pagination info={info} basePath="/marketplace" params={{ q, category: validCategory, state }} noun="lots" />
        </Container>
      </section>
    </>
  );
}
