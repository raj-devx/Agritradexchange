import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, Package, ClipboardCheck, LineChart as LineIcon, LifeBuoy, Sprout, Scale, ListChecks, Wallet, MapPin, Calendar, FileText } from "lucide-react";
import { getSession } from "@/lib/user-auth";
import { prisma } from "@/lib/prisma";
import { findMemberId } from "@/lib/member";
import { LineChart } from "@/components/line-chart";
import { DashboardShell, Panel, StatCard, StatusPill, monthlySeries } from "@/components/dashboard/shell";
import { farmerLogout } from "@/app/(public)/farmer/actions";
import { toKg } from "@/lib/units";

export const metadata: Metadata = { title: "Farmer Dashboard" };
export const instant = false;

const nf = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 1 });

const DONE = new Set(["Payment processed"]);
const tone = (s: string) => (DONE.has(s) ? "done" : s === "Registration submitted" ? "pending" : "info") as "done" | "pending" | "info";

export default async function FarmerDashboardPage() {
  const session = await getSession("farmer");
  if (!session) redirect("/farmer/login");

  const registrations = await prisma.farmerRegistration.findMany({
    where: { mobile: session.mobile },
    orderBy: { createdAt: "desc" },
    include: { inspection: true },
  });

  const memberId = registrations[0]?.memberId ?? (await findMemberId("farmer", session.mobile));
  const firstName = registrations[0]?.fullName.split(" ")[0];
  const totalKg = registrations.reduce((a, r) => a + toKg(r.expectedQuantity, r.unit), 0);
  const active = registrations.filter((r) => !DONE.has(r.status)).length;
  const inspected = registrations.filter((r) => r.inspection).length;
  const paid = registrations.filter((r) => DONE.has(r.status)).length;
  const series = monthlySeries(registrations, (r) => r.createdAt, (r) => toKg(r.expectedQuantity, r.unit) / 100);
  const recent = registrations.slice(0, 4);

  return (
    <DashboardShell
      title="Farmer Dashboard"
      subtitle={`Welcome back${firstName ? `, ${firstName}` : ""}! · ${memberId ? `Farmer ID ${memberId} · ` : ""}+91 ${session.mobile}`}
      action={{ label: "List New Produce", href: "/register/farmer" }}
      logout={farmerLogout}
      nav={[
        { label: "Dashboard", href: "#top", icon: LayoutDashboard },
        { label: "My Listings", href: "#listings", icon: Package },
        { label: "Quality Reports", href: "#listings", icon: ClipboardCheck },
        { label: "Market Prices", href: "/market-insights", icon: LineIcon },
        { label: "Support", href: "/contact", icon: LifeBuoy },
      ]}
    >
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard icon={Scale} tone="green" value={`${nf(totalKg / 100)} q`} label="Total Quantity Listed" note={`${registrations.length} registration${registrations.length === 1 ? "" : "s"}`} />
        <StatCard icon={ListChecks} tone="blue" value={String(active)} label="Active Listings" />
        <StatCard icon={ClipboardCheck} tone="amber" value={String(inspected)} label="Quality Assessed" note={`${registrations.length - inspected} pending`} noteTone="orange" />
        <StatCard icon={Wallet} tone="yellow" value={String(paid)} label="Payments Processed" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Panel title="Listings Overview">
          <p className="-mt-3 mb-2 text-xs text-ink/55">Quantity registered per month (quintal)</p>
          <LineChart points={series.map((b) => ({ label: b.label, value: b.value }))} format={(n) => `${n.toFixed(0)} q`} title="Quantity registered" />
        </Panel>
        <Panel title="Recent Listings" action={{ label: "View All", href: "#listings" }}>
          {recent.length === 0 ? (
            <p className="text-sm text-ink/60">Nothing yet.</p>
          ) : (
            <ul className="divide-y divide-black/5">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3.5 text-sm">
                  <span className="font-medium text-ink">{r.cropName} – {r.expectedQuantity} {r.unit}</span>
                  <StatusPill tone={tone(r.status)}>{DONE.has(r.status) ? "Completed" : r.status === "Registration submitted" ? "Pending" : "In progress"}</StatusPill>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <Panel title="My Listings" id="listings">
        {registrations.length === 0 ? (
          <div className="py-8 text-center">
            <Sprout className="mx-auto size-10 text-leaf/40" />
            <p className="mt-3 font-medium text-ink/70">No registrations yet</p>
            <p className="mt-1 text-sm text-ink/60">
              <Link href="/register/farmer" className="font-semibold text-leaf underline">Register your produce</Link> to get started.
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {registrations.map((r) => (
              <li key={r.id} className="rounded-xl border border-black/10 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-ink/50">{r.registrationNo}</p>
                    <h3 className="mt-0.5 text-lg font-bold text-ink">{r.cropName}</h3>
                  </div>
                  <StatusPill tone={tone(r.status)}>{r.status}</StatusPill>
                </div>
                <div className="mt-3 grid gap-2 text-sm text-ink/75 sm:grid-cols-3">
                  <span className="flex items-center gap-1.5"><Package className="size-4 text-ink/50" /> {r.expectedQuantity} {r.unit}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="size-4 text-ink/50" /> {r.village}, {r.district}</span>
                  {r.harvestDate && <span className="flex items-center gap-1.5"><Calendar className="size-4 text-ink/50" /> {r.harvestDate}</span>}
                </div>
                {r.inspection && (
                  <p className="mt-3 rounded-lg bg-[#eef7ee] px-3 py-2 text-xs text-ink/75">
                    <b className="text-ink">Inspection:</b> {r.inspection.grade} · {r.inspection.assessedQty} {r.inspection.unit}
                    {r.inspection.moisture && ` · Moisture: ${r.inspection.moisture}`}
                  </p>
                )}
                <a href={`/api/receipt/farmer/${r.id}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#14732b] hover:underline">
                  <FileText className="size-3.5" /> Download Receipt
                </a>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </DashboardShell>
  );
}
