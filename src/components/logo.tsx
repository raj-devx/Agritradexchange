import Link from "next/link";
import { cn } from "@/lib/cn";

type Tone = "brand" | "light";

/** Official AgriTradeXchange logo: wordmark plus the rising trade arrow (layers so the arrow can animate). */
export function LogoMark({
  tone = "brand",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  return (
    <span className={cn("lg-logo w-[138px] shrink-0 sm:w-[172px]", className)} aria-hidden="true">
      {/* eslint-disable @next/next/no-img-element */}
      <img className="lg-arrow" src="/img/logo/arrow.webp" alt="" width={900} height={376} />
      <img
        className="lg-text"
        src={tone === "light" ? "/img/logo/text-light.webp" : "/img/logo/text-brand.webp"}
        alt=""
        width={900}
        height={376}
      />
      {/* eslint-enable @next/next/no-img-element */}
    </span>
  );
}

export function Logo({
  tone = "brand",
  className,
  href = "/",
  onClick,
}: {
  tone?: Tone;
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="AgriTradeXchange home"
      className={cn("lg inline-flex items-center", className)}
    >
      <LogoMark tone={tone} />
    </Link>
  );
}
