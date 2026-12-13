"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { CROPS } from "@/lib/crop-index";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  expectedToken,
  isAuthed,
  passwordMatches,
} from "@/lib/admin-auth";
import {
  FARMER_STATUS_PIPELINE,
  BUYER_STATUSES,
  REQUIREMENT_STATUSES,
  ORDER_STATUSES,
} from "@/lib/status";
import {
  notifyFarmerStatusChange,
  notifyBuyerStatusChange,
  notifyRequirementStatusChange,
} from "@/lib/notifications";

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    redirect("/admin/login?error=1");
  }
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, expectedToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
  redirect("/admin");
}

export async function logout() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

async function assertAuthed() {
  if (!(await isAuthed())) throw new Error("Unauthorized");
}

export async function updateFarmerStatus(id: string, status: string) {
  await assertAuthed();
  if (!FARMER_STATUS_PIPELINE.includes(status as never)) return;
  const farmer = await prisma.farmerRegistration.update({ where: { id }, data: { status } });
  notifyFarmerStatusChange(farmer.mobile, farmer.registrationNo, status);
  revalidatePath("/admin/farmers");
  revalidatePath("/admin");
}

/**
 * Permanently delete a farmer registration. The inspection, supply matches and
 * media rows go with it (cascade); uploaded photos/videos are also removed from
 * blob storage (best effort — a storage hiccup never blocks the delete).
 */
export async function deleteFarmer(id: string) {
  await assertAuthed();
  const media = await prisma.cropMedia.findMany({ where: { farmerId: id }, select: { url: true } });
  if (media.length > 0 && process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await del(media.map((m) => m.url));
    } catch (e) {
      console.error("[deleteFarmer] blob cleanup failed", e);
    }
  }
  await prisma.farmerRegistration.deleteMany({ where: { id } });
  revalidatePath("/admin/farmers");
  revalidatePath("/admin");
  revalidatePath("/admin/matching");
  revalidatePath("/agent");
}

export async function updateBuyerStatus(id: string, status: string) {
  await assertAuthed();
  if (!BUYER_STATUSES.includes(status as never)) return;
  const buyer = await prisma.buyerRegistration.update({ where: { id }, data: { status } });
  notifyBuyerStatusChange(buyer.mobile, buyer.buyerNo, status);
  revalidatePath("/admin/buyers");
  revalidatePath("/admin");
}

export async function updateRequirementStatus(id: string, status: string) {
  await assertAuthed();
  if (!REQUIREMENT_STATUSES.includes(status as never)) return;
  const req = await prisma.buyerRequirement.update({ where: { id }, data: { status } });
  notifyRequirementStatusChange(req.mobile, req.requirementNo, status);
  revalidatePath("/admin/requirements");
  revalidatePath("/admin");
}

const UNITS = ["kg", "quintal", "tonne"];

/** Allocate (or re-allocate) a farmer supply lot to a buyer requirement. */
export async function allocateSupply(formData: FormData) {
  await assertAuthed();
  const requirementId = String(formData.get("requirementId") ?? "");
  const farmerId = String(formData.get("farmerId") ?? "");
  const allocatedQty = Number(formData.get("allocatedQty"));
  const unit = String(formData.get("unit") ?? "");
  if (!requirementId || !farmerId || !(allocatedQty > 0) || !UNITS.includes(unit)) {
    return;
  }

  await prisma.supplyMatch.upsert({
    where: { requirementId_farmerId: { requirementId, farmerId } },
    update: { allocatedQty, unit, status: "Proposed" },
    create: { requirementId, farmerId, allocatedQty, unit, status: "Proposed" },
  });

  // Advance the requirement once sourcing begins.
  await prisma.buyerRequirement.updateMany({
    where: { id: requirementId, status: { in: ["Submitted", "Under review"] } },
    data: { status: "Matching supply" },
  });

  revalidatePath(`/admin/matching/${requirementId}`);
  revalidatePath("/admin/matching");
  revalidatePath("/admin");
}

export async function confirmMatch(formData: FormData) {
  await assertAuthed();
  const matchId = String(formData.get("matchId") ?? "");
  if (!matchId) return;
  const match = await prisma.supplyMatch.update({
    where: { id: matchId },
    data: { status: "Confirmed" },
  });
  revalidatePath(`/admin/matching/${match.requirementId}`);
  revalidatePath("/admin/matching");
}

export async function removeMatch(formData: FormData) {
  await assertAuthed();
  const matchId = String(formData.get("matchId") ?? "");
  if (!matchId) return;
  const match = await prisma.supplyMatch.delete({ where: { id: matchId } });
  revalidatePath(`/admin/matching/${match.requirementId}`);
  revalidatePath("/admin/matching");
}

const priceSchema = z
  .object({
    commodity: z.string().refine((c) => CROPS.some((x) => x.name === c), "Unknown commodity"),
    market: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(60),
    minPrice: z.coerce.number().positive(),
    maxPrice: z.coerce.number().positive(),
    modalPrice: z.coerce.number().positive(),
    priceDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .refine((d) => d.minPrice <= d.modalPrice && d.modalPrice <= d.maxPrice, "Min ≤ modal ≤ max is required");

/** Add or overwrite one price observation (Rs/quintal) for a commodity + market + day. */
export async function savePriceEntry(formData: FormData) {
  await assertAuthed();
  const parsed = priceSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    redirect(`/admin/prices?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid entry")}`);
  }
  const d = parsed.data;
  const priceDate = new Date(`${d.priceDate}T00:00:00.000Z`);
  if (priceDate.getTime() > Date.now() + 86_400_000) redirect("/admin/prices?error=Date%20is%20in%20the%20future");
  await prisma.priceEntry.upsert({
    where: { commodity_market_priceDate: { commodity: d.commodity, market: d.market, priceDate } },
    create: { commodity: d.commodity, market: d.market, state: d.state, minPrice: d.minPrice, maxPrice: d.maxPrice, modalPrice: d.modalPrice, priceDate, source: "manual" },
    update: { state: d.state, minPrice: d.minPrice, maxPrice: d.maxPrice, modalPrice: d.modalPrice, source: "manual" },
  });
  revalidatePath("/admin/prices");
  revalidatePath("/market-insights");
  redirect("/admin/prices?saved=1");
}

export async function deletePriceEntry(id: string) {
  await assertAuthed();
  await prisma.priceEntry.deleteMany({ where: { id } });
  revalidatePath("/admin/prices");
  revalidatePath("/market-insights");
}

/** Set (or clear, with an empty value) the marketplace asking price per kg for a lot. */
export async function setLotPrice(id: string, value: string) {
  await assertAuthed();
  const trimmed = value.trim();
  let price: number | null = null;
  if (trimmed !== "") {
    price = Number(trimmed);
    if (!Number.isFinite(price) || price <= 0 || price > 1_000_000) return { ok: false as const, error: "Enter a price between 0 and 10,00,000" };
  }
  await prisma.farmerRegistration.update({ where: { id }, data: { pricePerKg: price } });
  revalidatePath("/admin/farmers");
  revalidatePath("/marketplace");
  revalidatePath(`/marketplace/${id}`);
  return { ok: true as const };
}

export async function updateOrderStatus(id: string, status: string) {
  await assertAuthed();
  if (!ORDER_STATUSES.includes(status as never)) return;
  await prisma.order.update({ where: { id }, data: { status } });
  revalidatePath("/admin/orders");
}
