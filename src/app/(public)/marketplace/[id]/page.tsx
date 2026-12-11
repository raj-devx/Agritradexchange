import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/container";
import { CropPhoto } from "@/components/crop-photo";
import { MarketplaceCard } from "@/components/marketplace-card";
import { formatQty } from "@/lib/units";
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
  const visit = row.inspection?.visitDate;

  const similar = (
    await prisma.farmerRegistration.findMany({
      where: { id: { not: id }, status: { in: [...MARKETPLACE_STATUSES] }, cropCategory: l.cropCategory },
      select: LISTING_SELECT,
      orderBy: { createdAt: "desc" },
      take: 3,
    })
  ).map(toListing);

  const detail = (label: string, value: string | null | undefined) =>
    value ? (
      <div className="flex justify-between gap-4 border-b border-black/5 py-2.5 text-sm last:border-0">
        <dt className="text-ink/55">{label}</dt>
        <dd className="text-right font-medium text-ink">{value}</dd>
      </div>
    ) : null;

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <Link href="/marketplace" className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink/60 hover:text-brand">
          <ArrowLeft className="size-4" /> Back to marketplace
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <CropPhoto slug={crop?.slug} categoryKey={l.cropCategory} cropName={l.cropName} priority className="w-full rounded-2xl shadow-[var(--shadow-soft)]" />

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{categoryLabel(l.cropCategory)}</p>
            <h1 className="mt-1 text-3xl text-brand sm:text-4xl">{l.cropName}</h1>
            {l.grade && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-leaf/10 px-3 py-1 text-sm font-semibold text-leaf-600">
                <BadgeCheck className="size-4" /> Quality assessed · {l.grade}
              </p>
            )}
            <p className="mt-4 text-2xl font-bold text-ink">{formatQty(l.quantity, l.unit)} <span className="text-base font-normal text-ink/50">expected</span></p>
            <p className="mt-1 text-sm text-ink/60">Price on request — quoted by our team after you share your requirement.</p>

            <dl className="mt-6 rounded-2xl border border-black/5 bg-white px-5 py-2 shadow-[var(--shadow-soft)]">
              {detail("Location", `${l.district}, ${l.state}`)}
              {detail("Harvest date", l.harvestDate)}
              {detail("Quality grade", l.grade)}
              {detail("Moisture", l.moisture)}
              {detail("Assessed quantity", l.assessedQty != null && l.assessedUnit ? formatQty(l.assessedQty, l.assessedUnit) : null)}
              {detail("Inspected on", visit)}
              {detail("Listed", l.listedAt.toISOString().slice(0, 10))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/buyers/post-requirement${crop ? `?commodity=${crop.slug}` : ""}`} className="inline-flex items-center gap-2 rounded-xl bg-leaf px-6 py-3 font-semibold text-white shadow-[0_4px_14px_-4px_rgba(27,143,67,0.6)] hover:bg-leaf-600">
                Request a quote <ArrowRight className="size-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl border border-leaf px-6 py-3 font-semibold text-leaf hover:bg-leaf/5">
                Contact us
              </Link>
            </div>
            <p className="mt-4 text-xs text-ink/50">
              The farmer&apos;s identity and contact details are kept private. Availability is indicative until a quote is confirmed; a listing is not a guaranteed sale.
            </p>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl text-brand">More in {categoryLabel(l.cropCategory)}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => <MarketplaceCard key={s.id} listing={s} />)}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
