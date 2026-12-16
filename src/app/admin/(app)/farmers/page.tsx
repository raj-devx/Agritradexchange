import { connection } from "next/server";
import { MediaGallery, MediaCount } from "@/components/media-gallery";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { FARMER_STATUS_PIPELINE } from "@/lib/status";
import { updateFarmerStatus, deleteFarmer, setLotPrice } from "@/app/admin/actions";
import { PriceCell } from "@/components/admin/price-cell";
import { DeleteButton } from "@/components/admin/delete-button";
import { StatusSelect } from "@/components/admin/status-select";
import { AdminSearchFilter } from "@/components/admin/search-filter";
import {
  AdminPageTitle,
  TableWrap,
  Th,
  Td,
  Badge,
  EmptyState,
  formatDate,
} from "@/components/admin/ui";

export const instant = false;

export default async function AdminFarmersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  await connection();
  const { q, status, page } = await searchParams;

  const where: Prisma.FarmerRegistrationWhereInput = {};

  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: "insensitive" } },
      { mobile: { contains: q, mode: "insensitive" } },
      { cropName: { contains: q, mode: "insensitive" } },
      { registrationNo: { contains: q, mode: "insensitive" } },
      { memberId: { contains: q, mode: "insensitive" } },
      { village: { contains: q, mode: "insensitive" } },
      { district: { contains: q, mode: "insensitive" } },
    ];
  }

  if (status) {
    where.status = status;
  }

  const total = await prisma.farmerRegistration.count({ where: where });
  const info = pageInfo(page, total);
  const farmers = await prisma.farmerRegistration.findMany({
    skip: info.skip,
    take: info.pageSize,
    where,
    orderBy: { createdAt: "desc" },
    include: {
      inspection: true,
      media: { select: { id: true, url: true, kind: true, contentType: true }, orderBy: { createdAt: "asc" } },
    },
  });

  return (
    <>
      <AdminPageTitle
        title="Farmers & Supply"
        description="Registered produce lots. A registration is not a purchase — move each lot through the pipeline."
        count={total}
      />

      <AdminSearchFilter
        statuses={FARMER_STATUS_PIPELINE}
        searchPlaceholder="Search by name, mobile, crop, village…"
      />

      {farmers.length === 0 ? (
        <EmptyState
          title="No produce registered yet"
          hint="Submissions from the public &ldquo;Register Your Produce&rdquo; form will appear here."
        />
      ) : (
        <TableWrap>
          <thead>
            <tr>
              <Th>Ref</Th>
              <Th>Farmer</Th>
              <Th>Contact</Th>
              <Th>Commodity</Th>
              <Th>Quantity</Th>
              <Th>Price ₹/kg</Th>
              <Th>Location</Th>
              <Th>Media</Th>
              <Th>Inspection</Th>
              <Th>Registered</Th>
              <Th className="min-w-[13rem]">Status</Th>
              <Th>Delete</Th>
            </tr>
          </thead>
          <tbody>
            {farmers.map((f) => (
              <tr key={f.id} className="hover:bg-cream/50">
                <Td className="font-mono text-xs text-ink/60">{f.registrationNo}{f.memberId && <span className="block font-semibold text-brand">{f.memberId}</span>}</Td>
                <Td className="font-medium text-ink">
                  {f.fullName}
                  <span className="block text-xs font-normal text-ink/40">
                    {f.preferredLanguage}
                  </span>
                </Td>
                <Td className="text-xs">{f.mobile}</Td>
                <Td>
                  {f.cropName}
                  <span className="block text-xs text-ink/40 capitalize">{f.cropCategory}</span>
                </Td>
                <Td className="whitespace-nowrap">
                  {f.expectedQuantity} {f.unit}
                </Td>
                <Td>
                  <PriceCell id={f.id} value={f.pricePerKg} action={setLotPrice} />
                </Td>
                <Td className="text-xs">
                  {f.village}, {f.district}
                  <span className="block text-ink/40">{f.state}</span>
                </Td>
                <Td>
                  {f.media.length > 0 ? (
                    <details className="group">
                      <summary className="cursor-pointer list-none rounded-md border border-leaf/30 bg-leaf/5 px-2 py-1 hover:bg-leaf/10 [&::-webkit-details-marker]:hidden">
                        <MediaCount items={f.media} />
                      </summary>
                      <div className="mt-2 w-72 rounded-xl border border-black/10 bg-white p-3">
                        <p className="mb-2 text-xs font-semibold text-ink/60">{f.cropName} · {f.fullName}</p>
                        <MediaGallery items={f.media} />
                      </div>
                    </details>
                  ) : (
                    <span className="text-xs text-ink/30">—</span>
                  )}
                </Td>
                <Td>
                  {f.inspection ? (
                    <span className="whitespace-nowrap">
                      <Badge tone="green">{f.inspection.grade}</Badge>
                      <span className="mt-0.5 block text-[11px] text-ink/40">
                        {f.inspection.assessedQty} {f.inspection.unit}
                        {f.inspection.moisture ? ` · ${f.inspection.moisture}` : ""}
                      </span>
                    </span>
                  ) : (
                    <span className="text-xs text-ink/30">—</span>
                  )}
                </Td>
                <Td className="whitespace-nowrap text-xs text-ink/50">{formatDate(f.createdAt)}</Td>
                <Td>
                  <StatusSelect
                    id={f.id}
                    value={f.status}
                    options={FARMER_STATUS_PIPELINE}
                    action={updateFarmerStatus}
                  />
                </Td>
                <Td>
                  <DeleteButton id={f.id} label={f.registrationNo} action={deleteFarmer} />
                </Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      <Pagination info={info} basePath="/admin/farmers" params={{ q, status }} noun="lots" />
    </>
  );
}
