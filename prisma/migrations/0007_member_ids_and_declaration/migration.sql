CREATE TABLE IF NOT EXISTS "Member" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "mobile" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Member_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Member_memberId_key" ON "Member"("memberId");
CREATE UNIQUE INDEX IF NOT EXISTS "Member_role_mobile_key" ON "Member"("role", "mobile");

ALTER TABLE "FarmerRegistration" ADD COLUMN IF NOT EXISTS "memberId" TEXT;
ALTER TABLE "FarmerRegistration" ADD COLUMN IF NOT EXISTS "declarationVersion" TEXT;
ALTER TABLE "FarmerRegistration" ADD COLUMN IF NOT EXISTS "declarationAcceptedAt" TIMESTAMP(3);
ALTER TABLE "FarmerRegistration" ADD COLUMN IF NOT EXISTS "declarationIp" TEXT;
ALTER TABLE "BuyerRegistration" ADD COLUMN IF NOT EXISTS "memberId" TEXT;
ALTER TABLE "BuyerRequirement" ADD COLUMN IF NOT EXISTS "memberId" TEXT;
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "memberId" TEXT;

CREATE INDEX IF NOT EXISTS "FarmerRegistration_memberId_idx" ON "FarmerRegistration"("memberId");
CREATE INDEX IF NOT EXISTS "BuyerRegistration_memberId_idx" ON "BuyerRegistration"("memberId");

-- Back-fill: one ID per existing farmer / buyer mobile (deterministic, so re-running is harmless).
INSERT INTO "Member" ("id", "memberId", "role", "mobile")
SELECT 'mbr_f_' || m.mobile, 'ATX-F-' || upper(substr(md5('farmer:' || m.mobile), 1, 8)), 'farmer', m.mobile
FROM (SELECT DISTINCT "mobile" FROM "FarmerRegistration") m
ON CONFLICT DO NOTHING;

INSERT INTO "Member" ("id", "memberId", "role", "mobile")
SELECT 'mbr_b_' || m.mobile, 'ATX-B-' || upper(substr(md5('buyer:' || m.mobile), 1, 8)), 'buyer', m.mobile
FROM (
  SELECT "mobile" FROM "BuyerRegistration"
  UNION SELECT "mobile" FROM "BuyerRequirement"
  UNION SELECT "mobile" FROM "Order"
) m
ON CONFLICT DO NOTHING;

UPDATE "FarmerRegistration" f SET "memberId" = m."memberId" FROM "Member" m WHERE m."role" = 'farmer' AND m."mobile" = f."mobile" AND f."memberId" IS NULL;
UPDATE "BuyerRegistration" b SET "memberId" = m."memberId" FROM "Member" m WHERE m."role" = 'buyer' AND m."mobile" = b."mobile" AND b."memberId" IS NULL;
UPDATE "BuyerRequirement" b SET "memberId" = m."memberId" FROM "Member" m WHERE m."role" = 'buyer' AND m."mobile" = b."mobile" AND b."memberId" IS NULL;
UPDATE "Order" o SET "memberId" = m."memberId" FROM "Member" m WHERE m."role" = 'buyer' AND m."mobile" = o."mobile" AND o."memberId" IS NULL;
