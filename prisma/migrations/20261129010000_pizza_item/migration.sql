-- CreateEnum
CREATE TYPE "PizzaKind" AS ENUM ('SIGNATURE', 'MENU');

-- CreateTable
CREATE TABLE "PizzaItem" (
    "id" TEXT NOT NULL,
    "kind" "PizzaKind" NOT NULL,
    "name" TEXT NOT NULL,
    "nameI18n" TEXT NOT NULL DEFAULT '{}',
    "meta" TEXT NOT NULL DEFAULT '',
    "metaI18n" TEXT NOT NULL DEFAULT '{}',
    "description" TEXT NOT NULL DEFAULT '',
    "descriptionI18n" TEXT NOT NULL DEFAULT '{}',
    "priceLabel" TEXT NOT NULL DEFAULT '',
    "priceLabelI18n" TEXT NOT NULL DEFAULT '{}',
    "imageUrl" TEXT NOT NULL DEFAULT '',
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PizzaItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PizzaItem_kind_published_sortOrder_idx" ON "PizzaItem"("kind", "published", "sortOrder");
