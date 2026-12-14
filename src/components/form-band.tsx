import { HeroBackdrop } from "@/components/hero-backdrop";
import { Container } from "@/components/container";

/** Photo-backed band that holds a form in a frosted-glass card. */
export function FormBand({
  image,
  children,
  id,
  className = "",
  width = "max-w-3xl",
}: {
  image: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
  width?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden py-14 sm:py-20 ${className}`}>
      <HeroBackdrop image={image} />
      <Container className={`relative ${width}`}>
        <div className="rounded-3xl border border-white/40 bg-white/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10">
          {children}
        </div>
      </Container>
    </section>
  );
}
