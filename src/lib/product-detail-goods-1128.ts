/** 1128 신규 굿즈 17종 — 상세 페이지 카피 (ko/en/zh/ja) */

type DetailLocale = "ko" | "en" | "zh" | "ja";
type LocStr = Record<DetailLocale, string>;
type LocFeatures = Record<DetailLocale, { title: string; body: string }[]>;
type LocSpecs = Record<DetailLocale, { label: string; value: string }[]>;

type ProductVisual = {
  hero: string;
  secondary?: string;
  tertiary?: string;
  heroAlt: Record<DetailLocale, string>;
};

type DefineNormalGoods = (input: {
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
}) => unknown;

type GoodsCare = {
  apparel: LocStr;
  ceramic: LocStr;
  paper: LocStr;
  hard: LocStr;
};

function saleNormal(): LocSpecs {
  return {
    ko: [{ label: "판매 유형", value: "일반 판매" }],
    en: [{ label: "Sale type", value: "Regular" }],
    zh: [{ label: "销售类型", value: "常规销售" }],
    ja: [{ label: "販売タイプ", value: "通常販売" }],
  };
}

function specs(
  rows: {
    ko: { label: string; value: string };
    en: { label: string; value: string };
    zh: { label: string; value: string };
    ja: { label: string; value: string };
  }[],
): LocSpecs {
  const base = saleNormal();
  return {
    ko: [...rows.map((r) => r.ko), ...base.ko],
    en: [...rows.map((r) => r.en), ...base.en],
    zh: [...rows.map((r) => r.zh), ...base.zh],
    ja: [...rows.map((r) => r.ja), ...base.ja],
  };
}

function nameRow(
  ko: string,
  en: string,
  zh: string,
  ja: string,
): {
  ko: { label: string; value: string };
  en: { label: string; value: string };
  zh: { label: string; value: string };
  ja: { label: string; value: string };
} {
  return {
    ko: { label: "상품명", value: ko },
    en: { label: "Name", value: en },
    zh: { label: "名称", value: zh },
    ja: { label: "商品名", value: ja },
  };
}

