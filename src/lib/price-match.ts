export type PriceLike = { commodity: string; avgModal: number };

const norm = (s: string) => s.toLowerCase().replace(/\s*\(.*?\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/** Latest network-average mandi price converted to ₹/kg for a crop name, or null when we hold no data. */
export function pricePerKg(cropName: string, prices: PriceLike[]): number | null {
  const n = norm(cropName);
  if (!n) return null;
  const hit = prices.find((p) => norm(p.commodity) === n) ?? prices.find((p) => norm(p.commodity).includes(n) || n.includes(norm(p.commodity)));
  return hit ? hit.avgModal / 100 : null; // prices are per quintal (100 kg)
}

export function formatPerKg(v: number): string {
  return "₹" + (v >= 100 ? Math.round(v) : v.toFixed(v >= 10 ? 0 : 1)).toLocaleString("en-IN");
}

/** Least-squares trend projection of the next `days` values, with a ± band from residual spread. Indicative only. */
export function projectTrend(values: number[], days = 7): { next: number[]; low: number; high: number } | null {
  const v = values.slice(-21);
  const n = v.length;
  if (n < 5) return null;
  const xs = v.map((_, i) => i);
  const mx = (n - 1) / 2;
  const my = v.reduce((a, b) => a + b, 0) / n;
  let num = 0, den = 0;
  for (let i = 0; i < n; i++) { num += (xs[i] - mx) * (v[i] - my); den += (xs[i] - mx) ** 2; }
  const slope = den ? num / den : 0;
  const icpt = my - slope * mx;
  const resid = v.map((y, i) => y - (icpt + slope * i));
  const sd = Math.sqrt(resid.reduce((a, b) => a + b * b, 0) / Math.max(1, n - 2));
  const next = Array.from({ length: days }, (_, k) => Math.max(0, icpt + slope * (n + k)));
  const mid = next[next.length - 1];
  return { next, low: Math.max(0, mid - sd), high: mid + sd };
}
