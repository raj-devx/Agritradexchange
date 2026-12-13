import "server-only";
import { cookies } from "next/headers";
import { signSession, verifySession } from "@/lib/session-token";

type Role = "farmer" | "buyer";

const COOKIE: Record<Role, string> = { farmer: "atx_farmer", buyer: "atx_buyer" };
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export async function createSession(mobile: string, role: Role): Promise<void> {
  const token = await signSession(role, mobile, MAX_AGE);
  const jar = await cookies();
  jar.set(COOKIE[role], token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function getSession(role: Role): Promise<{ mobile: string } | null> {
  const jar = await cookies();
  const mobile = await verifySession(jar.get(COOKIE[role])?.value, role);
  return mobile ? { mobile } : null;
}

export async function destroySession(role: Role): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE[role]);
}

export const FARMER_COOKIE = COOKIE.farmer;
export const BUYER_COOKIE = COOKIE.buyer;
