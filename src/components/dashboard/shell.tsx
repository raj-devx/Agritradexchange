import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { LogOut } from "lucide-react";
import { Container } from "@/components/container";
import { cn } from "@/lib/cn";

export type NavItem = { label: string; href: string; icon: LucideIcon };

export function DashboardShell({
  nav,
  title,
  subtitle,
  action,
  logout,
  children,
}: {
  nav: NavItem[];
  title: string;
  subtitle: string;
  action: { label: string; href: string };
  logout: () => void | Promise<void>;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <Container className="grid gap-6 py-8 lg:grid-cols-[14rem_1fr]">
        <aside>
          <nav aria-label="Dashboard" className="no-scrollbar flex gap-2 overflow-x-auto lg:sticky lg:top-24 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:rounded-2xl lg:bg-white lg:p-3 lg:shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] lg:ring-1 lg:ring-black/5">
            {nav.map((n, i) => (
              <Link
                key={n.label}
                href={n.href}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                  i === 0 ? "bg-[#14732b] text-white shadow-md" : "bg-white text-ink/80 ring-1 ring-black/5 hover:text-leaf lg:bg-transparent lg:ring-0 lg:hover:bg-leaf/10",
                )}
              >
                <n.icon className="size-[18px]" /> {n.label}
              </Link>
            ))}
            <form action={logout} className="lg:mt-1 lg:border-t lg:border-black/5 lg:pt-2">
              <button className="flex w-full shrink-0 items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink/70 ring-1 ring-black/5 transition-colors hover:text-red-600 lg:bg-transparent lg:ring-0 lg:hover:bg-red-50">
                <LogOut className="size-[18px]" /> Logout
              </button>
            </form>
          </nav>
        </aside>

        <main id="top" className="min-w-0 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h1>
              <p className="mt-1.5 text-base text-ink/70">{subtitle}</p>
            </div>
            <Link href={action.href} className="rounded-xl bg-[#14732b] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#0f5c22]">
              {action.label}
            </Link>
          </div>
          {children}
        </main>
      </Container>
    </div>
  );
}

const TONES = {
  green: "bg-[#dff0df] text-[#14732b]",
  blue: "bg-sky-100 text-sky-700",
  amber: "bg-amber-100 text-amber-700",
  yellow: "bg-yellow-100 text-yellow-700",
} as const;

export function StatCard({
  icon: Icon,
  tone,
  value,
  label,
  note,
  noteTone = "green",
}: {
  icon: LucideIcon;
  tone: keyof typeof TONES;
  value: string;
  label: string;
  note?: string;
  noteTone?: "green" | "orange" | "muted";
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
      <div className="flex items-center gap-3">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", TONES[tone])}>
          <Icon className="size-[18px]" />
        </span>
        <p className="text-2xl font-extrabold text-ink">{value}</p>
      </div>
      <p className="mt-3 text-sm text-ink/70">{label}</p>
      {note && <p className={cn("mt-0.5 text-sm font-semibold", noteTone === "green" ? "text-[#14732b]" : noteTone === "orange" ? "text-orange-600" : "text-ink/50")}>{note}</p>}
    </div>
  );
}

export function Panel({ title, id, action, children, className }: { title: string; id?: string; action?: { label: string; href: string }; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-24 rounded-2xl bg-white p-5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-ink">{title}</h2>
        {action && (
          <Link href={action.href} className="text-sm font-bold text-[#14732b] hover:underline">
            {action.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

const PILL = {
  pending: "bg-orange-100 text-orange-700",
  done: "bg-[#dff0df] text-[#14732b]",
  info: "bg-sky-100 text-sky-700",
  muted: "bg-gray-100 text-gray-600",
} as const;

export function StatusPill({ tone, children }: { tone: keyof typeof PILL; children: React.ReactNode }) {
  return <span className={cn("inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-bold", PILL[tone])}>{children}</span>;
}

/** Last `n` calendar months (oldest first) with a sum per month. */
export function monthlySeries<T>(rows: T[], dateOf: (r: T) => Date, valueOf: (r: T) => number, n = 6) {
  const now = new Date();
  const buckets = Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (n - 1 - i), 1));
    return { key: `${d.getUTCFullYear()}-${d.getUTCMonth()}`, label: d.toLocaleString("en-IN", { month: "short", timeZone: "UTC" }), value: 0 };
  });
  for (const r of rows) {
    const d = dateOf(r);
    const b = buckets.find((x) => x.key === `${d.getUTCFullYear()}-${d.getUTCMonth()}`);
    if (b) b.value += valueOf(r);
  }
  return buckets;
}
