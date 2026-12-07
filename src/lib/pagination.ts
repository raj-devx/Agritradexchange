export const PAGE_SIZE = 25;

export type PageInfo = { page: number; pageSize: number; total: number; totalPages: number; skip: number };

/** Parse ?page= (1-based) and clamp against the total row count. */
export function pageInfo(rawPage: string | undefined, total: number, pageSize = PAGE_SIZE): PageInfo {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const n = Number.parseInt(rawPage ?? "1", 10);
  const page = Number.isFinite(n) ? Math.min(Math.max(n, 1), totalPages) : 1;
  return { page, pageSize, total, totalPages, skip: (page - 1) * pageSize };
}
