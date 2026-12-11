CREATE TABLE IF NOT EXISTS "PriceEntry" (
    "id" TEXT NOT NULL,
    "commodity" TEXT NOT NULL,
    "market" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "minPrice" DOUBLE PRECISION NOT NULL,
    "maxPrice" DOUBLE PRECISION NOT NULL,
    "modalPrice" DOUBLE PRECISION NOT NULL,
    "unit" TEXT NOT NULL DEFAULT 'quintal',
    "priceDate" TIMESTAMP(3) NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'manual',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PriceEntry_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "PriceEntry_commodity_market_priceDate_key" ON "PriceEntry"("commodity", "market", "priceDate");
CREATE INDEX IF NOT EXISTS "PriceEntry_commodity_priceDate_idx" ON "PriceEntry"("commodity", "priceDate");
CREATE INDEX IF NOT EXISTS "PriceEntry_priceDate_idx" ON "PriceEntry"("priceDate");
