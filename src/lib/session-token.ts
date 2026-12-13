// Signed session tokens (HMAC-SHA256) usable from both Node routes and the Edge middleware.
// Token: `${role}:${mobile}:${expiresAtSeconds}:${hexSignature}`

export type SessionRole = "farmer" | "buyer";

const enc = new TextEncoder();

function secret(): string {
  const s = process.env.SESSION_SECRET || process.env.DATABASE_URL || process.env.ADMIN_PASSWORD;
  if (!s) throw new Error("SESSION_SECRET (or DATABASE_URL) must be set to sign sessions");
  return s;
}

async function hmacHex(data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", enc.encode(`atx-session:${secret()}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function signSession(role: SessionRole, mobile: string, ttlSeconds: number): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const body = `${role}:${mobile}:${exp}`;
  return `${body}:${await hmacHex(body)}`;
}

/** Returns the mobile number when the token is authentic, unexpired and for `role`; otherwise null. */
export async function verifySession(token: string | undefined, role: SessionRole): Promise<string | null> {
  if (!token) return null;
  const parts = token.split(":");
  if (parts.length !== 4) return null;
  const [r, mobile, exp, sig] = parts;
  if (r !== role || !/^[6-9]\d{9}$/.test(mobile) || !/^\d+$/.test(exp)) return null;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return null;
  const expected = await hmacHex(`${r}:${mobile}:${exp}`);
  return safeEqual(expected, sig) ? mobile : null;
}
