import { getOrCreateMemberId } from "@/lib/member";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { makeRef } from "@/lib/ref";
import { rateLimit } from "@/lib/rate-limit";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { toKg } from "@/lib/units";

const limiter = rateLimit({ name: "orders", max: 5 });

const schema = z.object({
  buyerName: z.string().trim().min(2, "Enter your name").max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120),
  deliveryAddress: z.string().trim().min(8, "Enter the full delivery address").max(400),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z.array(z.object({ id: z.string().min(1).max(40), qty: z.number().int().positive().max(10_000_000) })).min(1).max(50),
});

export async function POST(req: Request) {
  const limited = await limiter();
  if (limited) return limited;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 422 });
  }
  const d = parsed.data;

  // Merge duplicate lines, then price everything server-side — never trust client prices.
  const wanted = new Map<string, number>();
  for (const i of d.items) wanted.set(i.id, (wanted.get(i.id) ?? 0) + i.qty);

  const lots = await prisma.farmerRegistration.findMany({
    where: { id: { in: [...wanted.keys()] }, status: { in: [...MARKETPLACE_STATUSES] } },
    select: { id: true, cropName: true, district: true, state: true, expectedQuantity: true, unit: true, pricePerKg: true },
  });
  const byId = new Map(lots.map((l) => [l.id, l]));

  const lines: { lotId: string; cropName: string; location: string; quantityKg: number; pricePerKg: number | null }[] = [];
  for (const [id, qty] of wanted) {
    const lot = byId.get(id);
    if (!lot) return NextResponse.json({ ok: false, error: "A lot in your cart is no longer available. Please review your cart." }, { status: 409 });
    const availableKg = toKg(lot.expectedQuantity, lot.unit);
    if (qty > availableKg) {
      return NextResponse.json({ ok: false, error: `Only ${Math.round(availableKg).toLocaleString("en-IN")} kg of ${lot.cropName} is available.` }, { status: 409 });
    }
    lines.push({ lotId: id, cropName: lot.cropName, location: `${lot.district}, ${lot.state}`, quantityKg: qty, pricePerKg: lot.pricePerKg });
  }
  const allPriced = lines.every((l) => l.pricePerKg != null);
  const totalAmount = allPriced ? lines.reduce((a, l) => a + l.quantityKg * (l.pricePerKg as number), 0) : null;

  const orderNo = makeRef("ATX-O");
  let memberId: string;
  try {
    memberId = await getOrCreateMemberId("buyer", d.mobile);
  } catch {
    return NextResponse.json({ ok: false, error: "Could not place your order. Please retry." }, { status: 500 });
  }
  try {
    await prisma.order.create({
      data: {
        orderNo,
        memberId,
        buyerName: d.buyerName,
        company: d.company || null,
        mobile: d.mobile,
        email: d.email,
        deliveryAddress: d.deliveryAddress,
        notes: d.notes || null,
        totalAmount,
        items: { create: lines },
      },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not place your order. Please retry." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, orderNo, totalAmount, memberId });
}
