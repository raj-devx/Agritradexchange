import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "btn-shine inline-flex items-center justify-center gap-2 rounded-xl font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-leaf text-white shadow-[0_4px_14px_-4px_rgba(27,143,67,0.6)] hover:bg-leaf-600 hover:shadow-[0_8px_20px_-6px_rgba(27,143,67,0.65)]",
  // "gold" is kept as a variant name for existing call sites; in v2 it renders as the vivid CTA green.
  gold:
    "bg-leaf text-white shadow-[0_4px_14px_-4px_rgba(27,143,67,0.6)] hover:bg-leaf-600 hover:shadow-[0_8px_20px_-6px_rgba(27,143,67,0.65)]",
  outline:
    "border border-brand/25 text-brand hover:border-leaf hover:bg-leaf/5",
  ghost: "text-brand hover:bg-brand/5",
};

const sizes: Record<Size, string> = {
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
