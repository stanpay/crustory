/**
 * product-name-i18n.ts 의 nameI18n / descriptionI18n 을 DB Product 에 반영.
 * 기존 상품을 지우지 않고 번역 필드만 갱신한다.
 * 활성 Notice 의 titleI18n 이 비어 있으면 기본 번역도 채운다.
 *
 * Usage: npx tsx scripts/sync-product-i18n.ts
 * Optional: npx tsx scripts/sync-product-i18n.ts runie-mug-peek runie-cap-beige
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_NOTICE_TITLE_I18N,
  PRODUCT_NAME_I18N,
  listProductI18nSlugs,
} from "../src/lib/product-name-i18n";

const prisma = new PrismaClient();

async function main() {
  const argSlugs = process.argv.slice(2).filter((s) => !s.startsWith("-"));
  const slugs = argSlugs.length > 0 ? argSlugs : listProductI18nSlugs();

  let updated = 0;
  let skipped = 0;

  for (const slug of slugs) {
    const fields = PRODUCT_NAME_I18N[slug];
    if (!fields) {
      console.warn("skip (no i18n template):", slug);
      skipped += 1;
      continue;
    }

    const result = await prisma.product.updateMany({
      where: { slug },
      data: {
        nameI18n: fields.nameI18n,
        descriptionI18n: fields.descriptionI18n,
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

  const notices = await prisma.notice.findMany({
    where: { active: true },
    select: { id: true, titleI18n: true },
  });
  let noticeUpdated = 0;
  for (const notice of notices) {
    const raw = (notice.titleI18n || "").trim();
    if (raw && raw !== "{}" && raw.includes('"en"')) continue;
    await prisma.notice.update({
      where: { id: notice.id },
      data: { titleI18n: DEFAULT_NOTICE_TITLE_I18N },
    });
    noticeUpdated += 1;
    console.log("notice titleI18n updated:", notice.id);
  }

  console.log(
    `Done. products updated=${updated} skipped=${skipped}; notices updated=${noticeUpdated}`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
