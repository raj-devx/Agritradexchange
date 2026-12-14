import { Container } from "@/components/container";
import { Aurora } from "@/components/aurora";

export function PageHeader({ eyebrow, title, subtitle, image }: { eyebrow?: string; title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#0d3a1d] text-white">
      <Aurora image={image} eager />
      <Container className="relative z-[1] pb-14 pt-28 sm:pb-20 sm:pt-36">
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
            <span className="size-1.5 rounded-full bg-[#ffd166]" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.4)] sm:text-5xl md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.65)]">{subtitle}</p>}
      </Container>
    </section>
  );
}
