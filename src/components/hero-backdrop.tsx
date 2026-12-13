/**
 * Photographic backdrop for hero sections: soft-focus misty farmland (Wikimedia Commons, see
 * public/img/photos/CREDITS.md) tinted to the brand greens with a warm sunrise glow.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/photos/hero-bg.jpg" alt="" fetchPriority="high" decoding="async" className="absolute inset-0 size-full scale-110 object-cover blur-[3px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#f2c75c]/55 via-[#3f8f3b]/60 to-[#0d3a1d]/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_20%_0%,rgba(255,220,130,0.55),transparent_70%)]" />
    </div>
  );
}
