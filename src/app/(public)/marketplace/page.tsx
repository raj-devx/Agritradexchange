import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import Link from "next/link";
import { Search } from "lucide-react";
import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { MarketFilters } from "@/components/market-filters";
import { getPriceSummaries } from "@/lib/prices";
import { pricePerKg } from "@/lib/price-match";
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

type SP = { q?: string; category?: string; state?: string; grade?: string; sort?: string; page?: string };

export default async function MarketplacePage({ searchParams }: { searchParams: Promise<SP> }) {
  await connection();
  const { q, category, state, grade, sort, page } = await searchParams;
  const validCategory = CATEGORIES.some((c) => c.key === category) ? category : undefined;
  const validSort = sort === "oldest" || sort === "qty" ? sort : undefined;

  const base = { status: { in: [...MARKETPLACE_STATUSES] } };
  const where = {
    ...base,
    ...(validCategory ? { cropCategory: validCategory } : {}),
    ...(state ? { state } : {}),
    ...(grade ? { inspection: { is: { grade } } } : {}),
    ...(q ? { cropName: { contains: q.slice(0, 60), mode: "insensitive" as const } } : {}),
  };
  const orderBy =
    validSort === "oldest" ? { createdAt: "asc" as const } : validSort === "qty" ? { expectedQuantity: "desc" as const } : { createdAt: "desc" as const };

  const [total, states, grades, prices] = await Promise.all([
    prisma.farmerRegistration.count({ where }),
    prisma.farmerRegistration.groupBy({ by: ["state"], where: base, orderBy: { state: "asc" } }),
    prisma.inspection.groupBy({ by: ["grade"], where: { farmer: base }, orderBy: { grade: "asc" } }),
    getPriceSummaries(),
  ]);
  const info = pageInfo(page, total, 12);
  const rows = await prisma.farmerRegistration.findMany({
    where,
    select: LISTING_SELECT,
    orderBy,
    skip: info.skip,
    take: info.pageSize,
  });
  const listings = rows.map(toListing);

  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <PageHero image={HERO.market} title="Marketplace" subtitle="Buy and sell agricultural produce with verified users">
        <form action="/marketplace" className="flex overflow-hidden rounded-2xl bg-white/95 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.5)] ring-1 ring-white/50 backdrop-blur focus-within:ring-2 focus-within:ring-leaf">
          <label className="relative flex-1">
            <span className="sr-only">Search for products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink/70" />
            <input name="q" defaultValue={q} placeholder="Search for products (e.g., Onion, Wheat, Mango...)" className="h-16 w-full bg-transparent pl-12 pr-3 text-base outline-none placeholder:text-ink/55" />
          </label>
          {validCategory && <input type="hidden" name="category" value={validCategory} />}
          {state && <input type="hidden" name="state" value={state} />}
          {grade && <input type="hidden" name="grade" value={grade} />}
          {validSort && <input type="hidden" name="sort" value={validSort} />}
          <button aria-label="Search" className="flex w-20 items-center justify-center bg-[#14732b] text-white transition-colors hover:bg-[#0f5c22]">
            <Search className="size-6" />
          </button>
        </form>
        <div className="mt-4">
          <Suspense fallback={null}>
            <MarketFilters
              categories={CATEGORIES.map((c) => ({ value: c.key, label: c.label }))}
              states={states.map((s) => s.state)}
              grades={grades.map((g) => g.grade)}
            />
          </Suspense>
        </div>
      </PageHero>
      <section className="pb-16 pt-8">
        <Container>
          <p className="mb-5 text-sm font-semibold text-ink/70">
            {total.toLocaleString("en-IN")} {total === 1 ? "lot" : "lots"} available
          </p>
          {listings.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-black/15 bg-white p-12 text-center">
              <h2 className="font-display text-xl font-bold text-brand">{q ? `No lots found for “${q}” yet` : "No lots match right now"}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
                Lots appear here once our field team has assessed their quality. Tell us what you need and we will source it.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {q && <Link href="/commodities" className="rounded-lg border border-leaf px-5 py-2.5 text-sm font-semibold text-leaf hover:bg-leaf/5">Browse commodity guides</Link>}
                <Link href="/buyers/post-requirement" className="rounded-lg bg-leaf px-5 py-2.5 text-sm font-semibold text-white hover:bg-leaf-600">Post a requirement</Link>
                <Link href="/marketplace" className="rounded-lg border border-leaf px-5 py-2.5 text-sm font-semibold text-leaf hover:bg-leaf/5">Clear filters</Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {listings.map((l) => <MarketplaceCard key={l.id} listing={l} perKg={pricePerKg(l.cropName, prices)} />)}
            </div>
          )}
          <Pagination info={info} basePath="/marketplace" params={{ q, category: validCategory, state, grade, sort: validSort }} noun="lots" />
          <p className="mt-6 text-xs text-ink/50">
            Prices shown are indicative network-average mandi rates per kg (Agmarknet), not a quote. Farmer identity and contact details stay private.
          </p>
        </Container>
      </section>
    </div>
  );
}
