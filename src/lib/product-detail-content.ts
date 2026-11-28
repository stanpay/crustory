/** 관리자/시드용 상품 상세 HTML·CSS — 실제 판매 PDP 수준 */

import { buildGoods1128 } from "./product-detail-goods-1128";

export type DetailLocale = "ko" | "en" | "zh" | "ja";

export type DetailCopy = {
  quote: string;
  cite: string;
  kicker: string;
  title: string;
  lead: string;
  storyTitle: string;
  story: string;
  featuresTitle: string;
  features: { title: string; body: string }[];
  galleryCaption?: string;
  specsTitle: string;
  specs: { label: string; value: string }[];
  careTitle: string;
  care: string;
  buyTitle: string;
  buy: string;
};

type ProductVisual = {
  hero: string;
  secondary?: string;
  tertiary?: string;
  heroAlt: Record<DetailLocale, string>;
};

type LocaleBundle = Record<DetailLocale, DetailCopy>;

type ProductDetailDef = {
  visual: ProductVisual;
  copy: LocaleBundle;
};

const CITE: Record<DetailLocale, string> = {
  ko: "러니, 은퇴한 제주 경주마",
  en: "Runie, retired Jeju racehorse",
  zh: "Runie，退役济州赛马",
  ja: "Runie、引退した済州の競走馬",
};

