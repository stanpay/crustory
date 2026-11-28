/**
 * Apply half-pizza price + home intro banner i18n HTML to DB.
 * Usage: npx tsx scripts/sync-remaining-fixes.ts
 * Env: DATABASE_URL / DIRECT_URL (dev or prod)
 */
import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_HOME_BANNER_CSS,
  DEFAULT_HOME_BANNER_HTML,
} from "../src/lib/banner";

const prisma = new PrismaClient();

const PRICE = "12,900원";
const PRICE_I18N = JSON.stringify({
  en: "₩12,900",
  zh: "12,900韩元",
  ja: "12,900ウォン",
});
const SIG_META = "Signature · 12,900원";
const SIG_META_I18N = JSON.stringify({
  en: "Signature · ₩12,900",
  zh: "Signature · 12,900韩元",
  ja: "Signature · 12,900ウォン",
});

async function main() {
  const menu = await prisma.pizzaItem.updateMany({
    where: {
      kind: "MENU",
      OR: [{ name: "반반" }, { id: "pizza_menu_half" }],
    },
    data: { priceLabel: PRICE, priceLabelI18n: PRICE_I18N },
  });
  console.log("menu half updated:", menu.count);

  const sig = await prisma.pizzaItem.updateMany({
    where: {
      kind: "SIGNATURE",
      OR: [{ name: "흑돼지 + 당근 반반" }, { id: "pizza_sig_banban" }],
    },
    data: { meta: SIG_META, metaI18n: SIG_META_I18N },
  });
  console.log("signature half meta updated:", sig.count);

  const banners = await prisma.banner.updateMany({
    where: { slot: "home_intro" },
    data: {
      html: DEFAULT_HOME_BANNER_HTML,
      css: DEFAULT_HOME_BANNER_CSS,
      alt: "러니 — 홈 intro",
      imageUrl: "/images/banners/home-intro-default.webp",
    },
  });
  console.log("home_intro banners updated:", banners.count);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