export function buildGoods1128(
  defineNormalGoods: DefineNormalGoods,
  care: GoodsCare,
) {
  return {
    "runie-mug-peek": defineNormalGoods({
      visual: {
        hero: "/products/mug-peek.webp",
        secondary: "/products/mug-peek.webp",
        heroAlt: {
          ko: "러니 피크 머그",
          en: "Runie peek mug",
          zh: "Runie 探头马克杯",
          ja: "Runie ピークマグ",
        },
      },
      quote: {
        ko: "천천히 마셔. 난 여기서 보고 있을게.",
        en: "Drink slowly. I’ll be watching from here.",
        zh: "慢慢喝。我会在这里看着。",
        ja: "ゆっくり飲んで。僕はここで見てるから。",
      },
      title: {
        ko: "난간 너머로 올려다보는 러니 피크 머그",
        en: "Runie peeking over the rim",
        zh: "从栏杆探头张望的 Runie 马克杯",
        ja: "欄干の向こうから見上げるピークマグ",
      },
      lead: {
        ko: "올리브 톤 머그에 난간 너머로 올려다보는 러니 그래픽을 담았습니다. 하루의 속도를 한 박자 늦춰 주는 컵입니다.",
        en: "An olive-tone mug with Runie peeking over a railing. A cup that slows the day a beat.",
        zh: "橄榄色马克杯上印着从栏杆探头的 Runie。把一天节奏放慢一拍的杯子。",
        ja: "オリーブ調のマグに、欄干の向こうから見上げるRunie。一日のテンポをひとつ落とすカップ。",
      },
      storyTitle: {
        ko: "테이블 위의 피크",
        en: "A peek on the table",
        zh: "桌上的探头",
        ja: "テーブルの上のピーク",
      },
      story: {
        ko: "커피든 차든, 러니는 난간 너머에서 당신의 한 모금을 지켜봅니다. 선물이거나 나만의 컵으로도 좋습니다.",
        en: "Coffee or tea—Runie watches each sip from over the rail. A gift, or just yours.",
        zh: "无论咖啡还是茶，Runie 都在栏杆那边守着你的每一口。可作礼物，也可留给自己。",
        ja: "コーヒーでもティーでも、Runieは欄干の向こうであなたのひと口を見守ります。ギフトにも自分用にも。",
      },
      features: {
        ko: [
          { title: "올리브 톤 도자기", body: "차분한 색감의 머그." },
          { title: "피크 그래픽", body: "난간 너머 러니의 시선." },
          { title: "데일리 용량", body: "커피·티에 알맞은 크기." },
        ],
        en: [
          { title: "Olive ceramic", body: "A calm-toned mug." },
          { title: "Peek graphic", body: "Runie’s gaze over the rail." },
          { title: "Daily capacity", body: "Right for coffee or tea." },
        ],
        zh: [
          { title: "橄榄色陶瓷", body: "沉静色调的马克杯。" },
          { title: "探头图形", body: "栏杆外 Runie 的视线。" },
          { title: "日常容量", body: "适合咖啡与茶。" },
        ],
        ja: [
          { title: "オリーブ調磁器", body: "落ち着いた色のマグ。" },
          { title: "ピークグラフィック", body: "欄干の向こうの視線。" },
          { title: "デイリー容量", body: "コーヒーにもティーにも。" },
        ],
      },
      specs: specs([
        nameRow("러니 피크 머그", "Runie peek mug", "Runie 探头马克杯", "Runie ピークマグ"),
        {
          ko: { label: "소재", value: "도자기" },
          en: { label: "Material", value: "Ceramic" },
          zh: { label: "材质", value: "陶瓷" },
          ja: { label: "素材", value: "磁器" },
        },
      ]),
      care: care.ceramic,
    }),

    "runie-bottle-opener": defineNormalGoods({
      visual: {
        hero: "/products/bottle-opener.webp",
        secondary: "/products/bottle-opener.webp",
        heroAlt: {
          ko: "러니 병따개",
          en: "Runie bottle opener",
          zh: "Runie 开瓶器",
          ja: "Runie 栓抜き",
        },
      },
      quote: {
        ko: "뚜껑은 내가 따줄게. 너는 천천히.",
        en: "I’ll open the cap. You take it slow.",
        zh: "盖子我来开。你慢慢来。",
        ja: "蓋は僕が開けるよ。君はゆっくりでいい。",
      },
      title: {
        ko: "놀란 표정 러니가 들어간 화이트 병따개",
        en: "A white bottle opener with surprised Runie",
        zh: "印有吃惊表情 Runie 的白色开瓶器",
        ja: "びっくり顔のRunie入りホワイト栓抜き",
      },
      lead: {
        ko: "피크닉·캠핑·홈바에 가볍게 챙기는 화이트 병따개. 놀란 표정의 러니가 뚜껑을 대신 열어 줍니다.",
        en: "A light white opener for picnics, camping, or home bar. Surprised Runie opens the bottle for you.",
        zh: "野餐、露营或居家吧台都能轻松带上的白色开瓶器。吃惊的 Runie 替你开盖。",
        ja: "ピクニック・キャンプ・ホームバーに軽いホワイト栓抜き。びっくり顔のRunieが蓋を開けてくれます。",
      },
      storyTitle: {
        ko: "뚜껑만 열면 충분해",
        en: "Just open the cap",
        zh: "只要打开盖子就够了",
        ja: "蓋さえ開ければ十分",
      },
      story: {
        ko: "거창한 도구 없이도, 작은 유머 하나로 분위기가 풀립니다. 가방 안 구석에 넣어 두기 좋은 사이즈입니다.",
        en: "No fancy tools needed—one small joke loosens the mood. Sized to tuck into a bag corner.",
        zh: "不必华丽工具，一点小幽默就能放松气氛。适合塞进包角的尺寸。",
        ja: "大げさな道具はいらない。小さなユーモアで空気がほぐれます。バッグのすみに入れやすいサイズ。",
      },
      features: {
        ko: [
          { title: "화이트 피니시", body: "깔끔한 데일리 굿즈." },
          { title: "러니 페이스", body: "놀란 표정의 작은 포인트." },
          { title: "휴대 사이즈", body: "가방·파우치에 쏙." },
        ],
        en: [
          { title: "White finish", body: "A clean everyday good." },
          { title: "Runie face", body: "A tiny surprised punchline." },
          { title: "Pocket size", body: "Tucks into bag or pouch." },
        ],
        zh: [
          { title: "白色饰面", body: "干净的日常周边。" },
          { title: "Runie 面孔", body: "小小的吃惊表情。" },
          { title: "便携尺寸", body: "轻松放进包或收纳袋。" },
        ],
        ja: [
          { title: "ホワイト仕上げ", body: "すっきりしたデイリーグッズ。" },
          { title: "Runieフェイス", body: "びっくり顔の小さなポイント。" },
          { title: "携帯サイズ", body: "バッグやポーチにすっと。" },
        ],
      },
      specs: specs([
        nameRow("러니 병따개", "Runie bottle opener", "Runie 开瓶器", "Runie 栓抜き"),
        {
          ko: { label: "소재", value: "메탈 / 화이트 코팅" },
          en: { label: "Material", value: "Metal / white finish" },
          zh: { label: "材质", value: "金属 / 白色涂层" },
          ja: { label: "素材", value: "メタル / ホワイトコート" },
        },
      ]),
      care: care.hard,
    }),

    "runie-apron-red": defineNormalGoods({
      visual: {
        hero: "/products/apron-red.webp",
        secondary: "/products/apron-red.webp",
        heroAlt: {
          ko: "러니 앞치마 레드",
          en: "Runie apron — red",
          zh: "Runie 围裙 · 红色",
          ja: "Runie エプロン — レッド",
        },
      },
      quote: {
        ko: "밀가루는 옷에 묻어도 돼. 나는 익숙해.",
        en: "Flour on clothes is fine. I’m used to it.",
        zh: "衣服沾上面粉也没关系。我习惯了。",
        ja: "服に粉がついてもいい。僕は慣れてるから。",
      },
      title: {
        ko: "러니 페이스와 CRUSTORY 로고 레드 앞치마",
        en: "Red apron with Runie face and CRUSTORY logo",
        zh: "印有 Runie 面孔与 CRUSTORY 标志的红色围裙",
        ja: "RunieフェイスとCRUSTORYロゴのレッドエプロン",
      },
      lead: {
        ko: "주방에서 피자를 굽든, 홈카페를 하든. 밀가루가 묻어도 괜찮은 레드 앞치마입니다.",
        en: "Bake pizza or brew at home. A red apron that doesn’t mind a little flour.",
        zh: "无论烤披萨还是居家咖啡。沾上面粉也没关系的红色围裙。",
        ja: "ピザを焼くのもホームカフェも。粉がついても大丈夫なレッドエプロン。",
      },
      storyTitle: {
        ko: "주방의 러니",
        en: "Runie in the kitchen",
        zh: "厨房里的 Runie",
        ja: "キッチンのRunie",
      },
      story: {
        ko: "CRUSTORY 로고와 러니 페이스가 들어간 레드 앞치마. 요리하는 하루를 조금 더 가볍게 만들어 줍니다.",
        en: "A red apron with the CRUSTORY logo and Runie’s face. Makes cooking days a little lighter.",
        zh: "带有 CRUSTORY 标志与 Runie 面孔的红色围裙。让下厨的一天轻松一点。",
        ja: "CRUSTORYロゴとRunieフェイス入り。料理の一日を少し軽くしてくれます。",
      },
      features: {
        ko: [
          { title: "레드 패브릭", body: "주방 포인트가 되는 컬러." },
          { title: "러니 + 로고", body: "브랜드 아이덴티티를 앞면에." },
          { title: "데일리 앞치마", body: "홈쿡·베이킹에 적합." },
        ],
        en: [
          { title: "Red fabric", body: "A kitchen accent color." },
          { title: "Runie + logo", body: "Brand identity up front." },
          { title: "Everyday apron", body: "Great for home cook & baking." },
        ],
        zh: [
          { title: "红色面料", body: "厨房里的点睛色。" },
          { title: "Runie + 标志", body: "品牌识别印在正面。" },
          { title: "日常围裙", body: "适合居家烹饪与烘焙。" },
        ],
        ja: [
          { title: "レッド生地", body: "キッチンのアクセントカラー。" },
          { title: "Runie + ロゴ", body: "ブランドを正面に。" },
          { title: "デイリーエプロン", body: "ホームクック・ベーキングに。" },
        ],
      },
      specs: specs([
        nameRow("러니 앞치마 레드", "Runie apron — red", "Runie 围裙 · 红色", "Runie エプロン — レッド"),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "레드" },
          en: { label: "Color", value: "Red" },
          zh: { label: "颜色", value: "红色" },
          ja: { label: "カラー", value: "レッド" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-sweat-navy-dolhareubang": defineNormalGoods({
      visual: {
        hero: "/products/sweat-navy-dolhareubang.webp",
        secondary: "/products/sweat-navy-dolhareubang.webp",
        heroAlt: {
          ko: "러니 돌하르방 맨투맨 네이비",
          en: "Runie dolhareubang sweat — navy",
          zh: "Runie 石头人卫衣 · 海军蓝",
          ja: "Runie ドルハルバン スウェット — ネイビー",
        },
      },
      quote: {
        ko: "돌하르방이랑 나랑, 표정은 비슷하지?",
        en: "Dolhareubang and I—similar faces, right?",
        zh: "石头人和我，表情是不是有点像？",
        ja: "ドルハルバンと僕、表情似てるでしょ？",
      },
      title: {
        ko: "러니·돌하르방·한라봉이 함께한 네이비 맨투맨",
        en: "Navy sweat with Runie, dolhareubang & hallabong",
        zh: "Runie、石头人与柑橘同框的海军蓝卫衣",
        ja: "Runie・ドルハルバン・漢拏峰がそろうネイビー",
      },
      lead: {
        ko: "제주를 한 장에 담은 그래픽 맨투맨. 네이비 원단 위에 러니와 돌하르방, 한라봉이 나란히 있습니다.",
        en: "A graphic sweat that holds Jeju in one frame. Runie, dolhareubang, and hallabong on navy.",
        zh: "把济州装进一幅画面的卫衣。海军蓝面料上是 Runie、石头人与柑橘。",
        ja: "済州を一枚にまとめたグラフィックスウェット。ネイビーの上にRunieとドルハルバン、漢拏峰。",
      },
      storyTitle: {
        ko: "제주의 표정을 입다",
        en: "Wear Jeju’s expression",
        zh: "穿上济州的表情",
        ja: "済州の表情を着る",
      },
      story: {
        ko: "은퇴한 경주마와 돌하르방이 같은 자리에서 가만히 있는 그림. 천천히 걷는 날에 잘 어울립니다.",
        en: "A retired racehorse and a stone guardian standing still together. Made for unhurried days.",
        zh: "退役赛马与石头人并肩静立的画面。适合慢慢走的日子。",
        ja: "引退した競走馬とドルハルバンが同じ場所でたたずむ絵。ゆっくり歩く日に似合います。",
      },
      features: {
        ko: [
          { title: "네이비 맨투맨", body: "시즌리스로 입기 좋은 톤." },
          { title: "제주 그래픽", body: "러니·돌하르방·한라봉." },
          { title: "편안한 핏", body: "오버핏에 가까운 착용감." },
        ],
        en: [
          { title: "Navy sweat", body: "An easy year-round tone." },
          { title: "Jeju graphic", body: "Runie, dolhareubang, hallabong." },
          { title: "Relaxed fit", body: "Near-oversized comfort." },
        ],
        zh: [
          { title: "海军蓝卫衣", body: "四季好穿的色调。" },
          { title: "济州图形", body: "Runie、石头人、柑橘。" },
          { title: "宽松版型", body: "接近 oversized 的舒适。" },
        ],
        ja: [
          { title: "ネイビースウェット", body: "シーズンレスに着やすい。" },
          { title: "済州グラフィック", body: "Runie・ドルハルバン・漢拏峰。" },
          { title: "ゆったりフィット", body: "オーバー気味の着心地。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 돌하르방 맨투맨 네이비",
          "Runie dolhareubang sweat — navy",
          "Runie 石头人卫衣 · 海军蓝",
          "Runie ドルハルバン スウェット — ネイビー",
        ),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "네이비" },
          en: { label: "Color", value: "Navy" },
          zh: { label: "颜色", value: "海军蓝" },
          ja: { label: "カラー", value: "ネイビー" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-cap-beige": defineNormalGoods({
      visual: {
        hero: "/products/cap-beige.webp",
        secondary: "/products/cap-beige.webp",
        heroAlt: {
          ko: "러니 캠퍼캡 베이지",
          en: "Runie camper cap — beige",
          zh: "Runie 露营帽 · 米色",
          ja: "Runie キャンパーキャップ — ベージュ",
        },
      },
      quote: {
        ko: "햇볕은 막아도, 졸림은 못 막아.",
        en: "I can block the sun—not the sleepiness.",
        zh: "阳光挡得住，困意挡不住。",
        ja: "日差しは防げても、眠気は防げない。",
      },
      title: {
        ko: "러니 피크 로고 베이지 캠퍼캡",
        en: "Beige camper cap with Runie peek logo",
        zh: "印有 Runie 探头标志的米色露营帽",
        ja: "Runieピークロゴのベージュキャンパーキャップ",
      },
      lead: {
        ko: "혼행·산책·카페 이동에 가볍게 쓰기 좋은 베이지 캠퍼캡. 러니 피크 로고가 포인트입니다.",
        en: "A light beige camper for solo walks and café hops. Runie peek logo as the accent.",
        zh: "适合独自散步与咖啡馆之间移动的米色露营帽。Runie 探头标志是点睛。",
        ja: "ひとり歩きやカフェ移動に軽いベージュのキャンパー。Runieピークロゴがポイント。",
      },
      storyTitle: {
        ko: "햇볕은 막고, 속도는 낮추고",
        en: "Block the sun, slow the pace",
        zh: "挡住阳光，放慢速度",
        ja: "日差しは防いで、速度は落として",
      },
      story: {
        ko: "급할 필요 없는 날의 모자. 베이지 톤이 제주의 모래·돌담과도 잘 어울립니다.",
        en: "A cap for unhurried days. Beige sits well with Jeju sand and stone walls.",
        zh: "不着急的日子里的帽子。米色也很配济州的沙子与石墙。",
        ja: "急がなくていい日の帽子。ベージュは済州の砂や石垣にも合います。",
      },
      features: {
        ko: [
          { title: "캠퍼캡 실루엣", body: "캐주얼한 짧은 챙." },
          { title: "피크 로고", body: "러니가 살짝 올려다보는 자수/프린트." },
          { title: "베이지 톤", body: "데일리 코디에 무난." },
        ],
        en: [
          { title: "Camper silhouette", body: "Casual short brim." },
          { title: "Peek logo", body: "Runie looking up—stitch or print." },
          { title: "Beige tone", body: "Easy with everyday outfits." },
        ],
        zh: [
          { title: "露营帽轮廓", body: "休闲短帽檐。" },
          { title: "探头标志", body: "Runie 微微仰望的刺绣/印花。" },
          { title: "米色调", body: "日常搭配很轻松。" },
        ],
        ja: [
          { title: "キャンパーシルエット", body: "カジュアルな短いツバ。" },
          { title: "ピークロゴ", body: "少し見上げるRunie。" },
          { title: "ベージュトーン", body: "デイリーコーデに合わせやすい。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 캠퍼캡 베이지",
          "Runie camper cap — beige",
          "Runie 露营帽 · 米色",
          "Runie キャンパーキャップ — ベージュ",
        ),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "베이지" },
          en: { label: "Color", value: "Beige" },
          zh: { label: "颜色", value: "米色" },
          ja: { label: "カラー", value: "ベージュ" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-cap-terracotta": defineNormalGoods({
      visual: {
        hero: "/products/cap-terracotta.webp",
        secondary: "/products/cap-terracotta.webp",
        heroAlt: {
          ko: "러니 캠퍼캡 테라코타",
          en: "Runie camper cap — terracotta",
          zh: "Runie 露营帽 · 陶土色",
          ja: "Runie キャンパーキャップ — テラコッタ",
        },
      },
      quote: {
        ko: "모자는 써도 되고, 안 써도 되고.",
        en: "Wear the cap—or don’t. Either’s fine.",
        zh: "帽子戴也行，不戴也行。",
        ja: "帽子はかぶってもいいし、かぶらなくてもいい。",
      },
      title: {
        ko: "러니 피크 로고 테라코타 캠퍼캡",
        en: "Terracotta camper cap with Runie peek logo",
        zh: "印有 Runie 探头标志的陶土色露营帽",
        ja: "Runieピークロゴのテラコッタキャンパーキャップ",
      },
      lead: {
        ko: "따뜻한 테라코타 톤의 캠퍼캡. 햇볕 아래에서도, 그늘에서도 부담 없이 어울립니다.",
        en: "A warm terracotta camper. Easy under sun or in shade.",
        zh: "温暖陶土色露营帽。阳光下或阴凉处都轻松搭配。",
        ja: "あたたかいテラコッタのキャンパー。日差しの下でも日陰でも合わせやすい。",
      },
      storyTitle: {
        ko: "써도 되고, 안 써도 되고",
        en: "Optional, on purpose",
        zh: "戴或不戴都可以",
        ja: "かぶっても、かぶらなくても",
      },
      story: {
        ko: "강제하지 않는 모자. 가방에 꽂아 두었다가 필요할 때만 꺼내도 충분합니다.",
        en: "A cap that doesn’t insist. Keep it in the bag and pull it out when you need it.",
        zh: "不强求的帽子。放在包里，需要时再拿出来就够了。",
        ja: "強制しない帽子。バッグに差しておいて、必要なときだけ出せば十分。",
      },
      features: {
        ko: [
          { title: "테라코타 컬러", body: "제주의 흙·노을 느낌." },
          { title: "피크 로고", body: "러니의 작은 시선." },
          { title: "가벼운 착용", body: "장시간에도 부담이 적음." },
        ],
        en: [
          { title: "Terracotta color", body: "Jeju earth and sunset vibes." },
          { title: "Peek logo", body: "Runie’s small glance." },
          { title: "Light wear", body: "Easy for long days." },
        ],
        zh: [
          { title: "陶土色", body: "济州泥土与晚霞感。" },
          { title: "探头标志", body: "Runie 小小的目光。" },
          { title: "轻盈佩戴", body: "长时间也不累。" },
        ],
        ja: [
          { title: "テラコッタカラー", body: "済州の土と夕焼けの感じ。" },
          { title: "ピークロゴ", body: "Runieの小さな視線。" },
          { title: "軽い装着", body: "長時間でも負担が少ない。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 캠퍼캡 테라코타",
          "Runie camper cap — terracotta",
          "Runie 露营帽 · 陶土色",
          "Runie キャンパーキャップ — テラコッタ",
        ),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "테라코타" },
          en: { label: "Color", value: "Terracotta" },
          zh: { label: "颜色", value: "陶土色" },
          ja: { label: "カラー", value: "テラコッタ" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-tote-knot": defineNormalGoods({
      visual: {
        hero: "/products/tote-knot.webp",
        secondary: "/products/tote-knot.webp",
        heroAlt: {
          ko: "CRUSTORY 노트 에코백",
          en: "CRUSTORY knot tote",
          zh: "CRUSTORY 结带环保袋",
          ja: "CRUSTORY ノットエコバッグ",
        },
      },
      quote: {
        ko: "무거우면 내려놓고 쉬어. 가방도 나도.",
        en: "If it’s heavy, put it down and rest. Bag and me both.",
        zh: "太重就放下休息。包和我都一样。",
        ja: "重かったら下ろして休もう。バッグも僕も。",
      },
      title: {
        ko: "CRUSTORY 스택 로고 매듭 스트랩 에코백",
        en: "Knot-strap tote with stacked CRUSTORY logo",
        zh: "叠印 CRUSTORY 标志的结带环保袋",
        ja: "スタックCRUSTORYロゴのノットストラップエコバッグ",
      },
      lead: {
        ko: "매듭 스트랩이 포인트인 에코백. 장보기·산책·피자 픽업까지, 손을 가볍게 해 줍니다.",
        en: "A tote with knot straps. From errands to pizza pickup—keeps your hands light.",
        zh: "结带设计的环保袋。买菜、散步、取披萨，都让双手轻松。",
        ja: "ノットストラップがポイントのエコバッグ。買い出しからピザの受け取りまで、手を軽くします。",
      },
      storyTitle: {
        ko: "내려놓고 쉬어도 돼",
        en: "You’re allowed to set it down",
        zh: "可以放下休息",
        ja: "下ろして休んでいい",
      },
      story: {
        ko: "무거운 하루를 한 번에 들지 않아도 됩니다. CRUSTORY 스택 로고가 가방 면에 또렷합니다.",
        en: "You don’t have to carry a heavy day all at once. The stacked CRUSTORY logo sits clear on the face.",
        zh: "不必一次扛起沉重的一天。叠印的 CRUSTORY 标志清晰印在袋面。",
        ja: "重い一日を一度に抱えなくていい。スタックCRUSTORYロゴが面にくっきり。",
      },
      features: {
        ko: [
          { title: "매듭 스트랩", body: "손·어깨 어디에든 편히." },
          { title: "스택 로고", body: "CRUSTORY 아이덴티티." },
          { title: "데일리 토트", body: "장보기부터 여행까지." },
        ],
        en: [
          { title: "Knot straps", body: "Easy hand or shoulder carry." },
          { title: "Stacked logo", body: "CRUSTORY identity." },
          { title: "Daily tote", body: "Errands to travel." },
        ],
        zh: [
          { title: "结带肩带", body: "手提或肩背都轻松。" },
          { title: "叠印标志", body: "CRUSTORY 识别。" },
          { title: "日常托特", body: "从买菜到旅行。" },
        ],
        ja: [
          { title: "ノットストラップ", body: "手にも肩にも。" },
          { title: "スタックロゴ", body: "CRUSTORYアイデンティティ。" },
          { title: "デーリートート", body: "買い出しから旅まで。" },
        ],
      },
      specs: specs([
        nameRow(
          "CRUSTORY 노트 에코백",
          "CRUSTORY knot tote",
          "CRUSTORY 结带环保袋",
          "CRUSTORY ノットエコバッグ",
        ),
        {
          ko: { label: "소재", value: "캔버스 / 코튼" },
          en: { label: "Material", value: "Canvas / cotton" },
          zh: { label: "材质", value: "帆布 / 棉" },
          ja: { label: "素材", value: "キャンバス / コットン" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-hoodie-gray-logo": defineNormalGoods({
      visual: {
        hero: "/products/hoodie-gray-logo.webp",
        secondary: "/products/hoodie-gray-logo.webp",
        heroAlt: {
          ko: "CRUSTORY 로고 후디 그레이",
          en: "CRUSTORY logo hoodie — gray",
          zh: "CRUSTORY 标志连帽衫 · 灰色",
          ja: "CRUSTORY ロゴフーディ — グレー",
        },
      },
      quote: {
        ko: "후드는 써도 되고, 그냥 걸쳐도 돼.",
        en: "Hood up—or just draped. Either works.",
        zh: "帽子可以戴，也可以只披着。",
        ja: "フードはかぶってもいいし、羽織るだけでもいい。",
      },
      title: {
        ko: "스택 CRUSTORY 로고 후디 (헤더 그레이)",
        en: "Stacked CRUSTORY logo hoodie (heather gray)",
        zh: "叠印 CRUSTORY 标志连帽衫（麻灰）",
        ja: "スタックCRUSTORYロゴフーディ（ヘザーグレー）",
      },
      lead: {
        ko: "심플한 스택 로고 후디. 그레이 톤이 어디에나 붙고, 후드는 필요할 때만 써도 됩니다.",
        en: "A simple stacked-logo hoodie. Gray goes with everything; hood optional.",
        zh: "简约叠印标志连帽衫。灰色百搭，帽子需要时再戴。",
        ja: "シンプルなスタックロゴフーディ。グレーは合わせやすく、フードは必要なときだけ。",
      },
      storyTitle: {
        ko: "걸쳐 두기 좋은 후디",
        en: "A hoodie made to drape",
        zh: "适合披着的连帽衫",
        ja: "羽織りやすいフーディ",
      },
      story: {
        ko: "기온이 오락가락하는 제주 날에 잘 맞습니다. 로고만으로도 브랜드가 또렷합니다.",
        en: "Fits Jeju days that warm and cool by the hour. The logo alone carries the brand.",
        zh: "很适合忽冷忽热的济州天。单靠标志也能认出品牌。",
        ja: "気温が上下する済州の日にぴったり。ロゴだけでブランドがはっきりします。",
      },
      features: {
        ko: [
          { title: "헤더 그레이", body: "시즌리스 베이직 컬러." },
          { title: "스택 로고", body: "앞면 CRUSTORY 타이포." },
          { title: "후디 실루엣", body: "걸쳐도, 꽉 입어도." },
        ],
        en: [
          { title: "Heather gray", body: "A seasonless basic." },
          { title: "Stacked logo", body: "CRUSTORY type on front." },
          { title: "Hoodie cut", body: "Drape it or zip into the day." },
        ],
        zh: [
          { title: "麻灰色", body: "四季基础色。" },
          { title: "叠印标志", body: "正面 CRUSTORY 字体。" },
          { title: "连帽轮廓", body: "披着或正经穿着都行。" },
        ],
        ja: [
          { title: "ヘザーグレー", body: "シーズンレスのベーシック。" },
          { title: "スタックロゴ", body: "前面のCRUSTORYタイポ。" },
          { title: "フーディシルエット", body: "羽織りにもきちん着用にも。" },
        ],
      },
      specs: specs([
        nameRow(
          "CRUSTORY 로고 후디 그레이",
          "CRUSTORY logo hoodie — gray",
          "CRUSTORY 标志连帽衫 · 灰色",
          "CRUSTORY ロゴフーディ — グレー",
        ),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "그레이" },
          en: { label: "Color", value: "Gray" },
          zh: { label: "颜色", value: "灰色" },
          ja: { label: "カラー", value: "グレー" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-pouch-zip": defineNormalGoods({
      visual: {
        hero: "/products/pouch-zip.webp",
        secondary: "/products/pouch-zip.webp",
        heroAlt: {
          ko: "러니 지퍼 파우치",
          en: "Runie zip pouch",
          zh: "Runie 拉链收纳袋",
          ja: "Runie ジッパーポーチ",
        },
      },
      quote: {
        ko: "작은 건 여기. 큰 걱정은 밖에.",
        en: "Small things in here. Big worries stay out.",
        zh: "小东西放这里。大烦恼留在外面。",
        ja: "小さいものはここに。大きな心配は外に。",
      },
      title: {
        ko: "러니 피크 그래픽 캔버스 지퍼 파우치",
        en: "Canvas zip pouch with Runie peek graphic",
        zh: "印有 Runie 探头图形的帆布拉链袋",
        ja: "Runieピークグラフィックのキャンバスジッパーポーチ",
      },
      lead: {
        ko: "충전기·립밤·티켓을 담는 작은 파우치. 러니 피크 그래픽이 가방 안을 밝힙니다.",
        en: "A small pouch for charger, lip balm, tickets. Runie peek brightens the bag’s inside.",
        zh: "装充电器、润唇膏、票据的小袋。Runie 探头图形点亮包内。",
        ja: "充電器・リップ・チケットを入れる小さなポーチ。ピークグラフィックがバッグの中を明るくします。",
      },
      storyTitle: {
        ko: "작은 것만 담으면 돼",
        en: "Only the small things",
        zh: "只装小东西就好",
        ja: "小さいものだけでいい",
      },
      story: {
        ko: "여행 가방이 커질수록 작은 정리가 필요합니다. 지퍼 파우치 하나면 손끝 정돈이 끝납니다.",
        en: "Bigger bags need smaller order. One zip pouch finishes the fingertip tidy-up.",
        zh: "旅行包越大，越需要小收纳。一个拉链袋就能理清指尖杂物。",
        ja: "旅バッグが大きいほど、小さな整理が要ります。ジッパーポーチ一つで手元が整います。",
      },
      features: {
        ko: [
          { title: "캔버스 원단", body: "가볍고 튼튼한 일상 파우치." },
          { title: "피크 그래픽", body: "러니가 살짝 올려다봄." },
          { title: "지퍼 클로저", body: "내용물이 쏟아지지 않음." },
        ],
        en: [
          { title: "Canvas fabric", body: "Light, sturdy daily pouch." },
          { title: "Peek graphic", body: "Runie looking up a little." },
          { title: "Zip closure", body: "Keeps contents in." },
        ],
        zh: [
          { title: "帆布面料", body: "轻巧耐用的日常收纳袋。" },
          { title: "探头图形", body: "Runie 微微仰望。" },
          { title: "拉链开合", body: "内容不易洒出。" },
        ],
        ja: [
          { title: "キャンバス生地", body: "軽くて丈夫なデイリーポーチ。" },
          { title: "ピークグラフィック", body: "少し見上げるRunie。" },
          { title: "ジッパー", body: "中身がこぼれにくい。" },
        ],
      },
      specs: specs([
        nameRow("러니 지퍼 파우치", "Runie zip pouch", "Runie 拉链收纳袋", "Runie ジッパーポーチ"),
        {
          ko: { label: "소재", value: "캔버스" },
          en: { label: "Material", value: "Canvas" },
          zh: { label: "材质", value: "帆布" },
          ja: { label: "素材", value: "キャンバス" },
        },
      ]),
      care: care.hard,
    }),

    "crustory-business-card": defineNormalGoods({
      visual: {
        hero: "/products/business-card.webp",
        secondary: "/products/business-card.webp",
        heroAlt: {
          ko: "CRUSTORY 명함",
          en: "CRUSTORY business card",
          zh: "CRUSTORY 名片",
          ja: "CRUSTORY 名刺",
        },
      },
      quote: {
        ko: "이름표보다 얼굴이 먼저야.",
        en: "The face comes before the name tag.",
        zh: "面孔比名牌先到。",
        ja: "名札より顔が先。",
      },
      title: {
        ko: "러니 피크 일러스트 CRUSTORY 명함",
        en: "CRUSTORY card with Runie peek illustration",
        zh: "带有 Runie 探头插画的 CRUSTORY 名片",
        ja: "RunieピークイラストのCRUSTORY名刺",
      },
      lead: {
        ko: "브랜드를 건네는 작은 카드. 러니 피크 일러스트가 먼저 인사를 건넵니다.",
        en: "A small card that hands over the brand. Runie peek says hello first.",
        zh: "递出品牌的小卡片。Runie 探头插画先打了招呼。",
        ja: "ブランドを渡す小さなカード。ピークイラストが先にあいさつします。",
      },
      storyTitle: {
        ko: "얼굴이 먼저인 명함",
        en: "A card that leads with a face",
        zh: "面孔先行的名片",
        ja: "顔が先の名刺",
      },
      story: {
        ko: "교환할 때도, 메모로 쓸 때도. 크러스토리의 온도가 한 장에 담깁니다.",
        en: "For exchanging—or scribbling a note. One card carries CRUSTORY’s warmth.",
        zh: "交换时，或当便条时。一张卡片里装着 CRUSTORY 的温度。",
        ja: "交換にもメモにも。CRUSTORYの温度が一枚に入ります。",
      },
      features: {
        ko: [
          { title: "피크 일러스트", body: "러니가 먼저 인사." },
          { title: "브랜드 카드", body: "CRUSTORY 아이덴티티." },
          { title: "가벼운 지류", body: "지갑·노트에 끼우기 좋음." },
        ],
        en: [
          { title: "Peek art", body: "Runie greets first." },
          { title: "Brand card", body: "CRUSTORY identity." },
          { title: "Light paper", body: "Slips into wallet or notebook." },
        ],
        zh: [
          { title: "探头插画", body: "Runie 先打招呼。" },
          { title: "品牌卡片", body: "CRUSTORY 识别。" },
          { title: "轻薄纸品", body: "好夹进钱包或笔记本。" },
        ],
        ja: [
          { title: "ピークイラスト", body: "Runieが先にあいさつ。" },
          { title: "ブランドカード", body: "CRUSTORYアイデンティティ。" },
          { title: "軽い紙もの", body: "財布やノートに挟みやすい。" },
        ],
      },
      specs: specs([
        nameRow("CRUSTORY 명함", "CRUSTORY business card", "CRUSTORY 名片", "CRUSTORY 名刺"),
        {
          ko: { label: "형태", value: "지류 카드" },
          en: { label: "Form", value: "Paper card" },
          zh: { label: "形态", value: "纸质卡片" },
          ja: { label: "形態", value: "紙カード" },
        },
      ]),
      care: care.paper,
    }),

    "runie-sticker-heart-red": defineNormalGoods({
      visual: {
        hero: "/products/sticker-heart-red.webp",
        secondary: "/products/sticker-heart-red.webp",
        heroAlt: {
          ko: "러니 하트 스티커 레드",
          en: "Runie heart sticker — red",
          zh: "Runie 爱心贴纸 · 红色",
          ja: "Runie ハートステッカー — レッド",
        },
      },
      quote: {
        ko: "붙이면 조금 덜 바빠져.",
        en: "Stick it on—and get a little less busy.",
        zh: "贴上它，会稍微不那么忙。",
        ja: "貼ると、少し忙しくなくなる。",
      },
      title: {
        ko: "레드 하트 속 러니 페이스 스티커",
        en: "Runie face in a red heart sticker",
        zh: "红色爱心里的 Runie 面孔贴纸",
        ja: "レッドハートの中のRunieフェイスステッカー",
      },
      lead: {
        ko: "노트·텀블러·캐리어에 붙이는 작은 하트. 레드 톤이 하루의 포인트가 됩니다.",
        en: "A small heart for notes, tumblers, luggage. Red becomes the day’s accent.",
        zh: "可贴在笔记、随行杯、行李箱上的小心心。红色成为一天的点睛。",
        ja: "ノート・タンブラー・キャリーに貼る小さなハート。レッドが一日のポイントに。",
      },
      storyTitle: {
        ko: "붙이면 속도가 줄어든다",
        en: "Stick it—and slow down",
        zh: "贴上，速度就会慢一点",
        ja: "貼ると速度が落ちる",
      },
      story: {
        ko: "바쁜 면에 하트 하나를 더합니다. 러니 페이스가 그 안에 들어 있습니다.",
        en: "Add one heart to a busy surface. Runie’s face lives inside.",
        zh: "在忙碌的表面上多贴一颗心。Runie 的面孔住在里面。",
        ja: "忙しい面にハートをひとつ。その中にRunieの顔がいます。",
      },
      features: {
        ko: [
          { title: "레드 하트", body: "선명한 포인트 컬러." },
          { title: "러니 페이스", body: "하트 안의 작은 표정." },
          { title: "데코 스티커", body: "다이어리·굿즈에 적합." },
        ],
        en: [
          { title: "Red heart", body: "A vivid accent color." },
          { title: "Runie face", body: "A tiny expression inside." },
          { title: "Deco sticker", body: "Great for diaries & goods." },
        ],
        zh: [
          { title: "红色爱心", body: "鲜明的点睛色。" },
          { title: "Runie 面孔", body: "心里的小表情。" },
          { title: "装饰贴纸", body: "适合手账与周边。" },
        ],
        ja: [
          { title: "レッドハート", body: "鮮やかなアクセント。" },
          { title: "Runieフェイス", body: "ハートの中の小さな表情。" },
          { title: "デコステッカー", body: "ダイアリーやグッズに。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 하트 스티커 레드",
          "Runie heart sticker — red",
          "Runie 爱心贴纸 · 红色",
          "Runie ハートステッカー — レッド",
        ),
        {
          ko: { label: "형태", value: "스티커" },
          en: { label: "Form", value: "Sticker" },
          zh: { label: "形态", value: "贴纸" },
          ja: { label: "形態", value: "ステッカー" },
        },
        {
          ko: { label: "색상", value: "레드" },
          en: { label: "Color", value: "Red" },
          zh: { label: "颜色", value: "红色" },
          ja: { label: "カラー", value: "レッド" },
        },
      ]),
      care: care.paper,
    }),

    "runie-sticker-heart-orange": defineNormalGoods({
      visual: {
        hero: "/products/sticker-heart-orange.webp",
        secondary: "/products/sticker-heart-orange.webp",
        heroAlt: {
          ko: "러니 하트 스티커 오렌지",
          en: "Runie heart sticker — orange",
          zh: "Runie 爱心贴纸 · 橙色",
          ja: "Runie ハートステッカー — オレンジ",
        },
      },
      quote: {
        ko: "하트 색깔은 달라도, 나는 나야.",
        en: "Heart color may change—I’m still me.",
        zh: "爱心颜色可以不同，但我还是我。",
        ja: "ハートの色は違っても、僕は僕。",
      },
      title: {
        ko: "오렌지 하트 속 러니 페이스 스티커",
        en: "Runie face in an orange heart sticker",
        zh: "橙色爱心里的 Runie 面孔贴纸",
        ja: "オレンジハートの中のRunieフェイスステッカー",
      },
      lead: {
        ko: "레드와 쌍을 이루는 오렌지 하트 스티커. 한라봉처럼 따뜻한 톤입니다.",
        en: "An orange heart to pair with the red. Warm like hallabong.",
        zh: "与红色成对的橙色爱心贴纸。像柑橘一样温暖。",
        ja: "レッドとペアのオレンジハート。漢拏峰のようにあたたかいトーン。",
      },
      storyTitle: {
        ko: "색깔은 달라도 같은 러니",
        en: "Different color, same Runie",
        zh: "颜色不同，还是同一个 Runie",
        ja: "色は違っても同じRunie",
      },
      story: {
        ko: "레드와 함께 붙이거나, 혼자 붙여도 됩니다. 하트 안에서 러니는 그대로입니다.",
        en: "Stick with the red—or alone. Inside the heart, Runie stays Runie.",
        zh: "可以和红色一起贴，也可以单独贴。心里的 Runie 还是 Runie。",
        ja: "レッドと一緒でも、ひとりでも。ハートの中のRunieは同じ。",
      },
      features: {
        ko: [
          { title: "오렌지 하트", body: "따뜻한 포인트 컬러." },
          { title: "러니 페이스", body: "하트 안의 같은 표정." },
          { title: "컬렉션", body: "레드와 함께 모으기 좋음." },
        ],
        en: [
          { title: "Orange heart", body: "A warm accent." },
          { title: "Runie face", body: "The same expression inside." },
          { title: "Collectible", body: "Pairs well with the red." },
        ],
        zh: [
          { title: "橙色爱心", body: "温暖的点睛色。" },
          { title: "Runie 面孔", body: "心里的同一表情。" },
          { title: "收藏", body: "很适合与红色成套。" },
        ],
        ja: [
          { title: "オレンジハート", body: "あたたかいアクセント。" },
          { title: "Runieフェイス", body: "ハートの中の同じ表情。" },
          { title: "コレクション", body: "レッドと一緒に集めやすい。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 하트 스티커 오렌지",
          "Runie heart sticker — orange",
          "Runie 爱心贴纸 · 橙色",
          "Runie ハートステッカー — オレンジ",
        ),
        {
          ko: { label: "형태", value: "스티커" },
          en: { label: "Form", value: "Sticker" },
          zh: { label: "形态", value: "贴纸" },
          ja: { label: "形態", value: "ステッカー" },
        },
        {
          ko: { label: "색상", value: "오렌지" },
          en: { label: "Color", value: "Orange" },
          zh: { label: "颜色", value: "橙色" },
          ja: { label: "カラー", value: "オレンジ" },
        },
      ]),
      care: care.paper,
    }),

    "runie-shot-glass": defineNormalGoods({
      visual: {
        hero: "/products/shot-glass.webp",
        secondary: "/products/shot-glass.webp",
        heroAlt: {
          ko: "러니 샷글라스",
          en: "Runie shot glass",
          zh: "Runie 小酌杯",
          ja: "Runie ショットグラス",
        },
      },
      quote: {
        ko: "한 잔만. 천천히.",
        en: "Just one. Slowly.",
        zh: "就一杯。慢慢来。",
        ja: "一杯だけ。ゆっくり。",
      },
      title: {
        ko: "한 잔 든 러니가 그려진 두꺼운 샷글라스",
        en: "A thick shot glass with Runie holding a drink",
        zh: "画着举杯 Runie 的厚底小酌杯",
        ja: "一杯持ったRunieが描かれた厚手ショットグラス",
      },
      lead: {
        ko: "작은 잔에 작은 의식. 한 모금의 속도를 존중하는 두꺼운 샷글라스입니다.",
        en: "A small glass for a small ritual. Thick glass that respects one slow sip.",
        zh: "小杯子里的小仪式。尊重一口节奏的厚底小酌杯。",
        ja: "小さなグラスに小さな儀式。ひと口の速度を大切にする厚手のショット。",
      },
      storyTitle: {
        ko: "한 잔의 예절",
        en: "Etiquette of one pour",
        zh: "一杯的礼节",
        ja: "一杯の作法",
      },
      story: {
        ko: "많이 마실 필요 없습니다. 러니도 한 잔만 듭니다. 테이블 위의 작은 유머로 두세요.",
        en: "You don’t need more. Runie holds just one. Leave it as a small joke on the table.",
        zh: "不必喝很多。Runie 也只举一杯。当作桌上的小幽默。",
        ja: "たくさんいらない。Runieも一杯だけ。テーブルの小さなユーモアに。",
      },
      features: {
        ko: [
          { title: "두꺼운 글라스", body: "손에 안정감이 있음." },
          { title: "러니 일러스트", body: "한 잔 든 표정." },
          { title: "샷 사이즈", body: "작은 의식용." },
        ],
        en: [
          { title: "Thick glass", body: "Steady in the hand." },
          { title: "Runie art", body: "Expression with one drink." },
          { title: "Shot size", body: "For a small ritual." },
        ],
        zh: [
          { title: "厚玻璃杯", body: "握在手里更稳。" },
          { title: "Runie 插画", body: "举着一杯的表情。" },
          { title: "小酌容量", body: "适合小小仪式。" },
        ],
        ja: [
          { title: "厚手グラス", body: "手に安定感。" },
          { title: "Runieイラスト", body: "一杯持った表情。" },
          { title: "ショットサイズ", body: "小さな儀式に。" },
        ],
      },
      specs: specs([
        nameRow("러니 샷글라스", "Runie shot glass", "Runie 小酌杯", "Runie ショットグラス"),
        {
          ko: { label: "소재", value: "글라스" },
          en: { label: "Material", value: "Glass" },
          zh: { label: "材质", value: "玻璃" },
          ja: { label: "素材", value: "ガラス" },
        },
      ]),
      care: care.ceramic,
    }),

    "runie-can-glass": defineNormalGoods({
      visual: {
        hero: "/products/can-glass.webp",
        secondary: "/products/can-glass.webp",
        heroAlt: {
          ko: "러니 셰프 캔글라스",
          en: "Runie chef can glass",
          zh: "Runie 主厨罐杯",
          ja: "Runie シェフ缶グラス",
        },
      },
      quote: {
        ko: "피자랑 같이 들면 더 맛있어.",
        en: "Tastes better next to pizza.",
        zh: "和披萨一起端更美味。",
        ja: "ピザと一緒だと、もっとおいしい。",
      },
      title: {
        ko: "피자 셰프 러니가 그려진 캔형 글라스",
        en: "Can-shaped glass with pizza-chef Runie",
        zh: "画着披萨主厨 Runie 的罐型玻璃杯",
        ja: "ピザシェフRunieが描かれた缶型グラス",
      },
      lead: {
        ko: "캔 실루엣의 글라스에 셰프 모자 러니를 담았습니다. 피자와 나란히 두면 테이블이 완성됩니다.",
        en: "A can-silhouette glass with chef-hat Runie. Set beside pizza and the table is complete.",
        zh: "罐型玻璃杯上是戴主厨帽的 Runie。和披萨并排放，桌子就齐了。",
        ja: "缶シルエットのグラスにシェフ帽のRunie。ピザと並べればテーブルが完成。",
      },
      storyTitle: {
        ko: "셰프 러니의 한 잔",
        en: "Chef Runie’s pour",
        zh: "主厨 Runie 的一杯",
        ja: "シェフRunieの一杯",
      },
      story: {
        ko: "주방과 테이블을 잇는 굿즈. 음료든 디핑이든, 피자 옆자리가 가장 잘 어울립니다.",
        en: "Goods that link kitchen and table. Drink or dip—best seat is beside the pizza.",
        zh: "连接厨房与餐桌的周边。无论饮料还是蘸酱，最适合坐在披萨旁边。",
        ja: "キッチンとテーブルをつなぐグッズ。ドリンクでもディップでも、ピザの隣が一番似合います。",
      },
      features: {
        ko: [
          { title: "캔형 글라스", body: "안정적인 원통 실루엣." },
          { title: "셰프 러니", body: "피자 옆 파트너 그래픽." },
          { title: "테이블 굿즈", body: "음료·사이드에 활용." },
        ],
        en: [
          { title: "Can glass", body: "A steady cylinder shape." },
          { title: "Chef Runie", body: "Partner graphic for pizza night." },
          { title: "Table goods", body: "For drinks or sides." },
        ],
        zh: [
          { title: "罐型杯", body: "稳定的圆柱轮廓。" },
          { title: "主厨 Runie", body: "披萨夜的搭档图形。" },
          { title: "餐桌周边", body: "饮料或配菜都能用。" },
        ],
        ja: [
          { title: "缶型グラス", body: "安定したシリンダー。" },
          { title: "シェフRunie", body: "ピザの相棒グラフィック。" },
          { title: "テーブルグッズ", body: "ドリンクにもサイドにも。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 셰프 캔글라스",
          "Runie chef can glass",
          "Runie 主厨罐杯",
          "Runie シェフ缶グラス",
        ),
        {
          ko: { label: "소재", value: "글라스" },
          en: { label: "Material", value: "Glass" },
          zh: { label: "材质", value: "玻璃" },
          ja: { label: "素材", value: "ガラス" },
        },
      ]),
      care: care.ceramic,
    }),

    "runie-sweat-black-chest": defineNormalGoods({
      visual: {
        hero: "/products/sweat-black-chest.webp",
        secondary: "/products/sweat-black-chest.webp",
        heroAlt: {
          ko: "러니 맨투맨 블랙",
          en: "Runie sweat — black",
          zh: "Runie 卫衣 · 黑色",
          ja: "Runie スウェット — ブラック",
        },
      },
      quote: {
        ko: "검정은 밀가루가 잘 보여. 그래도 괜찮아.",
        en: "Black shows flour clearly. That’s fine.",
        zh: "黑色更容易显面粉。也没关系。",
        ja: "黒は粉がよく見える。それでもいい。",
      },
      title: {
        ko: "좌가슴 러니 페이스 블랙 맨투맨",
        en: "Black sweat with left-chest Runie face",
        zh: "左胸印有 Runie 面孔的黑色卫衣",
        ja: "左胸Runieフェイスのブラックスウェット",
      },
      lead: {
        ko: "미니멀한 좌가슴 프린트의 블랙 맨투맨. 어디에나 입고, 밀가루가 묻어도 괜찮다고 말하는 옷입니다.",
        en: "A black sweat with a minimal left-chest print. Wear anywhere—flour marks included.",
        zh: "左胸迷你印花的黑色卫衣。随处可穿，沾上面粉也没关系。",
        ja: "ミニマルな左胸プリントのブラックスウェット。どこでも着て、粉がついても大丈夫な服。",
      },
      storyTitle: {
        ko: "검정의 여유",
        en: "Black, unbothered",
        zh: "黑色的从容",
        ja: "黒の余裕",
      },
      story: {
        ko: "티가 나도 괜찮다는 태도. 러니 페이스만 조용히 앉아 있습니다.",
        en: "An attitude that doesn’t mind being seen. Just Runie’s face, sitting quietly.",
        zh: "不怕被看见的态度。只有 Runie 的面孔安静地待着。",
        ja: "目立ってもいいという態度。Runieの顔だけが静かに座っています。",
      },
      features: {
        ko: [
          { title: "블랙 맨투맨", body: "시즌리스 베이직." },
          { title: "좌가슴 페이스", body: "작은 러니 포인트." },
          { title: "편안한 핏", body: "데일리 아우터처럼." },
        ],
        en: [
          { title: "Black sweat", body: "A seasonless basic." },
          { title: "Left-chest face", body: "A small Runie accent." },
          { title: "Easy fit", body: "Like a daily layer." },
        ],
        zh: [
          { title: "黑色卫衣", body: "四季基础款。" },
          { title: "左胸面孔", body: "小小的 Runie 点缀。" },
          { title: "舒适版型", body: "像日常外搭。" },
        ],
        ja: [
          { title: "ブラックスウェット", body: "シーズンレスのベーシック。" },
          { title: "左胸フェイス", body: "小さなRunieポイント。" },
          { title: "らくなフィット", body: "デイリーアウターのように。" },
        ],
      },
      specs: specs([
        nameRow("러니 맨투맨 블랙", "Runie sweat — black", "Runie 卫衣 · 黑色", "Runie スウェット — ブラック"),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "블랙" },
          en: { label: "Color", value: "Black" },
          zh: { label: "颜色", value: "黑色" },
          ja: { label: "カラー", value: "ブラック" },
        },
      ]),
      care: care.apparel,
    }),

    "runie-hoodie-black-peek": defineNormalGoods({
      visual: {
        hero: "/products/hoodie-black-peek.webp",
        secondary: "/products/hoodie-black-peek.webp",
        heroAlt: {
          ko: "러니 피크 후디 블랙",
          en: "Runie peek hoodie — black",
          zh: "Runie 探头连帽衫 · 黑色",
          ja: "Runie ピークフーディ — ブラック",
        },
      },
      quote: {
        ko: "후드 쓰면 나도 같이 숨어.",
        en: "Hood up—and I’ll hide with you.",
        zh: "戴上帽子，我也一起躲起来。",
        ja: "フードかぶったら、僕も一緒に隠れる。",
      },
      title: {
        ko: "중앙 러니 피크 그래픽 블랙 후디",
        en: "Black hoodie with center Runie peek graphic",
        zh: "中央印有 Runie 探头图形的黑色连帽衫",
        ja: "中央にRunieピークグラフィックのブラックフーディ",
      },
      lead: {
        ko: "블랙 후디 정면에 러니 피크 그래픽을 크게 올렸습니다. 후드를 쓰면 하루를 조금 가릴 수 있습니다.",
        en: "A large Runie peek graphic on a black hoodie. Hood up—and soft-hide the day.",
        zh: "黑色连帽衫正面有大幅 Runie 探头图形。戴上帽子，就能稍稍遮住这一天。",
        ja: "ブラックフーディ正面に大きなピークグラフィック。フードをかぶれば、一日を少し隠せます。",
      },
      storyTitle: {
        ko: "같이 숨는 후디",
        en: "A hoodie that hides with you",
        zh: "一起躲起来的连帽衫",
        ja: "一緒に隠れるフーディ",
      },
      story: {
        ko: "사람 많은 날, 바람 센 날. 후드 안에서 러니와 잠시 쉬어도 됩니다.",
        en: "Crowded days, windy days. Rest a moment with Runie under the hood.",
        zh: "人多的日子，风大的日子。可以在帽子里和 Runie 歇一会儿。",
        ja: "人が多い日、風の強い日。フードの中でRunieと少し休んでもいい。",
      },
      features: {
        ko: [
          { title: "블랙 후디", body: "강한 실루엣의 기본." },
          { title: "피크 그래픽", body: "중앙 대형 프린트." },
          { title: "후드 착용", body: "써도, 내려도." },
        ],
        en: [
          { title: "Black hoodie", body: "A strong basic silhouette." },
          { title: "Peek graphic", body: "Large center print." },
          { title: "Hood optional", body: "Up or down." },
        ],
        zh: [
          { title: "黑色连帽衫", body: "有力的基础轮廓。" },
          { title: "探头图形", body: "中央大印花。" },
          { title: "帽子可选", body: "戴上或放下。" },
        ],
        ja: [
          { title: "ブラックフーディ", body: "強いベーシックシルエット。" },
          { title: "ピークグラフィック", body: "中央の大きなプリント。" },
          { title: "フード任意", body: "かぶっても下ろしても。" },
        ],
      },
      specs: specs([
        nameRow(
          "러니 피크 후디 블랙",
          "Runie peek hoodie — black",
          "Runie 探头连帽衫 · 黑色",
          "Runie ピークフーディ — ブラック",
        ),
        {
          ko: { label: "소재", value: "코튼 혼방" },
          en: { label: "Material", value: "Cotton blend" },
          zh: { label: "材质", value: "棉混纺" },
          ja: { label: "素材", value: "コットン混" },
        },
        {
          ko: { label: "색상", value: "블랙" },
          en: { label: "Color", value: "Black" },
          zh: { label: "颜色", value: "黑色" },
          ja: { label: "カラー", value: "ブラック" },
        },
      ]),
      care: care.apparel,
    }),

    "crustory-calendar-2027": defineNormalGoods({
      visual: {
        hero: "/products/calendar-2027-jeju.webp",
        secondary: "/products/calendar-2027-face.webp",
        heroAlt: {
          ko: "CRUSTORY 2027 캘린더",
          en: "CRUSTORY 2027 calendar",
          zh: "CRUSTORY 2027 日历",
          ja: "CRUSTORY 2027 カレンダー",
        },
      },
      quote: {
        ko: "365일, 나만의 속도로. 여기엔 결승선이 없어.",
        en: "365 days at your own pace. No finish line here.",
        zh: "365 天，按自己的速度。这里没有终点线。",
        ja: "365日、自分の速度で。ここには決勝線はない。",
      },
      title: {
        ko: "2027 A2 포스터 캘린더 — 제주 해안 / 러니 페이스",
        en: "2027 A2 poster calendar — Jeju coast / Runie face",
        zh: "2027 A2 海报日历 — 济州海岸 / Runie 面孔",
        ja: "2027 A2ポスターカレンダー — 済州海岸 / Runieフェイス",
      },
      lead: {
        ko: "벽에 거는 A2 포스터 캘린더. 제주 해안과 러니 페이스 두 가지 디자인 중 고를 수 있습니다.",
        en: "An A2 poster calendar for the wall. Choose Jeju coast or Runie face.",
        zh: "挂墙的 A2 海报日历。可选济州海岸或 Runie 面孔两种设计。",
        ja: "壁にかけるA2ポスターカレンダー。済州海岸とRunieフェイスの2デザイン。",
      },
      storyTitle: {
        ko: "결승선 없는 1년",
        en: "A year without a finish line",
        zh: "没有终点线的一年",
        ja: "決勝線のない1年",
      },
      story: {
        ko: "달력을 넘기는 일도 천천히. 제주 해안의 공기, 혹은 러니의 얼굴이 매달 곁에 있습니다.",
        en: "Turn the months slowly. Jeju coast air—or Runie’s face—stays beside you each month.",
        zh: "翻月也慢慢来。济州海岸的空气，或 Runie 的面孔，每月都在身边。",
        ja: "月をめくるのもゆっくり。済州海岸の空気か、Runieの顔が毎月そばに。",
      },
      features: {
        ko: [
          { title: "A2 포스터", body: "벽에 거는 큰 캘린더." },
          { title: "디자인 2종", body: "제주 해안 / 러니 페이스." },
          { title: "2027년", body: "한 해의 속도를 함께." },
        ],
        en: [
          { title: "A2 poster", body: "A large wall calendar." },
          { title: "2 designs", body: "Jeju coast / Runie face." },
          { title: "2027", body: "Share the year’s pace." },
        ],
        zh: [
          { title: "A2 海报", body: "大幅挂墙日历。" },
          { title: "两种设计", body: "济州海岸 / Runie 面孔。" },
          { title: "2027", body: "一起走过一年的节奏。" },
        ],
        ja: [
          { title: "A2ポスター", body: "壁掛けの大きなカレンダー。" },
          { title: "デザイン2種", body: "済州海岸 / Runieフェイス。" },
          { title: "2027年", body: "一年の速度を一緒に。" },
        ],
      },
      specs: specs([
        nameRow(
          "CRUSTORY 2027 캘린더",
          "CRUSTORY 2027 calendar",
          "CRUSTORY 2027 日历",
          "CRUSTORY 2027 カレンダー",
        ),
        {
          ko: { label: "규격", value: "A2 포스터" },
          en: { label: "Size", value: "A2 poster" },
          zh: { label: "规格", value: "A2 海报" },
          ja: { label: "規格", value: "A2ポスター" },
        },
        {
          ko: { label: "옵션", value: "디자인 — 제주 해안, 러니 페이스" },
          en: { label: "Options", value: "Design — Jeju coast, Runie face" },
          zh: { label: "选项", value: "设计 — 济州海岸、Runie 面孔" },
          ja: { label: "オプション", value: "デザイン — 済州海岸、Runieフェイス" },
        },
      ]),
      care: care.paper,
    }),
  };
}
