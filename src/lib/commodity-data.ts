import type { CommodityDetail, CommodityDetailMap } from "./commodity-types";
import { DETAILS_A } from "./commodity-data-a";
import { DETAILS_B } from "./commodity-data-b";
import { DETAILS_C } from "./commodity-data-c";

export type { CommodityDetail } from "./commodity-types";

export const COMMODITY_DETAILS: CommodityDetailMap = { ...DETAILS_A, ...DETAILS_B, ...DETAILS_C };

export function getCommodityDetail(slug: string): CommodityDetail | undefined {
  return COMMODITY_DETAILS[slug];
}
