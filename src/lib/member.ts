import "server-only";
import { prisma } from "@/lib/prisma";

export type MemberRole = "farmer" | "buyer";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous 0/O/1/I

function newCode(role: MemberRole): string {
  let out = "";
  for (let i = 0; i < 8; i++) out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  return `ATX-${role === "farmer" ? "F" : "B"}-${out}`;
}

/**
 * The one permanent platform ID for a farmer/buyer (identified by role + mobile). Created the first time
 * they register/order and returned unchanged every time after, so the same number follows the user through
 * every listing, requirement, order, receipt and support conversation.
 */
export async function getOrCreateMemberId(role: MemberRole, mobile: string): Promise<string> {
  const existing = await prisma.member.findUnique({ where: { role_mobile: { role, mobile } }, select: { memberId: true } });
  if (existing) return existing.memberId;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const m = await prisma.member.create({ data: { role, mobile, memberId: newCode(role) }, select: { memberId: true } });
      return m.memberId;
    } catch {
      // unique collision on (role, mobile) from a concurrent request, or on memberId: re-read, else retry
      const again = await prisma.member.findUnique({ where: { role_mobile: { role, mobile } }, select: { memberId: true } });
      if (again) return again.memberId;
    }
  }
  throw new Error("Could not allocate a member ID");
}

/** Look up an existing ID without creating one (for dashboards of users who have not registered yet). */
export async function findMemberId(role: MemberRole, mobile: string): Promise<string | null> {
  const m = await prisma.member.findUnique({ where: { role_mobile: { role, mobile } }, select: { memberId: true } });
  return m?.memberId ?? null;
}
