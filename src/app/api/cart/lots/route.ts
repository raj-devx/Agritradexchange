import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { toKg } from "@/lib/units";

/** Public, anonymised lot facts needed to render a cart (no farmer identity). */
export async function GET(req: Request) {
  const ids = (new URL(req.url).searchParams.get("ids") ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 50);
  if (ids.length === 0) return NextResponse.json({ lots: [] });
  const rows = await prisma.farmerRegistration.findMany({
    where: { id: { in: ids }, status: { in: [...MARKETPLACE_STATUSES] } },
    select: { id: true, cropName: true, cropCategory: true, district: true, state: true, expectedQuantity: true, unit: true, pricePerKg: true },
  });
  return NextResponse.json({
    lots: rows.map((r) => ({
      id: r.id,
      cropName: r.cropName,
      cropCategory: r.cropCategory,
      location: `${r.district}, ${r.state}`,
      availableKg: Math.round(toKg(r.expectedQuantity, r.unit)),
      pricePerKg: r.pricePerKg,
    })),
  });
}
