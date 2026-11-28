import { defaultPizzaPageSettingsData } from "@/lib/pizza-defaults";
import { prisma } from "@/lib/prisma";

export type PublicPizzaItem = {
  id: string;
  kind: "SIGNATURE" | "MENU";
  name: string;
  nameI18n: string;
  meta: string;
  metaI18n: string;
  description: string;
  descriptionI18n: string;
  priceLabel: string;
  priceLabelI18n: string;
  imageUrl: string;
  sortOrder: number;
};

export type PublicPizzaPageSettings = ReturnType<typeof defaultPizzaPageSettingsData>;

export async function getPublishedPizzaItems(): Promise<PublicPizzaItem[]> {
  const rows = await prisma.pizzaItem.findMany({
    where: { published: true },
    orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    kind: row.kind,
    name: row.name,
    nameI18n: row.nameI18n,
    meta: row.meta,
    metaI18n: row.metaI18n,
    description: row.description,
    descriptionI18n: row.descriptionI18n,
    priceLabel: row.priceLabel,
    priceLabelI18n: row.priceLabelI18n,
    imageUrl: row.imageUrl,
    sortOrder: row.sortOrder,
  }));
}

export async function getPizzaPageSettings(): Promise<PublicPizzaPageSettings> {
  const defaults = defaultPizzaPageSettingsData();
  const row = await prisma.pizzaPageSettings.findUnique({ where: { id: "default" } });
  if (!row) return defaults;

  return {
    id: "default",
    title: row.title || defaults.title,
    titleI18n: row.titleI18n || defaults.titleI18n,
    lead: row.lead || defaults.lead,
    leadI18n: row.leadI18n || defaults.leadI18n,
    menuTitle: row.menuTitle || defaults.menuTitle,
    menuTitleI18n: row.menuTitleI18n || defaults.menuTitleI18n,
    menuNote: row.menuNote || defaults.menuNote,
    menuNoteI18n: row.menuNoteI18n || defaults.menuNoteI18n,
    sauceTitle: row.sauceTitle || defaults.sauceTitle,
    sauceTitleI18n: row.sauceTitleI18n || defaults.sauceTitleI18n,
    sauceNote: row.sauceNote || defaults.sauceNote,
    sauceNoteI18n: row.sauceNoteI18n || defaults.sauceNoteI18n,
    sauceImage1: row.sauceImage1 || defaults.sauceImage1,
    sauceImage2: row.sauceImage2 || defaults.sauceImage2,
    teaserTitle: row.teaserTitle || defaults.teaserTitle,
    teaserTitleI18n: row.teaserTitleI18n || defaults.teaserTitleI18n,
    teaserVideoUrl: row.teaserVideoUrl || defaults.teaserVideoUrl,
    teaserPosterUrl: row.teaserPosterUrl || defaults.teaserPosterUrl,
    teaserCaption: row.teaserCaption || defaults.teaserCaption,
    pkgNo: row.pkgNo || defaults.pkgNo,
    pkgNoI18n: row.pkgNoI18n || defaults.pkgNoI18n,
    pkgTitle: row.pkgTitle || defaults.pkgTitle,
    pkgBody: row.pkgBody || defaults.pkgBody,
    pkgBodyI18n: row.pkgBodyI18n || defaults.pkgBodyI18n,
    storeNo: row.storeNo || defaults.storeNo,
    storeNoI18n: row.storeNoI18n || defaults.storeNoI18n,
    storeTitle: row.storeTitle || defaults.storeTitle,
    storeTitleI18n: row.storeTitleI18n || defaults.storeTitleI18n,
    storeBody: row.storeBody || defaults.storeBody,
    storeBodyI18n: row.storeBodyI18n || defaults.storeBodyI18n,
    storeCta: row.storeCta || defaults.storeCta,
    storeCtaI18n: row.storeCtaI18n || defaults.storeCtaI18n,
    storeCtaHref: row.storeCtaHref || defaults.storeCtaHref,
  };
}

export async function ensurePizzaPageSettings() {
  const existing = await prisma.pizzaPageSettings.findUnique({ where: { id: "default" } });
  if (existing) return existing;
  return prisma.pizzaPageSettings.create({ data: defaultPizzaPageSettingsData() });
}
