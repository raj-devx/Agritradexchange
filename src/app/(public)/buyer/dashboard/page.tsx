import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, ShoppingBag, ClipboardList, Store, LineChart as LineIcon, LifeBuoy, Building2, FileText, Package, MapPin, Calendar, CheckCircle2, FileCheck2, Hourglass } from "lucide-react";
import { findMemberId } from "@/lib/member";
import { getSession } from "@/lib/user-auth";
import { prisma } from "@/lib/prisma";
import { LineChart } from "@/components/line-chart";
import { DashboardShell, Panel, StatCard, StatusPill, monthlySeries } from "@/components/dashboard/shell";
import { buyerLogout } from "@/app/(public)/buyer/actions";
import { toKg } from "@/lib/units";

export const metadata: Metadata = { title: "Buyer Dashboard" };
export const instant = false;

const tone = (s: string) => (s === "Order confirmed" ? "done" : s === "Closed" ? "muted" : s === "Submitted" ? "pending" : "info") as "done" | "muted" | "pending" | "info";

export default async function BuyerDashboardPage() {
  const session = await getSession("buyer");
  if (!session) redirect("/buyer/login");

  const [registration, requirements, orders] = await Promise.all([
    prisma.buyerRegistration.findFirst({ where: { mobile: session.mobile }, orderBy: { createdAt: "desc" } }),
    prisma.buyerRequirement.findMany({ where: { mobile: session.mobile }, orderBy: { createdAt: "desc" } }),
    prisma.order.findMany({ where: { mobile: session.mobile }, orderBy: { createdAt: "desc" }, take: 20, include: { items: true } }),
  ]);

  const memberId = registration?.memberId ?? requirements[0]?.memberId ?? orders[0]?.memberId ?? (await findMemberId("buyer", session.mobile));
  const open = requirements.filter((r) => r.status !== "Closed" && r.status !== "Order confirmed").length;
  const confirmed = requirements.filter((r) => r.status === "Order confirmed").length;
  const quoted = requirements.filter((r) => r.status === "Quotation shared").length;
  const series = monthlySeries(requirements, (r) => r.createdAt, (r) => toKg(r.requiredQuantity, r.unit) / 1000);
  const recent = requirements.slice(0, 4);

  return (
    <DashboardShell
      title="Buyer Dashboard"
      subtitle={`Welcome back${registration ? `, ${registration.contactPerson.split(" ")[0]}` : ""}! · ${memberId ? `Buyer ID ${memberId} · ` : ""}+91 ${session.mobile}`}
      action={{ label: "+ Post Requirement", href: "/buyers/post-requirement" }}
      logout={buyerLogout}
      nav={[
        { label: "Dashboard", href: "#top", icon: LayoutDashboard },
        { label: "My Requirements", href: "#requirements", icon: ClipboardList },
        { label: "My Orders", href: "#orders", icon: ShoppingBag },
        { label: "Marketplace", href: "/marketplace", icon: Store },
        { label: "Market Prices", href: "/market-insights", icon: LineIcon },
        { label: "Support", href: "/contact", icon: LifeBuoy },
      ]}
    >
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={ClipboardList} tone="green" value={String(requirements.length)} label="Total Requirements" />
        <StatCard icon={Hourglass} tone="blue" value={String(open)} label="Open Requirements" />
        <StatCard icon={FileCheck2} tone="amber" value={String(quoted)} label="Quotations Shared" />
        <StatCard icon={CheckCircle2} tone="yellow" value={String(confirmed)} label="Orders Confirmed" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Panel title="Requirements Overview">
          <p className="-mt-3 mb-2 text-xs text-ink/55">Quantity requested per month (tonne)</p>
          <LineChart points={series.map((b) => ({ label: b.label, value: b.value }))} format={(n) => `${n.toFixed(1)} t`} title="Quantity requested" />
        </Panel>
        <Panel title="Recent Requirements" action={{ label: "View All", href: "#requirements" }}>
          {recent.length === 0 ? (
            <p className="text-sm text-ink/60">Nothing yet.</p>
          ) : (
            <ul className="divide-y divide-black/5">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3.5 text-sm">
                  <span className="font-medium text-ink">{r.commodity} – {r.requiredQuantity} {r.unit}</span>
                  <StatusPill tone={tone(r.status)}>{r.status}</StatusPill>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {registration && (
        <Panel title="Company">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#dff0df] text-[#14732b]"><Building2 className="size-5" /></span>
              <div>
                <p className="font-bold text-ink">{registration.companyName}</p>
                <p className="text-sm text-ink/65">{registration.companyType} · {registration.buyerNo}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <StatusPill tone={registration.status === "Verified" ? "done" : "pending"}>{registration.status}</StatusPill>
              <a href={`/api/receipt/buyer/${registration.id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14732b] hover:underline">
                <FileText className="size-3.5" /> Receipt
              </a>
            </div>
          </div>
        </Panel>
      )}

      <Panel title="My Orders" id="orders">
        {orders.length === 0 ? (
          <p className="text-sm text-ink/60">No orders yet. <Link href="/marketplace" className="font-semibold text-leaf underline">Browse the marketplace</Link>.</p>
        ) : (
          <ul className="space-y-3">
            {orders.map((o) => (
              <li key={o.id} className="rounded-xl border border-black/10 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-ink/50">{o.orderNo}</p>
                    <p className="mt-0.5 text-sm text-ink/80">{o.items.map((i) => `${i.cropName} ${i.quantityKg.toLocaleString("en-IN")} kg`).join(" · ")}</p>
                  </div>
                  <div className="text-right">
                    <StatusPill tone={o.status === "Delivered" ? "done" : o.status === "Cancelled" ? "muted" : o.status === "Placed" ? "pending" : "info"}>{o.status}</StatusPill>
                    <p className="mt-1 text-sm font-bold text-ink">{o.totalAmount != null ? `₹${Math.round(o.totalAmount).toLocaleString("en-IN")}` : "Price TBD"}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title="My Requirements" id="requirements">
        {requirements.length === 0 ? (
          <div className="py-8 text-center">
            <Package className="mx-auto size-10 text-leaf/40" />
            <p className="mt-3 font-medium text-ink/70">No requirements posted yet</p>
            <p className="mt-1 text-sm text-ink/60"><Link href="/buyers/post-requirement" className="font-semibold text-leaf underline">Post a requirement</Link> to start sourcing.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {requirements.map((r) => (
              <li key={r.id} className="rounded-xl border border-black/10 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-ink/50">{r.requirementNo}</p>
                    <h3 className="mt-0.5 text-lg font-bold text-ink">{r.commodity}</h3>
                  </div>
                  <StatusPill tone={tone(r.status)}>{r.status}</StatusPill>
                </div>
                <div className="mt-3 grid gap-2 text-sm text-ink/75 sm:grid-cols-3">
                  <span className="flex items-center gap-1.5"><Package className="size-4 text-ink/50" /> {r.requiredQuantity} {r.unit} · {r.grade}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="size-4 text-ink/50" /> {r.deliveryLocation}</span>
                  {r.deliveryDeadline && <span className="flex items-center gap-1.5"><Calendar className="size-4 text-ink/50" /> {r.deliveryDeadline}</span>}
                </div>
                <a href={`/api/receipt/requirement/${r.id}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#14732b] hover:underline">
                  <FileText className="size-3.5" /> Download Receipt
                </a>
              </li>
            ))}
          </ul>
        )}
        {!registration && (
          <p className="mt-6 text-center text-sm text-ink/55">
            Haven&apos;t registered yet? <Link href="/register/buyer" className="font-semibold text-leaf underline">Register as a buyer</Link>
          </p>
        )}
      </Panel>
    </DashboardShell>
  );
}
