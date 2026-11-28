import { PrismaClient, SaleType } from "@prisma/client";
import { getProductDetailFields } from "../src/lib/product-detail-content";

const prisma = new PrismaClient();

const products = [
  {
    name: "러니 플러시 키링",
    nameI18n: JSON.stringify({
      en: "Runie plush keyring",
      zh: "Runie 毛绒钥匙扣",
      ja: "Runie ぬいぐるみキーリング",
    }),
    slug: "runie-plush-keyring",
    description:
      "혼행의 동반자 러니를 가방에 달아보세요. 부드러운 플러시 소재의 미니 키링입니다.",
    descriptionI18n: JSON.stringify({
      en: "Clip Runie, your solo-travel companion, onto your bag. A soft plush mini keyring.",
      zh: "把独自旅行的伙伴 Runie 挂在包上。柔软毛绒迷你钥匙扣。",
      ja: "ひとり旅の相棒Runieをバッグに。やわらかいぬいぐるみ素材のミニキーリング。",
    }),
    ...getProductDetailFields("runie-plush-keyring"),
    price: 18000,
    stock: 50,
    images: JSON.stringify(["/products/plush-keyring.webp"]),
    saleType: SaleType.NORMAL,
    category: "goods",
    featured: true,
    options: JSON.stringify([{ name: "색상", values: ["크림", "러스트"] }]),
  },
  {
    name: "러니 아크릴 키링",
    nameI18n: JSON.stringify({
      en: "Runie acrylic keyring",
      zh: "Runie 亚克力钥匙扣",
      ja: "Runie アクリルキーリング",
    }),
    slug: "runie-acrylic-keyring",
    description: "선명한 일러스트가 돋보이는 아크릴 키링. 가볍고 내구성이 좋습니다.",
    descriptionI18n: JSON.stringify({
      en: "An acrylic keyring with crisp illustration. Light and durable.",
      zh: "插画清晰的亚克力钥匙扣。轻巧耐用。",
      ja: "クリアなイラストが映えるアクリルキーリング。軽くて丈夫。",
    }),
    ...getProductDetailFields("runie-acrylic-keyring"),
    price: 12000,
    stock: 80,
    images: JSON.stringify(["/products/acrylic-keyring.webp"]),
    saleType: SaleType.NORMAL,
    category: "goods",
    featured: true,
    options: JSON.stringify([{ name: "디자인", values: ["기본", "제주"] }]),
  },
  {
    name: "러니 스티커 팩",
    nameI18n: JSON.stringify({
      en: "Runie sticker pack",
      zh: "Runie 贴纸套装",
      ja: "Runie ステッカーパック",
    }),
    slug: "runie-sticker-pack",
    description: "여행 노트와 캐리어에 붙이는 러니 스티커 6종 세트.",
    descriptionI18n: JSON.stringify({
      en: "A 6-piece Runie sticker set for travel notes and luggage.",
      zh: "可贴在旅行笔记和行李箱上的 Runie 贴纸 6 件套。",
      ja: "トラベルノートやキャリーに貼るRunieステッカー6種セット。",
    }),
    ...getProductDetailFields("runie-sticker-pack"),
    price: 6000,
    stock: 120,
    images: JSON.stringify(["/products/sticker.webp"]),
    saleType: SaleType.NORMAL,
    category: "goods",
    featured: true,
    options: JSON.stringify([]),
  },
  {
    name: "러니 엽서 세트",
    nameI18n: JSON.stringify({
      en: "Runie postcard set",
      zh: "Runie 明信片套装",
      ja: "Runie ポストカードセット",
    }),
    slug: "runie-postcard-set",
    description:
      "제주 풍경과 러니가 담긴 엽서 4장 세트. 혼자 떠난 여행의 기록을 남겨보세요.",
    descriptionI18n: JSON.stringify({
      en: "A 4-postcard set with Jeju scenery and Runie. Keep a record of your solo trip.",
      zh: "含济州风景与 Runie 的明信片 4 件套。留下独自旅行的记录。",
      ja: "済州の景色とRunieが描かれたポストカード4枚セット。ひとり旅の記録を残して。",
    }),
    ...getProductDetailFields("runie-postcard-set"),
    price: 9000,
    stock: 60,
    images: JSON.stringify(["/products/postcard.webp"]),
    saleType: SaleType.NORMAL,
    category: "goods",
    featured: false,
    options: JSON.stringify([]),
  },
  {
    name: "러니 여행노트",
    nameI18n: JSON.stringify({
      en: "Runie travel notebook",
      zh: "Runie 旅行笔记本",
      ja: "Runie トラベルノート",
    }),
    slug: "runie-travel-notebook",
    description:
      "혼행 기록을 위한 A5 노트. ‘여긴 결승선 없어’ 메시지가 표지에 새겨져 있습니다.",
    descriptionI18n: JSON.stringify({
      en: "An A5 notebook for solo-travel notes. “No finish line here” is stamped on the cover.",
      zh: "记录独自旅行的 A5 笔记本。封面印有「这里没有终点线」。",
      ja: "ひとり旅の記録のためのA5ノート。表紙に「ここには決勝線はない」のメッセージ。",
    }),
    ...getProductDetailFields("runie-travel-notebook"),
    price: 15000,
    stock: 40,
    images: JSON.stringify(["/products/notebook.svg"]),
    saleType: SaleType.PREORDER,
    category: "goods",
    featured: true,
    options: JSON.stringify([{ name: "커버", values: ["레드", "차콜"] }]),
  },
  {
    name: "러니 티셔츠 차콜",
    nameI18n: JSON.stringify({
      en: "Runie tee — charcoal",
      zh: "Runie T恤 · 炭灰",
      ja: "Runie Tシャツ — チャコール",
    }),
    slug: "runie-tee-charcoal",
    description: "러니 얼굴과 CRUSTORY 로고를 앞면에 프린트한 워싱 차콜 반팔 티셔츠.",
    descriptionI18n: JSON.stringify({
      en: "A washed charcoal short-sleeve tee with Runie’s face and the CRUSTORY logo.",
      zh: "正面印有 Runie 面孔与 CRUSTORY 标志的水洗炭灰短袖。",
      ja: "Runieの顔とCRUSTORYロゴを前面にプリントしたウォッシュドチャコール半袖。",
    }),
    ...getProductDetailFields("runie-tee-charcoal"),
    price: 29900,
    stock: 30,
    images: JSON.stringify([
      "/products/tee-charcoal.webp",
      "/products/tee-charcoal-wear.webp",
      "/products/tee-charcoal-print.webp",
    ]),
    saleType: SaleType.PREORDER,
    category: "goods",
    featured: false,
    options: JSON.stringify([]),
  },
  {
    name: "러니 당근 티셔츠 화이트",
    nameI18n: JSON.stringify({
      en: "Runie carrot tee — white",
      zh: "Runie 胡萝卜 T恤 · 白色",
      ja: "Runie にんじんTシャツ — ホワイト",
    }),
    slug: "runie-carrot-tee-white",
    description: "CRUSTORY 로고 아래 러니와 당근 아홉 칸을 프린트한 화이트 반팔 티셔츠.",
    descriptionI18n: JSON.stringify({
      en: "A white short-sleeve tee with Runie and nine carrot panels under the CRUSTORY logo.",
      zh: "CRUSTORY 标志下方印有 Runie 与九格胡萝卜的白色短袖。",
      ja: "CRUSTORYロゴの下にRunieとにんじん九マスをプリントしたホワイト半袖。",
    }),
    ...getProductDetailFields("runie-carrot-tee-white"),
    price: 29900,
    stock: 30,
    images: JSON.stringify(["/products/tee-white.webp", "/products/tee-white-wear.webp"]),
    saleType: SaleType.PREORDER,
    category: "goods",
    featured: false,
    options: JSON.stringify([]),
  },
  {
    name: "러니 머그컵",
    nameI18n: JSON.stringify({
      en: "Runie mug",
      zh: "Runie 马克杯",
      ja: "Runie マグカップ",
    }),
    slug: "runie-mug",
    description: "러니 얼굴이 그려진 화이트 머그컵.",
    descriptionI18n: JSON.stringify({
      en: "A white mug featuring Runie’s face.",
      zh: "印有 Runie 面孔的白色马克杯。",
      ja: "Runieの顔が描かれたホワイトマグカップ。",
    }),
    ...getProductDetailFields("runie-mug"),
    price: 8000,
    stock: 30,
    images: JSON.stringify(["/products/mug.webp"]),
    saleType: SaleType.PREORDER,
    category: "goods",
    featured: false,
    options: JSON.stringify([]),
  },
];

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.contactMessage.deleteMany();
  // AdminUser는 Supabase에서 관리 — 시드가 지우지 않음

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        runieNote: "",
      },
    });
  }

  await prisma.notice.create({
    data: {
      title: "러니 여행노트 예약판매 중 · [보러 가기](/shop?type=PREORDER)",
      titleI18n: JSON.stringify({
        en: "Runie travel notebook preorder now · [Shop](/shop?type=PREORDER)",
        zh: "Runie 旅行笔记本预售中 · [去看看](/shop?type=PREORDER)",
        ja: "Runieトラベルノート予約販売中 · [見る](/shop?type=PREORDER)",
      }),
      body: "",
      linkHref: null,
      linkLabel: null,
      active: true,
    },
  });

  await prisma.banner.deleteMany({ where: { slot: "home_intro" } });
  await prisma.banner.create({
    data: {
      slot: "home_intro",
      imageUrl: "/images/banners/home-intro-default.webp",
      alt: "러니 — 홈 intro",
      html: `<img class="banner-fill" src="/images/banners/home-intro-default.webp" alt="러니 — 홈 intro" />`,
      css: `.banner-fill { width: 100%; height: 100%; object-fit: cover; display: block; }`,
      active: true,
      sortOrder: 0,
    },
  });

  console.log("Seed completed:", products.length, "products + default banner");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