export const DETAIL_CSS = `
.pd {
  --pd-ink: #1e1b17;
  --pd-muted: #5f584e;
  --pd-soft: #8f877b;
  --pd-line: #e4ddd2;
  --pd-paper: #f3f0e8;
  --pd-paper-2: #ebe6db;
  --pd-accent: #c45c26;
  color: var(--pd-ink);
  background: #fff;
  padding-bottom: 3.5rem;
}
.pd * { box-sizing: border-box; }
.pd img {
  display: block;
  width: 100%;
  height: auto;
  vertical-align: middle;
}

.pd-hero {
  width: 100%;
  background: var(--pd-paper-2);
  overflow: hidden;
}
.pd-hero img {
  width: 100%;
  max-height: min(88vh, 920px);
  /* 세로형 상품컷이 cover로 잘리지 않도록 contain */
  object-fit: contain;
  object-position: center;
}

.pd-quote {
  background: var(--pd-ink);
  color: var(--pd-paper);
  padding: clamp(2.5rem, 6vw, 4rem) 1.25rem;
}
.pd-quote__inner {
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
}
.pd-quote blockquote {
  margin: 0;
  font-size: clamp(1.15rem, 2.6vw, 1.55rem);
  line-height: 1.65;
  font-weight: 650;
  letter-spacing: -0.025em;
}
.pd-quote cite {
  display: block;
  margin-top: 1rem;
  font-size: 0.82rem;
  font-style: normal;
  letter-spacing: 0.04em;
  opacity: 0.7;
}

.pd-wrap {
  width: min(920px, calc(100% - 2rem));
  margin: 0 auto;
}

.pd-intro {
  padding: clamp(2.5rem, 5vw, 3.75rem) 0 0.5rem;
  text-align: center;
}
.pd-kicker {
  margin: 0 0 0.85rem;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--pd-accent);
}
.pd-intro h2 {
  margin: 0 0 1rem;
  font-size: clamp(1.55rem, 3.4vw, 2.15rem);
  line-height: 1.25;
  font-weight: 800;
  letter-spacing: -0.035em;
}
.pd-lead {
  margin: 0 auto;
  max-width: 38rem;
  font-size: clamp(1rem, 1.7vw, 1.08rem);
  line-height: 1.8;
  color: var(--pd-muted);
}

.pd-story {
  padding: clamp(2rem, 4vw, 3rem) 0;
  border-top: 1px solid var(--pd-line);
  margin-top: clamp(2rem, 4vw, 3rem);
}
.pd-story h3 {
  margin: 0 0 0.85rem;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.pd-story p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.8;
  color: var(--pd-muted);
}

.pd-split {
  display: grid;
  gap: 1.25rem;
  margin: clamp(1.5rem, 4vw, 2.5rem) 0;
  align-items: center;
}
.pd-split__media {
  background: var(--pd-paper);
  overflow: hidden;
}
.pd-split__media img {
  aspect-ratio: 4 / 5;
  object-fit: contain;
  object-position: center;
}
.pd-split__copy h3 {
  margin: 0 0 0.85rem;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.pd-features {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.9rem;
}
.pd-features li {
  padding: 0.9rem 1rem;
  background: var(--pd-paper);
  border-left: 3px solid var(--pd-accent);
}
.pd-features strong {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.95rem;
  font-weight: 800;
}
.pd-features span {
  display: block;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--pd-muted);
}

.pd-gallery {
  margin: clamp(1.75rem, 4vw, 2.75rem) 0;
}
.pd-gallery__caption {
  margin: 0 0 0.75rem;
  text-align: center;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--pd-soft);
}
.pd-gallery__grid {
  display: grid;
  gap: 0.65rem;
}
.pd-gallery__grid img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center;
  background: var(--pd-paper-2);
}
.pd-gallery__grid--2 {
  grid-template-columns: 1fr 1fr;
}
.pd-gallery__grid--1 img {
  aspect-ratio: 16 / 10;
}

.pd-specs {
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding-top: clamp(1.75rem, 3vw, 2.25rem);
  border-top: 1px solid var(--pd-line);
}
.pd-specs h3,
.pd-care h3,
.pd-buy h3 {
  margin: 0 0 0.9rem;
  font-size: 1.05rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.pd-specs table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}
.pd-specs th,
.pd-specs td {
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--pd-line);
  text-align: left;
  vertical-align: top;
  line-height: 1.5;
}
.pd-specs th {
  width: 34%;
  color: var(--pd-soft);
  font-weight: 700;
}
.pd-specs td { color: var(--pd-ink); }

.pd-care,
.pd-buy {
  margin-top: 1.35rem;
}
.pd-care p,
.pd-buy p {
  margin: 0;
  padding: 1.1rem 1.15rem;
  font-size: 0.92rem;
  line-height: 1.7;
  color: #3d3832;
}
.pd-care p {
  background: var(--pd-paper);
  border-left: 3px solid var(--pd-accent);
}
.pd-buy p {
  background: #1e1b17;
  color: #f3f0e8;
}

@media (min-width: 800px) {
  .pd-split {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 2rem;
  }
  .pd-split--flip .pd-split__media { order: 2; }
  .pd-split--flip .pd-split__copy { order: 1; }
  .pd-gallery__grid--2 { gap: 0.85rem; }
}

@media (max-width: 640px) {
  .pd-gallery__grid--2 { grid-template-columns: 1fr; }
  .pd-gallery__grid--2 img { aspect-ratio: 4 / 5; }
}
`.trim();

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildDetailHtml(copy: DetailCopy, visual: ProductVisual, locale: DetailLocale): string {
  const features = copy.features
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.body)}</span></li>`,
    )
    .join("");
  const specs = copy.specs
    .map(
      (row) =>
        `<tr><th scope="row">${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`,
    )
    .join("");

  // hero와 같은 소스는 갤러리에서 제외 (동일 컷 반복·과도한 크롭 방지)
  const galleryImages = [...new Set(
    [visual.secondary, visual.tertiary].filter(
      (src): src is string => Boolean(src) && src !== visual.hero,
    ),
  )];
  const galleryClass =
    galleryImages.length >= 2
      ? "pd-gallery__grid pd-gallery__grid--2"
      : galleryImages.length === 1
        ? "pd-gallery__grid pd-gallery__grid--1"
        : "";

  const gallery =
    galleryImages.length > 0
      ? `<div class="pd-gallery">
      ${copy.galleryCaption ? `<p class="pd-gallery__caption">${escapeHtml(copy.galleryCaption)}</p>` : ""}
      <div class="${galleryClass}">
        ${galleryImages
          .map(
            (src) =>
              `<img src="${escapeHtml(src)}" alt="${escapeHtml(visual.heroAlt[locale])}" loading="lazy" />`,
          )
          .join("")}
      </div>
    </div>`
      : "";

  const splitImage =
    visual.secondary && visual.secondary !== visual.hero
      ? visual.secondary
      : visual.hero;

  return `<section class="pd" data-locale="${locale}">
  <div class="pd-hero">
    <img src="${escapeHtml(visual.hero)}" alt="${escapeHtml(visual.heroAlt[locale])}" />
  </div>
  <div class="pd-quote">
    <div class="pd-quote__inner">
      <blockquote>“${escapeHtml(copy.quote)}”<cite>— ${escapeHtml(copy.cite)}</cite></blockquote>
    </div>
  </div>
  <div class="pd-wrap">
    <div class="pd-intro">
      <p class="pd-kicker">${escapeHtml(copy.kicker)}</p>
      <h2>${escapeHtml(copy.title)}</h2>
      <p class="pd-lead">${escapeHtml(copy.lead)}</p>
    </div>
    <div class="pd-story">
      <h3>${escapeHtml(copy.storyTitle)}</h3>
      <p>${escapeHtml(copy.story)}</p>
    </div>
    <div class="pd-split">
      <div class="pd-split__media">
        <img src="${escapeHtml(splitImage)}" alt="${escapeHtml(visual.heroAlt[locale])}" loading="lazy" />
      </div>
      <div class="pd-split__copy">
        <h3>${escapeHtml(copy.featuresTitle)}</h3>
        <ul class="pd-features">${features}</ul>
      </div>
    </div>
    ${gallery}
    <div class="pd-specs">
      <h3>${escapeHtml(copy.specsTitle)}</h3>
      <table><tbody>${specs}</tbody></table>
      <div class="pd-care">
        <h3>${escapeHtml(copy.careTitle)}</h3>
        <p>${escapeHtml(copy.care)}</p>
      </div>
      <div class="pd-buy">
        <h3>${escapeHtml(copy.buyTitle)}</h3>
        <p>${escapeHtml(copy.buy)}</p>
      </div>
    </div>
  </div>
</section>`;
}

function L(
  quotes: Record<DetailLocale, string>,
  kickers: Record<DetailLocale, string>,
  titles: Record<DetailLocale, string>,
  leads: Record<DetailLocale, string>,
  storyTitles: Record<DetailLocale, string>,
  stories: Record<DetailLocale, string>,
  featuresTitles: Record<DetailLocale, string>,
  features: Record<DetailLocale, { title: string; body: string }[]>,
  galleryCaptions: Record<DetailLocale, string>,
  specsTitles: Record<DetailLocale, string>,
  specs: Record<DetailLocale, { label: string; value: string }[]>,
  careTitles: Record<DetailLocale, string>,
  cares: Record<DetailLocale, string>,
  buyTitles: Record<DetailLocale, string>,
  buys: Record<DetailLocale, string>,
): LocaleBundle {
  const locales: DetailLocale[] = ["ko", "en", "zh", "ja"];
  const out = {} as LocaleBundle;
  for (const locale of locales) {
    out[locale] = {
      quote: quotes[locale],
      cite: CITE[locale],
      kicker: kickers[locale],
      title: titles[locale],
      lead: leads[locale],
      storyTitle: storyTitles[locale],
      story: stories[locale],
      featuresTitle: featuresTitles[locale],
      features: features[locale],
      galleryCaption: galleryCaptions[locale],
      specsTitle: specsTitles[locale],
      specs: specs[locale],
      careTitle: careTitles[locale],
      care: cares[locale],
      buyTitle: buyTitles[locale],
      buy: buys[locale],
    };
  }
  return out;
}

type LocStr = Record<DetailLocale, string>;
type LocFeatures = Record<DetailLocale, { title: string; body: string }[]>;
type LocSpecs = Record<DetailLocale, { label: string; value: string }[]>;

const KICKER_GOODS: LocStr = {
  ko: "CRUSTORY GOODS",
  en: "CRUSTORY GOODS",
  zh: "CRUSTORY GOODS",
  ja: "CRUSTORY GOODS",
};

const FEATURES_TITLE: LocStr = {
  ko: "포인트",
  en: "Highlights",
  zh: "亮点",
  ja: "ポイント",
};

const GALLERY_CAPTION: LocStr = {
  ko: "PRODUCT DETAIL",
  en: "PRODUCT DETAIL",
  zh: "PRODUCT DETAIL",
  ja: "PRODUCT DETAIL",
};

const SPECS_TITLE: LocStr = {
  ko: "제품 정보",
  en: "Product info",
  zh: "产品信息",
  ja: "商品情報",
};

const CARE_TITLE: LocStr = {
  ko: "유의사항",
  en: "Care",
  zh: "使用提示",
  ja: "注意事項",
};

const BUY_TITLE: LocStr = {
  ko: "구매 안내",
  en: "How to buy",
  zh: "购买说明",
  ja: "ご購入について",
};

const BUY_NORMAL: LocStr = {
  ko: "문의하기를 통해 옵션과 수량을 알려 주세요. 확인 후 결제·배송을 안내드립니다.",
  en: "Use Inquire to tell us options and quantity. We’ll confirm payment and shipping next.",
  zh: "请通过「咨询」告知选项与数量。确认后我们会指引付款与配送。",
  ja: "「お問い合わせ」からオプションと数量をお知らせください。確認後、お支払いと発送をご案内します。",
};

const CARE_APPAREL: LocStr = {
  ko: "찬물·단독 세탁을 권장합니다. 뒤집어서 세탁하고 건조기는 피해주세요. 사이즈는 문의 시 안내드립니다.",
  en: "Cold wash separately, inside-out. Avoid tumble drying. Ask about sizing when you inquire.",
  zh: "建议单独冷水翻面洗涤，请勿烘干。尺码请在咨询时确认。",
  ja: "冷水・単独・裏返して洗濯を推奨。乾燥機は避けて。サイズはお問い合わせ時にご案内します。",
};

const CARE_CERAMIC: LocStr = {
  ko: "전자레인지·식기세척기는 프린트 상태에 따라 권장하지 않을 수 있습니다. 부드러운 스펀지로 손세척해 주세요.",
  en: "Microwave/dishwasher may not be recommended depending on the print. Hand-wash with a soft sponge.",
  zh: "视印花情况，可能不建议微波炉/洗碗机。请用软海绵手洗。",
  ja: "プリントにより電子レンジ・食洗機は非推奨の場合があります。やわらかいスポンジで手洗いを。",
};

const CARE_PAPER: LocStr = {
  ko: "습기·직사광선을 피해 보관해 주세요. 찢어지거나 접히지 않도록 주의해 주세요.",
  en: "Keep away from moisture and direct sun. Avoid folding or tearing.",
  zh: "请远离潮湿与直射阳光，避免折叠或撕破。",
  ja: "湿気と直射日光を避けて保管を。折り曲げや破れにご注意ください。",
};

const CARE_HARD_GOODS: LocStr = {
  ko: "강한 충격과 고온을 피해 주세요. 부드러운 천으로 닦아 관리합니다.",
  en: "Avoid hard impacts and high heat. Wipe with a soft cloth.",
  zh: "请避免强烈撞击与高温。用软布擦拭保养。",
  ja: "強い衝撃と高温を避け、やわらかい布で拭いてください。",
};

/** 일반 판매 굿즈용 상세 정의 헬퍼 */
export function defineNormalGoods(input: {
  visual: ProductVisual;
  quote: LocStr;
  title: LocStr;
  lead: LocStr;
  storyTitle: LocStr;
  story: LocStr;
  features: LocFeatures;
  specs: LocSpecs;
  care: LocStr;
  buy?: LocStr;
}): ProductDetailDef {
  return {
    visual: input.visual,
    copy: L(
      input.quote,
      KICKER_GOODS,
      input.title,
      input.lead,
      input.storyTitle,
      input.story,
      FEATURES_TITLE,
      input.features,
      GALLERY_CAPTION,
      SPECS_TITLE,
      input.specs,
      CARE_TITLE,
      input.care,
      BUY_TITLE,
      input.buy ?? BUY_NORMAL,
    ),
  };
}

export const GOODS_CARE = {
  apparel: CARE_APPAREL,
  ceramic: CARE_CERAMIC,
  paper: CARE_PAPER,
  hard: CARE_HARD_GOODS,
} as const;

const GOODS_1128 = buildGoods1128(
  defineNormalGoods,
  GOODS_CARE,
) as Record<string, ProductDetailDef>;

const PRODUCTS: Record<string, ProductDetailDef> = {
  "runie-plush-keyring": {
    visual: {
      hero: "/products/plush-keyring.webp",
      secondary: "/products/plush-keyring.webp",
      heroAlt: {
        ko: "러니 플러시 키링",
        en: "Runie plush keyring",
        zh: "Runie 毛绒钥匙扣",
        ja: "Runie ぬいぐるみキーリング",
      },
    },
    copy: L(
      {
        ko: "가방에 매달려 다니는 것도 나쁘지 않아. 뛰지 않아도 되니까.",
        en: "Hanging from a bag isn't bad. I don't have to run anymore.",
        zh: "挂在包上也挺好。反正不用再跑了。",
        ja: "バッグにぶら下がるのも悪くない。もう走らなくていいから。",
      },
      {
        ko: "CRUSTORY GOODS",
        en: "CRUSTORY GOODS",
        zh: "CRUSTORY GOODS",
        ja: "CRUSTORY GOODS",
      },
      {
        ko: "혼행의 작은 동반자, 러니 플러시 키링",
        en: "A soft companion for solo travel",
        zh: "独自旅行的柔软小伙伴",
        ja: "ひとり旅の小さな同行者",
      },
      {
        ko: "부드러운 플러시 소재의 미니 키링입니다. 가방·파우치·열쇠에 달아 두면, 제주의 바람처럼 가벼운 하루가 따라옵니다.",
        en: "A palm-sized plush keyring. Clip it on and let a light Jeju breeze follow your day.",
        zh: "掌心大小的毛绒钥匙扣。挂上它，像济州的风一样轻盈陪伴你的一天。",
        ja: "手のひらサイズのプラッシュキーリング。つければ済州の風のように軽い一日がついてきます。",
      },
      {
        ko: "왜 이 키링인가요",
        en: "Why this keyring",
        zh: "为什么选它",
        ja: "このキーリングについて",
      },
      {
        ko: "은퇴한 제주 경주마 러니는 더 이상 결승선을 향해 달리지 않습니다. 대신 당신의 가방 옆에서, 천천히 가는 하루를 함께합니다. 크림과 러스트 두 가지 색으로 준비했습니다.",
        en: "Runie no longer races to a finish line. He rides along your bag through unhurried days—available in Cream and Rust.",
        zh: "退役的济州赛马 Runie 不再冲向终点。他陪在你的包旁，走过不慌不忙的日子。提供奶油色与铁锈红两色。",
        ja: "引退した済州の競走馬Runieは、もう決勝線へ走りません。代わりにバッグのそばで、ゆっくりした一日に付き合います。クリームとラストの2色。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "손에 들어오는 미니 사이즈", body: "무겁지 않아 매일 달고 다니기 좋습니다." },
          { title: "크림 / 러스트 2색", body: "가방 색에 맞춰 고를 수 있습니다." },
          { title: "바로 착용 가능", body: "키링 고리가 포함되어 있습니다." },
        ],
        en: [
          { title: "Palm-sized", body: "Light enough for everyday carry." },
          { title: "Cream / Rust", body: "Two colors to match your bag." },
          { title: "Ready to clip", body: "Metal ring included." },
        ],
        zh: [
          { title: "掌心尺寸", body: "轻巧，适合每天挂戴。" },
          { title: "奶油色 / 铁锈红", body: "可按包的颜色挑选。" },
          { title: "开箱即用", body: "含钥匙环。" },
        ],
        ja: [
          { title: "手のひらサイズ", body: "軽くて毎日つけやすい。" },
          { title: "クリーム / ラスト", body: "バッグに合わせて選べます。" },
          { title: "すぐ装着", body: "リング付き。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 플러시 키링" },
          { label: "소재", value: "폴리에스터 플러시" },
          { label: "구성", value: "키링 1개 (고리 포함)" },
          { label: "옵션", value: "색상 — 크림, 러스트" },
          { label: "판매 유형", value: "일반 판매" },
        ],
        en: [
          { label: "Name", value: "Runie plush keyring" },
          { label: "Material", value: "Polyester plush" },
          { label: "Includes", value: "1 keyring with ring" },
          { label: "Options", value: "Color — Cream, Rust" },
          { label: "Sale type", value: "Regular" },
        ],
        zh: [
          { label: "名称", value: "Runie 毛绒钥匙扣" },
          { label: "材质", value: "涤纶毛绒" },
          { label: "内容", value: "钥匙扣 1 个（含环）" },
          { label: "选项", value: "颜色 — 奶油色、铁锈红" },
          { label: "销售类型", value: "常规销售" },
        ],
        ja: [
          { label: "商品名", value: "Runie ぬいぐるみキーリング" },
          { label: "素材", value: "ポリエステルプラッシュ" },
          { label: "内容", value: "キーリング1個（リング付き）" },
          { label: "オプション", value: "カラー — クリーム、ラスト" },
          { label: "販売タイプ", value: "通常販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "물세탁은 피하고 마른 천으로 가볍게 털어 주세요. 직사광선에 오래 두면 색이 바뀔 수 있습니다. 어린아이 손에 닿지 않게 보관해 주세요.",
        en: "Avoid washing with water; dust with a dry cloth. Prolonged sunlight may fade color. Keep out of reach of small children.",
        zh: "请勿水洗，用干布轻轻掸净。长时间暴晒可能褪色。请放在儿童接触不到的地方。",
        ja: "水洗いは避け、乾いた布でほこりを払ってください。直射日光は色落ちの原因に。小さなお子さまの手の届かない場所へ。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "문의하기를 통해 옵션(색상)과 수량을 알려 주세요. 확인 후 결제·배송을 안내드립니다.",
        en: "Use Inquire to tell us color and quantity. We’ll confirm payment and shipping next.",
        zh: "请通过「咨询」告知颜色与数量。确认后我们会指引付款与配送。",
        ja: "「お問い合わせ」からカラーと数量をお知らせください。確認後、お支払いと発送をご案内します。",
      },
    ),
  },

  "runie-acrylic-keyring": {
    visual: {
      hero: "/products/acrylic-keyring.webp",
      secondary: "/products/acrylic-keyring.webp",
      heroAlt: {
        ko: "러니 아크릴 키링",
        en: "Runie acrylic keyring",
        zh: "Runie 亚克力钥匙扣",
        ja: "Runie アクリルキーリング",
      },
    },
    copy: L(
      {
        ko: "투명해서 좋아. 숨길 게 없거든. 원래 별로 없지만.",
        en: "I like being clear. Nothing to hide—not that there was much.",
        zh: "喜欢透明。没什么好藏的——本来也没多少。",
        ja: "透明なのがいい。隠すものもないし。もともと大したこともないけど。",
      },
      {
        ko: "CRUSTORY GOODS",
        en: "CRUSTORY GOODS",
        zh: "CRUSTORY GOODS",
        ja: "CRUSTORY GOODS",
      },
      {
        ko: "선명하게, 가볍게 — 러니 아크릴 키링",
        en: "Clear, light, everyday — acrylic keyring",
        zh: "清晰轻盈 — 亚克力钥匙扣",
        ja: "くっきり、軽く — アクリルキーリング",
      },
      {
        ko: "선명한 일러스트가 돋보이는 양면 아크릴 키링입니다. 가볍고 스크래치에 강해 매일 들고 다니기 좋아요.",
        en: "Double-sided acrylic with crisp illustration. Light and durable for daily carry.",
        zh: "双面亚克力，插画清晰。轻巧耐用，适合每天携带。",
        ja: "クリアなイラストの両面アクリル。軽くて傷に強く、毎日の持ち運びに。",
      },
      {
        ko: "디자인 이야기",
        en: "About the design",
        zh: "设计故事",
        ja: "デザインについて",
      },
      {
        ko: "기본 디자인과 제주 무드를 담은 버전 두 가지를 준비했습니다. 투명한 아크릴 사이로 비치는 러니의 표정이 포인트입니다.",
        en: "Two designs: Basic and Jeju mood. Runie’s expression shows through clear acrylic.",
        zh: "提供基础款与济州氛围款。透明亚克力中透出的 Runie 表情是亮点。",
        ja: "ベーシックと済州ムードの2デザイン。クリアアクリル越しのRunieの表情がポイントです。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "양면 인쇄", body: "앞뒤로 일러스트가 선명합니다." },
          { title: "기본 / 제주", body: "취향에 맞는 디자인을 고르세요." },
          { title: "메탈 링 포함", body: "열쇠·가방에 바로 연결할 수 있습니다." },
        ],
        en: [
          { title: "Double-sided print", body: "Crisp artwork on both sides." },
          { title: "Basic / Jeju", body: "Pick the mood you like." },
          { title: "Metal ring included", body: "Clip to keys or bags right away." },
        ],
        zh: [
          { title: "双面印刷", body: "正反插画都清晰。" },
          { title: "基础 / 济州", body: "按喜好选择设计。" },
          { title: "含金属环", body: "可直接挂钥匙或包。" },
        ],
        ja: [
          { title: "両面プリント", body: "表裏ともにくっきり。" },
          { title: "ベーシック / 済州", body: "好みのデザインを選べます。" },
          { title: "メタルリング付き", body: "鍵やバッグにすぐつけられます。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 아크릴 키링" },
          { label: "소재", value: "아크릴 + 메탈 링" },
          { label: "구성", value: "키링 1개" },
          { label: "옵션", value: "디자인 — 기본, 제주" },
          { label: "판매 유형", value: "일반 판매" },
        ],
        en: [
          { label: "Name", value: "Runie acrylic keyring" },
          { label: "Material", value: "Acrylic + metal ring" },
          { label: "Includes", value: "1 keyring" },
          { label: "Options", value: "Design — Basic, Jeju" },
          { label: "Sale type", value: "Regular" },
        ],
        zh: [
          { label: "名称", value: "Runie 亚克力钥匙扣" },
          { label: "材质", value: "亚克力 + 金属环" },
          { label: "内容", value: "钥匙扣 1 个" },
          { label: "选项", value: "设计 — 基础、济州" },
          { label: "销售类型", value: "常规销售" },
        ],
        ja: [
          { label: "商品名", value: "Runie アクリルキーリング" },
          { label: "素材", value: "アクリル + メタルリング" },
          { label: "内容", value: "キーリング1個" },
          { label: "オプション", value: "デザイン — ベーシック、済州" },
          { label: "販売タイプ", value: "通常販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "날카로운 물건과의 마찰을 피해 주세요. 알코올로 강하게 닦으면 인쇄가 손상될 수 있습니다.",
        en: "Avoid sharp friction. Strong alcohol wipes may damage the print.",
        zh: "请避免与尖锐物摩擦。用酒精用力擦拭可能损伤印刷。",
        ja: "鋭利なものとの摩擦は避けてください。アルコールで強く拭くとプリントが傷むことがあります。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "문의하기에서 디자인(기본/제주)과 수량을 남겨 주세요. 재고 확인 후 안내드립니다.",
        en: "Tell us design (Basic/Jeju) and quantity via Inquire. We’ll confirm stock next.",
        zh: "请在咨询中留下设计（基础/济州）与数量。确认库存后联系您。",
        ja: "お問い合わせでデザイン（ベーシック/済州）と数量をお知らせください。在庫確認後ご案内します。",
      },
    ),
  },

  "runie-sticker-pack": {
    visual: {
      hero: "/products/sticker.webp",
      secondary: "/products/sticker.webp",
      heroAlt: {
        ko: "러니 스티커 팩",
        en: "Runie sticker pack",
        zh: "Runie 贴纸套装",
        ja: "Runie ステッカーパック",
      },
    },
    copy: L(
      {
        ko: "아무 데나 붙여. 거기가 오늘의 결승선 아닌 곳이야.",
        en: "Stick them anywhere. That's today's non-finish line.",
        zh: "随便贴。那里就是今天的非终点。",
        ja: "どこにでも貼って。そこが今日の決勝線じゃない場所だよ。",
      },
      {
        ko: "CRUSTORY GOODS",
        en: "CRUSTORY GOODS",
        zh: "CRUSTORY GOODS",
        ja: "CRUSTORY GOODS",
      },
      {
        ko: "여행 기록에 붙이는 작은 말들",
        en: "Little marks for travel notes",
        zh: "贴在旅行记录上的小记号",
        ja: "旅の記録に貼る小さな言葉",
      },
      {
        ko: "여행 노트와 캐리어, 텀블러에 붙이는 러니 스티커 6종 세트. 하루의 장면을 가볍게 표시해 보세요.",
        en: "A 6-piece sticker set for notebooks, luggage, and tumblers. Mark the day’s scenes lightly.",
        zh: "可贴在笔记、行李箱与随行杯上的 6 件套。轻轻标记一天的场景。",
        ja: "ノート・キャリー・タンブラーに。6種セットでその日のシーンを軽くマーク。",
      },
      {
        ko: "어떻게 쓰나요",
        en: "How to use",
        zh: "怎么用",
        ja: "使い方",
      },
      {
        ko: "다이어리의 빈칸, 캐리어의 손잡이, 노트북 모서리. 거기가 오늘의 ‘결승선 아닌 곳’이 됩니다. 방수 코팅으로 일상 사용에 강합니다.",
        en: "Diary blanks, luggage handles, laptop corners—today’s non-finish line. Water-resistant film for daily use.",
        zh: "手账空白、行李箱拉手、笔记本边角——都是今天的非终点。防水覆膜，日常更耐用。",
        ja: "日記の余白、キャリーの取っ手、ノートの端。そこが今日の「決勝線じゃない場所」。耐水コーティングで日常使いに強いです。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "6종 세트", body: "표정과 장면이 다른 스티커를 모았습니다." },
          { title: "방수 코팅", body: "일상 스크래치와 가벼운 물에 강합니다." },
          { title: "어디에나", body: "노트·캐리어·텀블러에 적합합니다." },
        ],
        en: [
          { title: "6 designs", body: "Different faces and scenes in one pack." },
          { title: "Water-resistant", body: "Holds up to light moisture and daily wear." },
          { title: "Anywhere", body: "Notes, luggage, tumblers." },
        ],
        zh: [
          { title: "6 种一套", body: "不同表情与场景。" },
          { title: "防水覆膜", body: "更耐日常刮擦与轻触水。" },
          { title: "随处可贴", body: "适合笔记、行李箱、随行杯。" },
        ],
        ja: [
          { title: "6種セット", body: "表情とシーンの違いを集めました。" },
          { title: "耐水コート", body: "日常の擦れや軽い水に強い。" },
          { title: "どこにでも", body: "ノート・キャリー・タンブラーに。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 스티커 팩" },
          { label: "구성", value: "스티커 6장" },
          { label: "용도", value: "다이어리 / 캐리어 / 굿즈" },
          { label: "판매 유형", value: "일반 판매" },
        ],
        en: [
          { label: "Name", value: "Runie sticker pack" },
          { label: "Includes", value: "6 stickers" },
          { label: "Use", value: "Diary / luggage / goods" },
          { label: "Sale type", value: "Regular" },
        ],
        zh: [
          { label: "名称", value: "Runie 贴纸套装" },
          { label: "内容", value: "贴纸 6 张" },
          { label: "用途", value: "手账 / 行李箱 / 周边" },
          { label: "销售类型", value: "常规销售" },
        ],
        ja: [
          { label: "商品名", value: "Runie ステッカーパック" },
          { label: "内容", value: "ステッカー6枚" },
          { label: "用途", value: "日記 / キャリー / グッズ" },
          { label: "販売タイプ", value: "通常販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "부착 전 표면의 먼지를 닦아 주세요. 한번 붙인 뒤에는 재부착이 어려울 수 있습니다.",
        en: "Wipe dust before applying. Repositioning after sticking may be difficult.",
        zh: "粘贴前请擦净灰尘。贴上后可能难以重贴。",
        ja: "貼る前にほこりを拭いてください。一度貼ると貼り直しが難しい場合があります。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "수량과 함께 문의해 주세요. 여러 세트 구매도 가능합니다.",
        en: "Inquire with quantity. Multi-pack orders are welcome.",
        zh: "请告知数量。也支持多套购买。",
        ja: "数量を添えてお問い合わせください。複数セットもOKです。",
      },
    ),
  },

  "runie-postcard-set": {
    visual: {
      hero: "/products/postcard.webp",
      secondary: "/products/postcard.webp",
      heroAlt: {
        ko: "러니 엽서 세트",
        en: "Runie postcard set",
        zh: "Runie 明信片套装",
        ja: "Runie ポストカードセット",
      },
    },
    copy: L(
      {
        ko: "보내도 되고, 안 보내도 돼. 써 두는 것만으로 충분할 때도 있어.",
        en: "Send it—or don't. Sometimes writing it down is enough.",
        zh: "寄也可以，不寄也可以。有时写下来就够了。",
        ja: "送ってもいいし、送らなくてもいい。書いておくだけで十分なときもある。",
      },
      {
        ko: "CRUSTORY GOODS",
        en: "CRUSTORY GOODS",
        zh: "CRUSTORY GOODS",
        ja: "CRUSTORY GOODS",
      },
      {
        ko: "혼행의 장면을 남겨 두세요",
        en: "Keep a scene from your solo trip",
        zh: "留下独自旅行的一幕",
        ja: "ひとり旅の場面を残して",
      },
      {
        ko: "제주 풍경과 러니가 담긴 엽서 4장 세트. 무광 인쇄로 조용히 잘 읽히는 질감입니다.",
        en: "Four postcards with Jeju scenery and Runie. Matte print with a quiet, readable texture.",
        zh: "含济州风景与 Runie 的明信片 4 件套。哑光印刷，质感安静好读。",
        ja: "済州の景色とRunieのポストカード4枚。マット印刷で静かに読みやすい質感です。",
      },
      {
        ko: "보내는 일, 남기는 일",
        en: "To send—or to keep",
        zh: "寄出，或留下",
        ja: "送ることも、残すことも",
      },
      {
        ko: "누군가에게 보내도 좋고, 책상 위에 세워 두어도 좋습니다. 혼자 떠난 여행의 문장을 한 장에 담아 보세요.",
        en: "Mail one, or stand one on your desk. Put a sentence from your solo trip on a single card.",
        zh: "寄给别人也好，立在桌上也好。把独自旅行的一句话写在一张卡上。",
        ja: "誰かに送っても、机に立てても。ひとり旅の一文を一枚にのせてみて。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "4장 세트", body: "서로 다른 풍경과 러니 컷." },
          { title: "무광 아트지", body: "지문이 덜 묻고 차분한 질감." },
          { title: "엽서·액자 겸용", body: "보내거나, 간직하거나." },
        ],
        en: [
          { title: "Set of 4", body: "Different scenes and Runie cuts." },
          { title: "Matte art paper", body: "Less smudge, calm texture." },
          { title: "Mail or frame", body: "Send it—or keep it." },
        ],
        zh: [
          { title: "4 件套", body: "不同风景与 Runie 画面。" },
          { title: "哑光艺术纸", body: "不易留指纹，质感沉静。" },
          { title: "可寄可藏", body: "寄出，或收藏装框。" },
        ],
        ja: [
          { title: "4枚セット", body: "景色とRunieカットの違い。" },
          { title: "マットアート紙", body: "指紋がつきにくく落ち着いた質感。" },
          { title: "送る／飾る", body: "郵送にも保管にも。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 엽서 세트" },
          { label: "구성", value: "엽서 4장" },
          { label: "용지", value: "무광 아트지" },
          { label: "판매 유형", value: "일반 판매" },
        ],
        en: [
          { label: "Name", value: "Runie postcard set" },
          { label: "Includes", value: "4 postcards" },
          { label: "Paper", value: "Matte art paper" },
          { label: "Sale type", value: "Regular" },
        ],
        zh: [
          { label: "名称", value: "Runie 明信片套装" },
          { label: "内容", value: "明信片 4 张" },
          { label: "纸张", value: "哑光艺术纸" },
          { label: "销售类型", value: "常规销售" },
        ],
        ja: [
          { label: "商品名", value: "Runie ポストカードセット" },
          { label: "内容", value: "ポストカード4枚" },
          { label: "用紙", value: "マットアート紙" },
          { label: "販売タイプ", value: "通常販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "습기가 많은 곳에 오래 두지 마세요. 젖은 손으로 만지면 잉크가 번질 수 있습니다.",
        en: "Keep away from humidity. Wet hands may smear the ink.",
        zh: "请勿长期放在潮湿处。湿手触碰可能导致墨迹晕染。",
        ja: "湿気の多い場所での保管は避けてください。濡れた手で触るとインクがにじむことがあります。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "세트 단위로 판매합니다. 문의하기에서 수량을 알려 주세요.",
        en: "Sold as a set. Tell us quantity via Inquire.",
        zh: "按套装销售。请在咨询中告知数量。",
        ja: "セット販売です。お問い合わせで数量をお知らせください。",
      },
    ),
  },

  "runie-travel-notebook": {
    visual: {
      hero: "/products/notebook.svg",
      secondary: "/products/notebook.svg",
      heroAlt: {
        ko: "러니 여행노트",
        en: "Runie travel notebook",
        zh: "Runie 旅行笔记本",
        ja: "Runie トラベルノート",
      },
    },
    copy: L(
      {
        ko: "빈칸이 많아도 괜찮아. 여긴 결승선 없어.",
        en: "Blank pages are fine. There's no finish line here.",
        zh: "空白多也没关系。这里没有终点线。",
        ja: "余白が多くても大丈夫。ここには決勝線はないから。",
      },
      {
        ko: "PREORDER",
        en: "PREORDER",
        zh: "PREORDER",
        ja: "PREORDER",
      },
      {
        ko: "‘여긴 결승선 없어’를 표지에",
        en: "“No finish line here” on the cover",
        zh: "封面写着「这里没有终点线」",
        ja: "表紙に「ここには決勝線はない」",
      },
      {
        ko: "혼행 기록을 위한 A5 노트. 천천히 적어 가는 하루를 위해 여백이 넉넉합니다. 커버는 레드 / 차콜.",
        en: "An A5 notebook for solo-travel notes. Generous space for slow days. Covers: Red / Charcoal.",
        zh: "记录独自旅行的 A5 笔记本。为慢慢写下的日子留白。封面：红 / 炭灰。",
        ja: "ひとり旅の記録のためのA5ノート。ゆっくり書く日のための余白。カバーはレッド / チャコール。",
      },
      {
        ko: "예약 판매 안내",
        en: "About this preorder",
        zh: "预售说明",
        ja: "予約販売について",
      },
      {
        ko: "제작 일정에 따라 출고됩니다. 커버 색상을 선택해 문의해 주세요. 공지된 일정은 카카오 채널에서도 확인할 수 있습니다.",
        en: "Ships on the production schedule. Inquire with cover color. Dates are also posted on Kakao Channel.",
        zh: "按制作进度发货。请选择封面颜色后咨询。日程也可在 Kakao 频道查看。",
        ja: "制作スケジュールに沿って発送します。カバー色を選んでお問い合わせを。日程はカカオチャンネルでも確認できます。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "A5 사이즈", body: "가방에 넣기 좋은 휴대 크기." },
          { title: "레드 / 차콜 커버", body: "두 가지 무드 중 선택." },
          { title: "무지 + 라인", body: "자유롭게, 또는 가지런히." },
        ],
        en: [
          { title: "A5 size", body: "Easy to carry in a bag." },
          { title: "Red / Charcoal", body: "Two cover moods." },
          { title: "Blank + lined", body: "Freeform or neat notes." },
        ],
        zh: [
          { title: "A5 尺寸", body: "方便放进包里。" },
          { title: "红 / 炭灰封面", body: "两种氛围可选。" },
          { title: "空白 + 横线", body: "随性或整齐都行。" },
        ],
        ja: [
          { title: "A5サイズ", body: "バッグに入れやすい。" },
          { title: "レッド / チャコール", body: "2つのカバームード。" },
          { title: "無地＋罫線", body: "自由に、またはきちんと。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 여행노트" },
          { label: "사이즈", value: "A5" },
          { label: "구성", value: "노트 1권" },
          { label: "옵션", value: "커버 — 레드, 차콜" },
          { label: "판매 유형", value: "예약 판매" },
        ],
        en: [
          { label: "Name", value: "Runie travel notebook" },
          { label: "Size", value: "A5" },
          { label: "Includes", value: "1 notebook" },
          { label: "Options", value: "Cover — Red, Charcoal" },
          { label: "Sale type", value: "Preorder" },
        ],
        zh: [
          { label: "名称", value: "Runie 旅行笔记本" },
          { label: "尺寸", value: "A5" },
          { label: "内容", value: "笔记本 1 本" },
          { label: "选项", value: "封面 — 红、炭灰" },
          { label: "销售类型", value: "预售" },
        ],
        ja: [
          { label: "商品名", value: "Runie トラベルノート" },
          { label: "サイズ", value: "A5" },
          { label: "内容", value: "ノート1冊" },
          { label: "オプション", value: "カバー — レッド、チャコール" },
          { label: "販売タイプ", value: "予約販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "표지는 물기에 약합니다. 예약 상품으로 출고 일정이 안내됩니다.",
        en: "Keep the cover dry. Preorder—shipping dates will be announced.",
        zh: "封面怕水。预售商品，发货时间另行通知。",
        ja: "カバーは水に弱いです。予約商品のため発送日は別途ご案内します。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "커버 색상과 수량을 문의에 남겨 주세요. 예약 확정 후 결제를 안내합니다.",
        en: "Leave cover color and quantity in Inquire. We’ll confirm the preorder and payment.",
        zh: "请在咨询中留下封面颜色与数量。确认预售后指引付款。",
        ja: "カバー色と数量をお問い合わせへ。予約確定後お支払いをご案内します。",
      },
    ),
  },

  "runie-tee-charcoal": {
    visual: {
      hero: "/products/tee-charcoal.webp",
      secondary: "/products/tee-charcoal-wear.webp",
      tertiary: "/products/tee-charcoal-print.webp",
      heroAlt: {
        ko: "러니 티셔츠 차콜",
        en: "Runie tee — charcoal",
        zh: "Runie T恤 · 炭灰",
        ja: "Runie Tシャツ — チャコール",
      },
    },
    copy: L(
      {
        ko: "입는다고 빨라지진 않아. 그게 좋은 거야.",
        en: "Wearing it won't make you faster. That's the point.",
        zh: "穿上也跑不快。这才好。",
        ja: "着たからって速くはならない。それがいいんだ。",
      },
      {
        ko: "PREORDER · APPAREL",
        en: "PREORDER · APPAREL",
        zh: "PREORDER · APPAREL",
        ja: "PREORDER · APPAREL",
      },
      {
        ko: "워싱 차콜, 러니와 CRUSTORY",
        en: "Washed charcoal with Runie & CRUSTORY",
        zh: "水洗炭灰，印有 Runie 与 CRUSTORY",
        ja: "ウォッシュドチャコールにRunieとCRUSTORY",
      },
      {
        ko: "러니 얼굴과 CRUSTORY 로고를 앞면에 프린트한 워싱 차콜 반팔. 하루를 천천히 입을 수 있는 여유 핏입니다.",
        en: "Washed charcoal tee with Runie and the CRUSTORY logo up front. A relaxed fit for unhurried days.",
        zh: "正面印有 Runie 与 CRUSTORY 的水洗炭灰短袖。宽松版型，适合慢慢过的一天。",
        ja: "RunieとCRUSTORYロゴのウォッシュドチャコール半袖。ゆっくりした一日に合うゆったりフィット。",
      },
      {
        ko: "착용감",
        en: "The feel",
        zh: "穿着感",
        ja: "着心地",
      },
      {
        ko: "너무 타이트하지 않은 실루엣으로, 여행길이나 일상에서 부담 없이 입을 수 있게 만들었습니다. 프린트 디테일은 세 번째 컷에서 확인해 보세요.",
        en: "Not too tight—built for travel days and easy everyday wear. Check the third shot for print detail.",
        zh: "版型不过紧，适合旅途与日常。印花细节见第三张图。",
        ja: "きつすぎないシルエットで旅にも日常にも。プリントディテールは3枚目で。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "워싱 차콜 원단", body: "차분한 톤의 반팔 티." },
          { title: "앞면 프린트", body: "러니 + CRUSTORY 로고." },
          { title: "여유 실루엣", body: "오버핏에 가까운 편안함." },
        ],
        en: [
          { title: "Washed charcoal", body: "A calm short-sleeve tee." },
          { title: "Front print", body: "Runie + CRUSTORY logo." },
          { title: "Relaxed fit", body: "Near-oversized comfort." },
        ],
        zh: [
          { title: "水洗炭灰", body: "沉静色调短袖。" },
          { title: "正面印花", body: "Runie + CRUSTORY。" },
          { title: "宽松版型", body: "接近 oversized 的舒适。" },
        ],
        ja: [
          { title: "ウォッシュドチャコール", body: "落ち着いた半袖。" },
          { title: "フロントプリント", body: "Runie + CRUSTORY。" },
          { title: "ゆったりシルエット", body: "オーバー気味の着心地。" },
        ],
      },
      {
        ko: "LOOK & DETAIL",
        en: "LOOK & DETAIL",
        zh: "LOOK & DETAIL",
        ja: "LOOK & DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 티셔츠 차콜" },
          { label: "소재", value: "코튼 혼방" },
          { label: "색상", value: "차콜" },
          { label: "판매 유형", value: "예약 판매" },
        ],
        en: [
          { label: "Name", value: "Runie tee — charcoal" },
          { label: "Material", value: "Cotton blend" },
          { label: "Color", value: "Charcoal" },
          { label: "Sale type", value: "Preorder" },
        ],
        zh: [
          { label: "名称", value: "Runie T恤 · 炭灰" },
          { label: "材质", value: "棉混纺" },
          { label: "颜色", value: "炭灰" },
          { label: "销售类型", value: "预售" },
        ],
        ja: [
          { label: "商品名", value: "Runie Tシャツ — チャコール" },
          { label: "素材", value: "コットン混" },
          { label: "カラー", value: "チャコール" },
          { label: "販売タイプ", value: "予約販売" },
        ],
      },
      {
        ko: "세탁 안내",
        en: "Care",
        zh: "洗涤说明",
        ja: "お手入れ",
      },
      {
        ko: "첫 세탁은 단독·뒤집어서 찬물 세탁을 권장합니다. 건조기 사용은 피해주세요. 사이즈는 문의 시 안내드립니다.",
        en: "First wash: cold, inside-out, separately. Avoid tumble drying. Ask about sizing when you inquire.",
        zh: "首次建议单独翻面冷水洗。请勿烘干。尺码请在咨询时确认。",
        ja: "初回は裏返して冷水・単独洗いを推奨。乾燥機は避けて。サイズはお問い合わせ時にご案内します。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "예약 상품입니다. 사이즈·수량을 문의에 남겨 주세요. 출고 일정을 안내드립니다.",
        en: "Preorder item. Leave size and quantity in Inquire—we’ll share the shipping schedule.",
        zh: "预售商品。请在咨询中留下尺码与数量，我们会告知发货安排。",
        ja: "予約商品です。サイズと数量をお問い合わせへ。発送スケジュールをご案内します。",
      },
    ),
  },

  "runie-carrot-tee-white": {
    visual: {
      hero: "/products/tee-white.webp",
      secondary: "/products/tee-white-wear.webp",
      heroAlt: {
        ko: "러니 당근 티셔츠 화이트",
        en: "Runie carrot tee — white",
        zh: "Runie 胡萝卜 T恤 · 白色",
        ja: "Runie にんじんTシャツ — ホワイト",
      },
    },
    copy: L(
      {
        ko: "당근은 내가 다 먹었어. 티셔츠에 있는 건 그림이야.",
        en: "I ate all the carrots. The ones on the tee are just drawings.",
        zh: "胡萝卜我都吃光了。T恤上的是画。",
        ja: "にんじんは全部食べた。Tシャツにあるのは絵だよ。",
      },
      {
        ko: "PREORDER · APPAREL",
        en: "PREORDER · APPAREL",
        zh: "PREORDER · APPAREL",
        ja: "PREORDER · APPAREL",
      },
      {
        ko: "러니와 당근 아홉 칸",
        en: "Runie and nine carrots",
        zh: "Runie 与九格胡萝卜",
        ja: "Runieとにんじん九マス",
      },
      {
        ko: "CRUSTORY 로고 아래 러니와 당근 그리드를 프린트한 화이트 반팔. 가벼운 유머를 입은 기분입니다.",
        en: "White tee with Runie and a carrot grid under the CRUSTORY logo. Wear a little humor.",
        zh: "CRUSTORY 标志下印有 Runie 与胡萝卜网格的白色短袖。像穿上一点幽默。",
        ja: "CRUSTORYロゴの下にRunieとにんじんグリッド。ちょっとしたユーモアを着た気分。",
      },
      {
        ko: "화이트 티의 매력",
        en: "Why white",
        zh: "为什么是白色",
        ja: "ホワイトの魅力",
      },
      {
        ko: "깨끗한 화이트 원단 위에 당근 아홉 칸이 또렷하게 올라갑니다. 착용컷에서 실루엣을 확인해 보세요.",
        en: "Nine carrot panels sit crisp on clean white fabric. Check the wear shot for silhouette.",
        zh: "干净白布上，九格胡萝卜清晰呈现。版型请看上身图。",
        ja: "クリーンなホワイトににんじん九マスがくっきり。シルエットは着用カットで。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "화이트 코튼", body: "데일리로 입기 좋은 기본 티." },
          { title: "당근 그리드 프린트", body: "러니의 유머가 한가득." },
          { title: "캐주얼 핏", body: "남녀 모두 편하게." },
        ],
        en: [
          { title: "White cotton", body: "An easy everyday tee." },
          { title: "Carrot grid print", body: "Runie’s humor up front." },
          { title: "Casual fit", body: "Easy for anyone." },
        ],
        zh: [
          { title: "白色棉质", body: "适合日常的基础短袖。" },
          { title: "胡萝卜网格印花", body: "满满的 Runie 幽默。" },
          { title: "休闲版型", body: "男女都好穿。" },
        ],
        ja: [
          { title: "ホワイトコットン", body: "デイリーに使いやすい。" },
          { title: "にんじんグリッド", body: "Runieのユーモアを正面に。" },
          { title: "カジュアルフィット", body: "どなたでも着やすい。" },
        ],
      },
      {
        ko: "LOOK",
        en: "LOOK",
        zh: "LOOK",
        ja: "LOOK",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 당근 티셔츠 화이트" },
          { label: "소재", value: "코튼" },
          { label: "색상", value: "화이트" },
          { label: "판매 유형", value: "예약 판매" },
        ],
        en: [
          { label: "Name", value: "Runie carrot tee — white" },
          { label: "Material", value: "Cotton" },
          { label: "Color", value: "White" },
          { label: "Sale type", value: "Preorder" },
        ],
        zh: [
          { label: "名称", value: "Runie 胡萝卜 T恤 · 白色" },
          { label: "材质", value: "棉" },
          { label: "颜色", value: "白色" },
          { label: "销售类型", value: "预售" },
        ],
        ja: [
          { label: "商品名", value: "Runie にんじんTシャツ — ホワイト" },
          { label: "素材", value: "コットン" },
          { label: "カラー", value: "ホワイト" },
          { label: "販売タイプ", value: "予約販売" },
        ],
      },
      {
        ko: "세탁 안내",
        en: "Care",
        zh: "洗涤说明",
        ja: "お手入れ",
      },
      {
        ko: "진한 세제·표백제는 피하고 뒤집어서 세탁해 주세요. 예약 상품으로 출고 일정이 안내됩니다.",
        en: "Avoid harsh detergent or bleach; wash inside-out. Preorder—shipping dates announced later.",
        zh: "请避免强效洗涤剂与漂白剂，翻面洗涤。预售，发货时间另行通知。",
        ja: "強い洗剤や漂白剤は避け、裏返して洗濯を。予約商品のため発送日は別途ご案内します。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "사이즈와 수량을 문의에 남겨 주세요. 예약 확정 후 결제를 안내합니다.",
        en: "Leave size and quantity in Inquire. We’ll confirm the preorder and payment.",
        zh: "请在咨询中留下尺码与数量。确认预售后指引付款。",
        ja: "サイズと数量をお問い合わせへ。予約確定後お支払いをご案内します。",
      },
    ),
  },

  "runie-mug": {
    visual: {
      hero: "/products/mug.webp",
      secondary: "/products/mug.webp",
      heroAlt: {
        ko: "러니 머그컵",
        en: "Runie mug",
        zh: "Runie 马克杯",
        ja: "Runie マグカップ",
      },
    },
    copy: L(
      {
        ko: "천천히 마셔. 식어도 괜찮아.",
        en: "Drink slowly. It's fine if it cools.",
        zh: "慢慢喝。凉了也没关系。",
        ja: "ゆっくり飲んで。冷めてもいいよ。",
      },
      {
        ko: "PREORDER · GOODS",
        en: "PREORDER · GOODS",
        zh: "PREORDER · GOODS",
        ja: "PREORDER · GOODS",
      },
      {
        ko: "러니 얼굴이 그려진 화이트 머그",
        en: "A white mug with Runie’s face",
        zh: "印有 Runie 面孔的白色马克杯",
        ja: "Runieの顔が描かれたホワイトマグ",
      },
      {
        ko: "아침 커피부터 저녁 차까지. 하루의 속도를 한 박자 늦춰 주는 화이트 머그컵입니다. 용량 약 300ml.",
        en: "From morning coffee to evening tea. A white mug that slows the day a beat. Approx. 300ml.",
        zh: "从早晨咖啡到傍晚茶。把一天节奏放慢一拍的白色马克杯。约 300ml。",
        ja: "朝のコーヒーから夜のティーまで。一日のテンポをひとつ落とすホワイトマグ。約300ml。",
      },
      {
        ko: "테이블 위의 러니",
        en: "Runie on the table",
        zh: "桌上的 Runie",
        ja: "テーブルの上のRunie",
      },
      {
        ko: "단순한 화이트 도자기에 러니의 표정을 담았습니다. 선물이거나, 나만의 컵으로도 좋습니다. 예약 제작 상품입니다.",
        en: "Runie’s expression on simple white ceramic. A gift—or just yours. Made to preorder.",
        zh: "简洁白瓷上印着 Runie 的表情。可作礼物，也可留给自己。预约定制。",
        ja: "シンプルなホワイト磁器にRunieの表情を。ギフトにも自分用にも。予約制作です。",
      },
      {
        ko: "포인트",
        en: "Highlights",
        zh: "亮点",
        ja: "ポイント",
      },
      {
        ko: [
          { title: "화이트 세라믹", body: "깔끔한 기본 머그 형태." },
          { title: "러니 페이스 프린트", body: "매일 마주치는 작은 유머." },
          { title: "약 300ml", body: "커피·티에 알맞은 용량." },
        ],
        en: [
          { title: "White ceramic", body: "A clean classic mug shape." },
          { title: "Runie face print", body: "A little humor every morning." },
          { title: "Approx. 300ml", body: "Right for coffee or tea." },
        ],
        zh: [
          { title: "白色陶瓷", body: "简洁经典杯型。" },
          { title: "Runie 面孔印花", body: "每天见面的小幽默。" },
          { title: "约 300ml", body: "适合咖啡与茶。" },
        ],
        ja: [
          { title: "ホワイトセラミック", body: "すっきりした定番フォルム。" },
          { title: "Runieフェイス", body: "毎朝ちょっとしたユーモア。" },
          { title: "約300ml", body: "コーヒーにもティーにも。" },
        ],
      },
      {
        ko: "PRODUCT DETAIL",
        en: "PRODUCT DETAIL",
        zh: "PRODUCT DETAIL",
        ja: "PRODUCT DETAIL",
      },
      {
        ko: "제품 정보",
        en: "Product info",
        zh: "产品信息",
        ja: "商品情報",
      },
      {
        ko: [
          { label: "상품명", value: "러니 머그컵" },
          { label: "소재", value: "도자기" },
          { label: "용량", value: "약 300ml" },
          { label: "판매 유형", value: "예약 판매" },
        ],
        en: [
          { label: "Name", value: "Runie mug" },
          { label: "Material", value: "Ceramic" },
          { label: "Capacity", value: "Approx. 300ml" },
          { label: "Sale type", value: "Preorder" },
        ],
        zh: [
          { label: "名称", value: "Runie 马克杯" },
          { label: "材质", value: "陶瓷" },
          { label: "容量", value: "约 300ml" },
          { label: "销售类型", value: "预售" },
        ],
        ja: [
          { label: "商品名", value: "Runie マグカップ" },
          { label: "素材", value: "磁器" },
          { label: "容量", value: "約300ml" },
          { label: "販売タイプ", value: "予約販売" },
        ],
      },
      {
        ko: "유의사항",
        en: "Care",
        zh: "使用提示",
        ja: "注意事項",
      },
      {
        ko: "전자레인지·식기세척기는 프린트 상태에 따라 권장하지 않을 수 있습니다. 부드러운 스펀지로 손세척해 주세요.",
        en: "Microwave/dishwasher may not be recommended depending on the print. Hand-wash with a soft sponge.",
        zh: "视印花情况，可能不建议微波炉/洗碗机。请用软海绵手洗。",
        ja: "プリントにより電子レンジ・食洗機は非推奨の場合があります。やわらかいスポンジで手洗いを。",
      },
      {
        ko: "구매 안내",
        en: "How to buy",
        zh: "购买说明",
        ja: "ご購入について",
      },
      {
        ko: "예약 상품입니다. 수량을 문의에 남겨 주시면 출고 일정을 안내드립니다.",
        en: "Preorder item. Leave quantity in Inquire and we’ll share the shipping schedule.",
        zh: "预售商品。请在咨询中留下数量，我们会告知发货安排。",
        ja: "予約商品です。数量をお問い合わせへ。発送スケジュールをご案内します。",
      },
    ),
  },

  ...GOODS_1128,
};

export function getProductDetailFields(slug: string) {
  const def = PRODUCTS[slug];
  if (!def) {
    return {
      detailHtml: "",
      detailHtmlI18n: "{}",
      detailCss: DETAIL_CSS,
    };
  }

  const locales: DetailLocale[] = ["ko", "en", "zh", "ja"];
  return {
    detailHtml: locales
      .map((locale) => buildDetailHtml(def.copy[locale], def.visual, locale))
      .join("\n"),
    detailHtmlI18n: "{}",
    detailCss: DETAIL_CSS,
  };
}

export function listDetailSlugs() {
  return Object.keys(PRODUCTS);
}
