/**
 * product-detail-content.ts 의 상세 HTML/CSS 를 DB Product 에 반영.
 * 기존 상품을 지우지 않고 detailHtml / detailCss / detailHtmlI18n 만 갱신한다.
 *
 * Usage: npx tsx scripts/sync-product-details.ts
 * Optional: npx tsx scripts/sync-product-details.ts runie-mug-peek runie-cap-beige
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  getProductDetailFields,
  listDetailSlugs,
} from "../src/lib/product-detail-content";

const prisma = new PrismaClient();

async function main() {
  const argSlugs = process.argv.slice(2).filter((s) => !s.startsWith("-"));
  const slugs = argSlugs.length > 0 ? argSlugs : listDetailSlugs();

  let updated = 0;
  let skipped = 0;

  for (const slug of slugs) {
    const fields = getProductDetailFields(slug);
    if (!fields.detailHtml) {
      console.warn("skip (no detail template):", slug);
      skipped += 1;
      continue;
    }

    const result = await prisma.product.updateMany({
      where: { slug },
      data: {
        detailHtml: fields.detailHtml,
        detailHtmlI18n: fields.detailHtmlI18n,
        detailCss: fields.detailCss,
      },
    });

    if (result.count === 0) {
      console.warn("skip (not in DB):", slug);
      skipped += 1;
      continue;
    }

    console.log("updated:", slug);
    updated += 1;
  }

  console.log(`Done. updated=${updated} skipped=${skipped}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
