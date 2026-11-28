-- CreateTable
CREATE TABLE "Banner" (
    "id" TEXT NOT NULL,
    "slot" TEXT NOT NULL DEFAULT 'home_intro',
    "imageUrl" TEXT NOT NULL,
    "alt" TEXT NOT NULL DEFAULT '',
    "bubbleText" TEXT NOT NULL DEFAULT '',
    "bubbleI18n" TEXT NOT NULL DEFAULT '{}',
    "linkHref" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Banner_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlimtalkLog" (
    "id" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'SIGNUP',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "phone" TEXT NOT NULL DEFAULT '',
    "customerId" TEXT,
    "customerName" TEXT,
    "providerMsgId" TEXT,
    "manual" BOOLEAN NOT NULL DEFAULT false,
    "errorMessage" TEXT,
    "payload" TEXT NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AlimtalkLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Banner_slot_active_idx" ON "Banner"("slot", "active");

-- CreateIndex
CREATE INDEX "AlimtalkLog_kind_createdAt_idx" ON "AlimtalkLog"("kind", "createdAt");

-- CreateIndex
CREATE INDEX "AlimtalkLog_status_idx" ON "AlimtalkLog"("status");
