/**
 * Photographic backdrop for hero sections (Wikimedia Commons photos, see public/img/photos/CREDITS.md).
 * Without `image` it is a soft-focus green farmland tint; with `image` the photo is shown sharp
 * under a dark scrim so headings stay readable.
 */
export function HeroBackdrop({ image, eager = false }: { image?: string; eager?: boolean }) {
  if (image) {
    return (
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a0c]/80 via-[#0a1a0c]/45 to-[#0a1a0c]/15" />
        <div className="absolute inset-0 bg-black/50 lg:hidden" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent" />
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/photos/hero-bg.webp" alt="" {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} decoding="async" className="absolute inset-0 size-full scale-110 object-cover blur-[3px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f2c75c]/55 via-[#3f8f3b]/60 to-[#0d3a1d]/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_20%_0%,rgba(255,220,130,0.55),transparent_70%)]" />
    </div>
  );
}
