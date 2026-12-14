import { HeroBackdrop } from "@/components/hero-backdrop";
import { Container } from "@/components/container";
import { cn } from "@/lib/cn";

/** Sunrise-field banner used at the top of app pages; the site header floats transparently over it. */
export function PageHero({
  title,
  subtitle,
  action,
  children,
  className,
  image,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  image?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-[#0d3a1d] text-white", className)}>
      <HeroBackdrop image={image} eager />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_12%_0%,rgba(255,214,120,0.5),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0b3419]/85 via-[#0b3419]/45 to-[#0b3419]/15" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b3419]/60 to-transparent" />
      <Container className="relative pb-10 pt-28 sm:pb-12 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)] sm:text-6xl">{title}</h1>
            {subtitle && <p className="mt-3 max-w-2xl text-lg text-white/90 drop-shadow">{subtitle}</p>}
          </div>
          {action}
        </div>
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </section>
  );
}
