import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { ORDER_STATUSES } from "@/lib/status";
import { updateOrderStatus } from "@/app/admin/actions";
import { StatusSelect } from "@/components/admin/status-select";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { AdminPageTitle, TableWrap, Th, Td, EmptyState, formatDate } from "@/components/admin/ui";

export const instant = false;

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await connection();
  const { page } = await searchParams;
  const total = await prisma.order.count();
  const info = pageInfo(page, total, 15);
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    skip: info.skip,
    take: info.pageSize,
    include: { items: true },
  });

  return (
    <>
      <AdminPageTitle title="Orders" description="Marketplace order requests placed from the cart. Confirm, invoice and arrange dispatch offline; update the status here." count={total} />
      {orders.length === 0 ? (
        <EmptyState title="No orders yet" hint="Orders placed from the public cart will appear here." />
      ) : (
        <TableWrap>
          <thead>
            <tr>
              <Th>Order</Th>
              <Th>Buyer</Th>
              <Th>Items</Th>
              <Th>Total</Th>
              <Th>Delivery</Th>
              <Th>Placed</Th>
              <Th className="min-w-[10rem]">Status</Th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-cream/50">
                <Td className="font-mono text-xs text-ink/60">{o.orderNo}{o.memberId && <span className="block font-semibold text-brand">{o.memberId}</span>}</Td>
                <Td>
                  {o.buyerName}
                  {o.company && <span className="block text-xs text-ink/50">{o.company}</span>}
                  <span className="block text-xs text-ink/50">{o.mobile} · {o.email}</span>
                </Td>
                <Td className="text-xs">
                  {o.items.map((i) => (
                    <span key={i.id} className="block">
                      {i.cropName} — {i.quantityKg.toLocaleString("en-IN")} kg{i.pricePerKg != null ? ` @ ${inr(i.pricePerKg)}` : " (price TBD)"}
                    </span>
                  ))}
                </Td>
                <Td className="whitespace-nowrap font-semibold">{o.totalAmount != null ? inr(o.totalAmount) : "TBD"}</Td>
                <Td className="max-w-[14rem] text-xs text-ink/70">{o.deliveryAddress}{o.notes && <span className="mt-1 block text-ink/50">Note: {o.notes}</span>}</Td>
                <Td className="whitespace-nowrap text-xs text-ink/50">{formatDate(o.createdAt)}</Td>
                <Td>
                  <StatusSelect id={o.id} value={o.status} options={ORDER_STATUSES} action={updateOrderStatus} />
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Pagination info={info} basePath="/admin/orders" noun="orders" />
    </>
  );
}
