import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/container";
import { Pagination } from "@/components/pagination";
import { pageInfo } from "@/lib/pagination";
import { RequirementsContent } from "@/components/requirements-content";

export const metadata: Metadata = {
  title: "Buyer Requirements",
  description:
    "Live buyer procurement requirements on AgriTradeXchange. Farmers can browse what buyers need and register their produce to fulfil demand.",
};

export const instant = false;

export default async function RequirementsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const where = { status: { not: "Closed" } };
  const total = await prisma.buyerRequirement.count({ where });
  const info = pageInfo(page, total, 12);
  const rows = await prisma.buyerRequirement.findMany({
    where,
    skip: info.skip,
    take: info.pageSize,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      commodity: true,
      requiredQuantity: true,
      unit: true,
      grade: true,
      deliveryLocation: true,
      packaging: true,
      status: true,
      sampleRequired: true,
      createdAt: true,
    },
  });

  const requirements = rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  return (
    <>
      <RequirementsContent requirements={requirements} />
      <Container className="pb-16">
        <Pagination info={info} basePath="/requirements" noun="requirements" />
      </Container>
    </>
  );
}
