import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { CROPS } from "@/lib/crop-index";
import { savePriceEntry, deletePriceEntry } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { AdminPageTitle, TableWrap, Th, Td, Badge, EmptyState, Card } from "@/components/admin/ui";

export const instant = false;

const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
const input =
  "w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-ink outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25";

export default async function AdminPricesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; commodity?: string; saved?: string; error?: string }>;
}) {
  await connection();
  const { page, commodity, saved, error } = await searchParams;
  const where = commodity ? { commodity } : {};
  const total = await prisma.priceEntry.count({ where });
  const info = pageInfo(page, total);
  const rows = await prisma.priceEntry.findMany({
    where,
    orderBy: [{ priceDate: "desc" }, { commodity: "asc" }],
    skip: info.skip,
    take: info.pageSize,
  });
  const today = fmtDate(new Date());

  return (
    <>
      <AdminPageTitle
        title="Mandi Prices"
        description="Daily Rs/quintal prices that power the public Market Insights page. Entries come from the daily Agmarknet import (when configured) or from this form."
        count={total}
      />

      {saved && <p className="mb-4 rounded-lg bg-leaf/10 px-4 py-2 text-sm text-leaf-600">Price saved.</p>}
      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}

      <Card title="Add or update a price">
        <form action={savePriceEntry} className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-ink/60">
            Commodity
            <select name="commodity" required defaultValue="" className={`${input} mt-1`}>
              <option value="" disabled>Select…</option>
              {CROPS.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-ink/60">
            Market (mandi)
            <input name="market" required placeholder="e.g. Rajkot" className={`${input} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-ink/60">
            State
            <input name="state" required placeholder="e.g. Gujarat" className={`${input} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-ink/60">
            Date
            <input name="priceDate" type="date" required defaultValue={today} max={today} className={`${input} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-ink/60">
            Min ₹/quintal
            <input name="minPrice" type="number" step="any" min="1" required className={`${input} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-ink/60">
            Modal ₹/quintal
            <input name="modalPrice" type="number" step="any" min="1" required className={`${input} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-ink/60">
            Max ₹/quintal
            <input name="maxPrice" type="number" step="any" min="1" required className={`${input} mt-1`} />
          </label>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-lg bg-leaf px-4 py-2 text-sm font-semibold text-white hover:bg-leaf-600">
              Save price
            </button>
          </div>
        </form>
      </Card>

      <form className="my-4 flex flex-wrap items-center gap-2">
        <select name="commodity" defaultValue={commodity ?? ""} className={`${input} max-w-56`}>
          <option value="">All commodities</option>
          {CROPS.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
        </select>
        <button className="rounded-lg border border-black/15 bg-white px-3 py-2 text-sm font-medium hover:bg-cream">Filter</button>
      </form>

      {rows.length === 0 ? (
        <EmptyState title="No prices yet" hint="Add a price above, or configure the daily Agmarknet import (DATA_GOV_API_KEY and CRON_SECRET)." />
      ) : (
        <TableWrap>
          <thead>
            <tr>
              <Th>Date</Th><Th>Commodity</Th><Th>Market</Th><Th>Min</Th><Th>Modal</Th><Th>Max</Th><Th>Source</Th><Th>Delete</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-cream/50">
                <Td className="whitespace-nowrap text-xs text-ink/60">{fmtDate(r.priceDate)}</Td>
                <Td className="font-medium text-ink">{r.commodity}</Td>
                <Td className="text-xs">{r.market}<span className="block text-ink/40">{r.state}</span></Td>
                <Td>₹{r.minPrice.toLocaleString("en-IN")}</Td>
                <Td className="font-semibold">₹{r.modalPrice.toLocaleString("en-IN")}</Td>
                <Td>₹{r.maxPrice.toLocaleString("en-IN")}</Td>
                <Td><Badge tone={r.source === "agmarknet" ? "green" : "gold"}>{r.source}</Badge></Td>
                <Td><DeleteButton id={r.id} label="this price" action={deletePriceEntry} /></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Pagination info={info} basePath="/admin/prices" params={{ commodity }} noun="price entries" />
    </>
  );
}
