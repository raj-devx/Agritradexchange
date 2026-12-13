/**
 * Importer for Agmarknet daily mandi prices, published on data.gov.in
 * ("Current daily price of various commodities from various markets").
 * Needs a free API key (DATA_GOV_API_KEY). Pure parsing/aggregation lives here so
 * it can be tested without network access; the cron route does the I/O.
 */

const RESOURCE_ID = "9ef84268-d588-465a-a308-a864a43d0070";
const ENDPOINT = `https://api.data.gov.in/resource/${RESOURCE_ID}`;

/** Our canonical commodity name -> pattern matching Agmarknet's commodity strings. */
const MATCHERS: { name: string; test: RegExp }[] = [
  { name: "Wheat", test: /^wheat\b/i },
  { name: "Maize", test: /^maize\b/i },
  { name: "Barley", test: /^barley/i },
  { name: "Jowar", test: /^jowar/i },
  { name: "Bajra", test: /^bajra/i },
  { name: "Ragi", test: /^ragi/i },
  { name: "Groundnut", test: /^groundnut(?!\s*(oil|cake))/i },
  { name: "Soybean", test: /^soya?bean/i },
  { name: "Mustard Seed", test: /^mustard/i },
  { name: "Sesame Seed", test: /^sesamum|^sesame|^til\b/i },
  { name: "Sunflower Seed", test: /^sunflower/i },
  { name: "Castor Seed", test: /^castor/i },
  { name: "Linseed", test: /^linseed/i },
  { name: "Raw Cotton", test: /^cotton$/i },
  { name: "Turmeric", test: /^turmeric/i },
  { name: "Cumin", test: /^(cummin|cumin|jeera)/i },
  { name: "Coriander", test: /^(coriander|corriander)(?!.*leave)/i },
  { name: "Red Chilli", test: /^(dry\s*chilli|red\s*chilli)/i },
  { name: "Black Pepper", test: /^black\s*pepper/i },
  { name: "Cardamom", test: /^cardamom/i },
  { name: "Fennel", test: /^(fennel|saunf)/i },
  { name: "Fenugreek", test: /^(methi|fenugreek)(?!.*leave)/i },
  { name: "Chana", test: /^bengal\s*gram|^chana/i },
  { name: "Toor", test: /^(arhar|tur\b|red\s*gram)/i },
  { name: "Moong", test: /^green\s*gram|^moong/i },
  { name: "Urad", test: /^black\s*gram|^urad|^urd/i },
  { name: "Masoor", test: /^lentil|^masur/i },
  { name: "Jaggery", test: /^gur\b|^jaggery/i },
  { name: "Onion", test: /^onion(?!\s*green)/i },
  { name: "Tomato", test: /^tomato/i },
  { name: "Potato", test: /^potato/i },
  { name: "Mango", test: /^mango/i },
  { name: "Banana", test: /^banana(?!\s*-\s*green)/i },
  { name: "Apple", test: /^apple/i },
  { name: "Pomegranate", test: /^pomegranate/i },
  { name: "Grapes", test: /^grapes/i },
  { name: "Orange", test: /^orange/i },
  { name: "Green Chilli", test: /^green\s*chilli/i },
  { name: "Cauliflower", test: /^cauliflower/i },
  { name: "Okra", test: /^(bhindi|ladies\s*finger)/i },
];

export function canonicalCommodity(raw: string): string | null {
  const s = raw.trim();
  return MATCHERS.find((m) => m.test.test(s))?.name ?? null;
}

export type PriceInput = {
  commodity: string;
  market: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  priceDate: Date;
};

type Row = Record<string, unknown>;

/** "dd/mm/yyyy" -> UTC midnight Date, or null. */
export function parseArrivalDate(s: unknown): Date | null {
  const raw = String(s ?? "").trim();
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(raw);
  const m = iso ? [raw, iso[3], iso[2], iso[1]] : /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/.exec(raw);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  return Number.isNaN(d.getTime()) || d.getUTCDate() !== +m[1] ? null : d;
}

const num = (v: unknown): number => {
  const n = Number(String(v ?? "").replace(/,/g, ""));
  return Number.isFinite(n) ? n : NaN;
};

/**
 * Turn raw API records into one row per commodity + market + day. Varieties and
 * grades at the same market are averaged. Rows with missing/invalid prices are dropped.
 */
export function aggregateRecords(records: Row[]): PriceInput[] {
  const buckets = new Map<string, { n: number; sum: { min: number; max: number; modal: number } } & Omit<PriceInput, "minPrice" | "maxPrice" | "modalPrice">>();
  for (const r of records) {
    const commodity = canonicalCommodity(String(r.commodity ?? ""));
    const priceDate = parseArrivalDate(r.arrival_date);
    const market = String(r.market ?? "").trim();
    const state = String(r.state ?? "").trim();
    const min = num(r.min_price);
    const max = num(r.max_price);
    const modal = num(r.modal_price);
    if (!commodity || !priceDate || !market || !state) continue;
    if (![min, max, modal].every((v) => v > 0) || min > max) continue;
    const key = `${commodity}|${market}|${priceDate.toISOString().slice(0, 10)}`;
    const b = buckets.get(key);
    if (b) {
      b.n += 1;
      b.sum.min += min;
      b.sum.max += max;
      b.sum.modal += modal;
    } else {
      buckets.set(key, { n: 1, sum: { min, max, modal }, commodity, market, state, priceDate });
    }
  }
  return [...buckets.values()].map((b) => ({
    commodity: b.commodity,
    market: b.market,
    state: b.state,
    priceDate: b.priceDate,
    minPrice: Math.round(b.sum.min / b.n),
    maxPrice: Math.round(b.sum.max / b.n),
    modalPrice: Math.round(b.sum.modal / b.n),
  }));
}

/** Fetch every record for one state (paged). Throws on HTTP/shape errors. */
export async function fetchStateRecords(apiKey: string, state: string, maxPages = 6): Promise<Row[]> {
  const out: Row[] = [];
  const limit = 1000;
  for (let page = 0; page < maxPages; page++) {
    const url = new URL(ENDPOINT);
    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("offset", String(page * limit));
    url.searchParams.set("filters[state]", state);
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000), cache: "no-store" });
    if (!res.ok) throw new Error(`data.gov.in ${state} page ${page}: HTTP ${res.status}`);
    const json = (await res.json()) as { records?: Row[] };
    if (!Array.isArray(json.records)) throw new Error(`data.gov.in ${state}: unexpected response shape`);
    out.push(...json.records);
    if (json.records.length < limit) break;
  }
  return out;
}

export const DEFAULT_STATES = ["Gujarat", "Rajasthan", "Maharashtra", "Madhya Pradesh"];
