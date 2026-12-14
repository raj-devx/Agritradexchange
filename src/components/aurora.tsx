import { cn } from "@/lib/cn";
import { HeroBackdrop } from "@/components/hero-backdrop";

/** Photographic backdrop for dark hero / CTA sections (kept under its old name for existing call sites). */
export function Aurora({ className, image, eager }: { className?: string; grid?: boolean; image?: string; eager?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <HeroBackdrop image={image} eager={eager} />
      {!image && <div className="absolute inset-0 bg-gradient-to-r from-[#0b3419]/80 via-[#0b3419]/45 to-[#0b3419]/20" />}
    </div>
  );
}
