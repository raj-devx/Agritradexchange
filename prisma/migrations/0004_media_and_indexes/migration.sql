-- Crop photo/video table + indexes for the filters/sorts used by the app.
-- Written to be idempotent (IF NOT EXISTS) so it is safe to re-run.

CREATE TABLE IF NOT EXISTS "CropMedia" (
    "id" TEXT NOT NULL,
    "farmerId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "contentType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "CropMedia_pkey" PRIMARY KEY ("id")
);

DO $$ BEGIN
  ALTER TABLE "CropMedia" ADD CONSTRAINT "CropMedia_farmerId_fkey"
    FOREIGN KEY ("farmerId") REFERENCES "FarmerRegistration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE INDEX IF NOT EXISTS "CropMedia_farmerId_idx" ON "CropMedia"("farmerId");

CREATE INDEX IF NOT EXISTS "FarmerRegistration_status_createdAt_idx" ON "FarmerRegistration"("status", "createdAt");
CREATE INDEX IF NOT EXISTS "FarmerRegistration_createdAt_idx" ON "FarmerRegistration"("createdAt");
CREATE INDEX IF NOT EXISTS "FarmerRegistration_mobile_idx" ON "FarmerRegistration"("mobile");
CREATE INDEX IF NOT EXISTS "FarmerRegistration_cropCategory_idx" ON "FarmerRegistration"("cropCategory");

CREATE INDEX IF NOT EXISTS "Inspection_createdAt_idx" ON "Inspection"("createdAt");

CREATE INDEX IF NOT EXISTS "BuyerRegistration_status_createdAt_idx" ON "BuyerRegistration"("status", "createdAt");
CREATE INDEX IF NOT EXISTS "BuyerRegistration_createdAt_idx" ON "BuyerRegistration"("createdAt");
CREATE INDEX IF NOT EXISTS "BuyerRegistration_mobile_idx" ON "BuyerRegistration"("mobile");

CREATE INDEX IF NOT EXISTS "BuyerRequirement_status_createdAt_idx" ON "BuyerRequirement"("status", "createdAt");
CREATE INDEX IF NOT EXISTS "BuyerRequirement_createdAt_idx" ON "BuyerRequirement"("createdAt");
CREATE INDEX IF NOT EXISTS "BuyerRequirement_commodity_idx" ON "BuyerRequirement"("commodity");
CREATE INDEX IF NOT EXISTS "BuyerRequirement_mobile_idx" ON "BuyerRequirement"("mobile");

CREATE INDEX IF NOT EXISTS "SupplyMatch_farmerId_idx" ON "SupplyMatch"("farmerId");

CREATE INDEX IF NOT EXISTS "ContactMessage_createdAt_idx" ON "ContactMessage"("createdAt");
