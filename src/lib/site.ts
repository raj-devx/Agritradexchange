export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://agritradexchange.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "AgriTradeXchange";

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
