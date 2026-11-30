-- Customer phone for signup alimtalk
ALTER TABLE "Customer" ADD COLUMN IF NOT EXISTS "phone" TEXT;

-- AlimtalkLog: expand for Aligo result tracking
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "result" TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "tplCode" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "message" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "mid" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "smid" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atRslt" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atRsltMessage" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "smsState" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "failReason" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "response" TEXT NOT NULL DEFAULT '{}';
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "sentBy" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "resendOf" TEXT;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "checkedAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "checkCount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "alertedAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atReqAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atSentAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atResultAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "atReportAt" TIMESTAMP(3);
ALTER TABLE "AlimtalkLog" ADD COLUMN IF NOT EXISTS "smsSentAt" TIMESTAMP(3);

-- Migrate legacy status → result
UPDATE "AlimtalkLog" SET "result" = CASE
  WHEN "status" = 'DELIVERED' THEN 'alimtalk'
  WHEN "status" = 'FAILED' THEN 'failed'
  WHEN "status" = 'SKIPPED' THEN 'failed'
  ELSE 'pending'
END
WHERE "result" = 'pending' AND "status" IS NOT NULL AND "status" <> 'PENDING';

-- Migrate providerMsgId → mid
UPDATE "AlimtalkLog" SET "mid" = "providerMsgId"
WHERE "mid" IS NULL AND "providerMsgId" IS NOT NULL AND "providerMsgId" <> '';

-- Migrate errorMessage → failReason
UPDATE "AlimtalkLog" SET "failReason" = "errorMessage"
WHERE "failReason" IS NULL AND "errorMessage" IS NOT NULL AND "errorMessage" <> '';

-- Normalize kind SIGNUP → signup
UPDATE "AlimtalkLog" SET "kind" = 'signup' WHERE "kind" IN ('SIGNUP', 'Signup');

-- Drop legacy columns & indexes
DROP INDEX IF EXISTS "AlimtalkLog_status_idx";
ALTER TABLE "AlimtalkLog" DROP COLUMN IF EXISTS "status";
ALTER TABLE "AlimtalkLog" DROP COLUMN IF EXISTS "providerMsgId";
ALTER TABLE "AlimtalkLog" DROP COLUMN IF EXISTS "manual";
ALTER TABLE "AlimtalkLog" DROP COLUMN IF EXISTS "errorMessage";
ALTER TABLE "AlimtalkLog" DROP COLUMN IF EXISTS "payload";

ALTER TABLE "AlimtalkLog" ALTER COLUMN "kind" SET DEFAULT 'signup';

CREATE INDEX IF NOT EXISTS "AlimtalkLog_result_idx" ON "AlimtalkLog"("result");
CREATE INDEX IF NOT EXISTS "AlimtalkLog_customerId_kind_idx" ON "AlimtalkLog"("customerId", "kind");
