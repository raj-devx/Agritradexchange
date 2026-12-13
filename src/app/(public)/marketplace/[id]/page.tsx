import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, BadgeCheck, Scale, MapPin, Award, CalendarDays, Droplets, Package } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/container";
import { CropPhoto } from "@/components/crop-photo";
import { MarketplaceCard } from "@/components/marketplace-card";
import { BuyBox } from "@/components/buy-box";
import { getPriceSummaries } from "@/lib/prices";
import { formatPerKg, pricePerKg } from "@/lib/price-match";
import { formatQty, toKg } from "@/lib/units";
import { categoryLabel } from "@/lib/commodities";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { LISTING_SELECT, matchCrop, toListing } from "@/lib/marketplace";

export const instant = false;

async function load(id: string) {
  const row = await prisma.farmerRegistration.findFirst({
    where: { id, status: { in: [...MARKETPLACE_STATUSES] } },
    select: { ...LISTING_SELECT, inspection: { select: { grade: true, moisture: true, assessedQty: true, unit: true, visitDate: true } } },
  });
  return row;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  await connection();
  const { id } = await params;
  const row = await load(id);
  if (!row) return { title: "Lot not found", robots: { index: false } };
  return {
    title: `${row.cropName} — ${row.district}, ${row.state} | Marketplace`,
    description: `${formatQty(row.expectedQuantity, row.unit)} of ${row.cropName} from ${row.district}, ${row.state}${row.inspection ? `, quality-assessed (${row.inspection.grade})` : ""}. Request a quote.`,
    alternates: { canonical: `/marketplace/${id}` },
  };
}

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const row = await load(id);
  if (!row) notFound();
  const l = toListing(row);
  const crop = matchCrop(l.cropName, l.cropCategory);
  const prices = await getPriceSummaries();
  const perKg = pricePerKg(l.cropName, prices);
  const kg = Math.round(toKg(l.quantity, l.unit));

  const similar = (
    await prisma.farmerRegistration.findMany({
      where: { id: { not: id }, status: { in: [...MARKETPLACE_STATUSES] }, cropCategory: l.cropCategory },
      select: LISTING_SELECT,
      orderBy: { createdAt: "desc" },
      take: 3,
    })
  ).map(toListing);

  const facts = [
    { icon: Award, text: l.grade ? `Grade: ${l.grade}` : null },
    { icon: CalendarDays, text: l.harvestDate ? `Harvest: ${l.harvestDate}` : null },
    { icon: Droplets, text: l.moisture ? `Moisture: ${l.moisture}` : null },
    { icon: Package, text: l.assessedQty != null && l.assessedUnit ? `Assessed quantity: ${formatQty(l.assessedQty, l.assessedUnit)}` : null },
  ].filter((f): f is { icon: typeof Award; text: string } => !!f.text);

  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <section className="pb-16 pt-8">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink/70">
            <Link href="/marketplace" className="inline-flex items-center gap-1.5 hover:text-leaf"><ArrowLeft className="size-4" /> Marketplace</Link>
            <span>›</span>
            <Link href={`/marketplace?category=${l.cropCategory}`} className="hover:text-leaf">{categoryLabel(l.cropCategory)}</Link>
            <span>›</span>
            <span className="font-medium text-ink">{l.cropName}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr_0.75fr]">
            <div>
              <CropPhoto slug={crop?.slug} categoryKey={l.cropCategory} cropName={l.cropName} priority className="aspect-[4/3] w-full rounded-2xl shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5" />
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-black/10">
                    <CropPhoto slug={crop?.slug} categoryKey={l.cropCategory} cropName={l.cropName} className={`absolute inset-0 aspect-auto h-full ${["scale-[1.7] origin-top-left", "scale-[1.5]", "scale-[1.7] origin-bottom-right"][i]}`} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{l.cropName}</h1>
              <p className="mt-3 text-base leading-relaxed text-[#1e6b3a]">
                Quality-assessed {l.cropName.toLowerCase()} from {l.district}, {l.state}, inspected by our field team.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#dff0df] px-3.5 py-1.5 text-sm font-bold text-[#14532d]">
                <BadgeCheck className="size-4" /> Verified Seller
              </p>
              {l.pricePerKg != null ? (
                <p className="mt-5 text-4xl font-extrabold text-ink">{formatPerKg(l.pricePerKg)} <span className="text-xl font-semibold">/ kg</span></p>
              ) : (
                <div className="mt-5">
                  <p className="text-2xl font-bold text-ink/70">Price on request</p>
                  {perKg != null && <p className="mt-1 text-xs text-ink/55">Mandi average ~{formatPerKg(perKg)}/kg (indicative, not a quote). Final price is confirmed on your order.</p>}
                </div>
              )}
              <ul className="mt-5 space-y-3.5 text-[15px] text-ink/85">
                <li className="flex items-center gap-3"><Scale className="size-5 text-ink/70" /> Available Quantity: <b className="text-[#14732b]">{kg.toLocaleString("en-IN")} kg</b></li>
                <li className="flex items-center gap-3"><MapPin className="size-5 text-ink/70" /> Location: {l.district}, {l.state}</li>
              </ul>
              {facts.length > 0 && (
                <ul className="mt-6 space-y-3.5 text-[15px] text-ink/85">
                  {facts.map((f) => (
                    <li key={f.text} className="flex items-center gap-3"><f.icon className="size-5 text-ink/70" /> {f.text}</li>
                  ))}
                </ul>
              )}
              <p className="mt-6 text-xs leading-relaxed text-ink/50">
                The farmer&apos;s identity and contact details are kept private. Availability is indicative until a quote is confirmed; a listing is not a guaranteed sale.
              </p>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <BuyBox id={l.id} maxKg={kg} commodity={crop?.slug} pricePerKg={l.pricePerKg} />
            </aside>
          </div>

          {similar.length > 0 && (
            <div className="mt-14">
              <h2 className="text-2xl font-extrabold text-ink">More in {categoryLabel(l.cropCategory)}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((s) => <MarketplaceCard key={s.id} listing={s} perKg={pricePerKg(s.cropName, prices)} />)}
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
