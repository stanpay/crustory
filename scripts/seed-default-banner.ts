import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_HOME_BANNER_CSS,
  DEFAULT_HOME_BANNER_HTML,
} from "../src/lib/banner";

const prisma = new PrismaClient();

const imageUrl = "/images/banners/home-intro-default.webp";

async function main() {
  await prisma.banner.updateMany({
    where: { slot: "home_intro", active: true },
    data: { active: false },
  });

  const existing = await prisma.banner.findFirst({
    where: { slot: "home_intro", imageUrl },
  });

  const data = {
    slot: "home_intro",
    imageUrl,
    alt: "러니 — 홈 intro",
    html: DEFAULT_HOME_BANNER_HTML,
    css: DEFAULT_HOME_BANNER_CSS,
    linkHref: null as string | null,
    active: true,
    sortOrder: 0,
  };

  const banner = existing
    ? await prisma.banner.update({ where: { id: existing.id }, data })
    : await prisma.banner.create({ data });

  console.log("Default banner ready:", {
    id: banner.id,
    imageUrl: banner.imageUrl,
    active: banner.active,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
