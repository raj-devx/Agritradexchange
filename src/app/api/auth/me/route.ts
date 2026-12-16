import { NextResponse } from "next/server";
import { getSession } from "@/lib/user-auth";
import { findMemberId } from "@/lib/member";

/** Who is logged in (farmer and/or buyer). Used by the site header to swap Log In / Register for an account menu. */
export async function GET() {
  const accounts: { role: "farmer" | "buyer"; memberId: string | null }[] = [];
  for (const role of ["farmer", "buyer"] as const) {
    const s = await getSession(role);
    if (s) {
      let memberId: string | null = null;
      try {
        memberId = await findMemberId(role, s.mobile);
      } catch {
        /* header still works without the ID */
      }
      accounts.push({ role, memberId });
    }
  }
  return NextResponse.json({ accounts }, { headers: { "Cache-Control": "no-store" } });
}
