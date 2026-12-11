import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays, MapPin } from "lucide-react";
import { CropPhoto } from "@/components/crop-photo";
import { formatQty } from "@/lib/units";
import { matchCrop, type Listing } from "@/lib/marketplace";
import { categoryLabel } from "@/lib/commodities";

export function MarketplaceCard({ listing: l }: { listing: Listing }) {
  const crop = matchCrop(l.cropName, l.cropCategory);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Link href={`/marketplace/${l.id}`} className="relative block">
        <CropPhoto slug={crop?.slug} categoryKey={l.cropCategory} cropName={l.cropName} className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-ink/70 shadow-sm">
          {categoryLabel(l.cropCategory)}
        </span>
        {l.grade && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-leaf px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
            <BadgeCheck className="size-3.5" /> {l.grade}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-bold text-brand">{l.cropName}</h3>
        <p className="mt-0.5 text-sm font-semibold text-ink">{formatQty(l.quantity, l.unit)} <span className="font-normal text-ink/50">available</span></p>
        <ul className="mt-3 space-y-1.5 text-xs text-ink/60">
          <li className="flex items-center gap-1.5"><MapPin className="size-3.5 text-ink/40" /> {l.district}, {l.state}</li>
          {l.harvestDate && <li className="flex items-center gap-1.5"><CalendarDays className="size-3.5 text-ink/40" /> Harvest: {l.harvestDate}</li>}
          {l.moisture && <li className="text-ink/60">Moisture: {l.moisture}</li>}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link href={`/marketplace/${l.id}`} className="inline-flex items-center justify-center gap-1 rounded-lg border border-leaf px-3 py-2 text-sm font-semibold text-leaf transition-colors hover:bg-leaf/5">
            Details
          </Link>
          <Link href={`/buyers/post-requirement${crop ? `?commodity=${crop.slug}` : ""}`} className="inline-flex items-center justify-center gap-1 rounded-lg bg-leaf px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-leaf-600">
            Request quote <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
