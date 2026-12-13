import Link from "next/link";
import { BadgeCheck, MapPin } from "lucide-react";
import { CropPhoto } from "@/components/crop-photo";
import { AddToCartButton } from "@/components/add-to-cart";
import { FavoriteButton } from "@/components/favorite-button";
import { toKg } from "@/lib/units";
import { formatPerKg } from "@/lib/price-match";
import { matchCrop, type Listing } from "@/lib/marketplace";

export function MarketplaceCard({ listing: l, perKg }: { listing: Listing; perKg?: number | null }) {
  const crop = matchCrop(l.cropName, l.cropCategory);
  const kg = Math.round(toKg(l.quantity, l.unit));
  return (
    <article className="group flex flex-col rounded-2xl bg-white p-2.5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_-12px_rgba(20,60,30,0.4)]">
      <Link href={`/marketplace/${l.id}`} className="relative block overflow-hidden rounded-xl">
        <CropPhoto slug={crop?.slug} categoryKey={l.cropCategory} cropName={l.cropName} className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-leaf-600 shadow-sm backdrop-blur">
          <BadgeCheck className="size-3.5" /> Verified Seller
        </span>
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3.5 [&>button]:mt-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold leading-snug text-ink">{l.cropName}</h3>
          <FavoriteButton id={l.id} className="-mt-0.5 shrink-0 [&_svg]:size-[18px]" />
        </div>
        {l.pricePerKg != null ? (
          <p className="mt-1 text-lg font-extrabold text-leaf">
            {formatPerKg(l.pricePerKg)} <span className="text-sm font-semibold text-ink/70">/ kg</span>
          </p>
        ) : (
          <p className="mt-1 text-sm font-semibold text-ink/60">
            Price on request
            {perKg != null && <span className="block text-xs font-normal text-ink/45">Mandi avg ~{formatPerKg(perKg)}/kg</span>}
          </p>
        )}
        <p className="mt-1.5 text-sm text-ink/70">{kg.toLocaleString("en-IN")} kg available</p>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/70">
          <MapPin className="size-3.5 text-ink/50" /> {l.district}, {l.state}
        </p>
        <AddToCartButton id={l.id} maxKg={kg} className="mt-auto w-full py-3" />
      </div>
    </article>
  );
}
