/** 피자 페이지 설정 기본값 (기존 messages.ts 문구) */
export function defaultPizzaPageSettingsData() {
  const i18n = (en: string, zh: string, ja: string) => JSON.stringify({ en, zh, ja });

  return {
    id: "default" as const,
    title: "혼자 먹기 딱 좋은 8인치",
    titleI18n: i18n(
      "8 inches — just right for one",
      "刚好一人份的8寸",
      "一人にちょうどいい8インチ",
    ),
    lead: "제주 식재료로 만든 1인 피자. 1호점 오픈을 준비하고 있어요.",
    leadI18n: i18n(
      "One-person pizza with Jeju ingredients. Our first store is on the way.",
      "用济州食材做的一人披萨。1号店开业筹备中。",
      "済州の食材でつくる一人ピザ。1号店オープンを準備しています。",
    ),
    menuTitle: "메뉴",
    menuTitleI18n: i18n("Menu", "菜单", "メニュー"),
    menuNote:
      "2026년 7월 유료 팝업 때의 메뉴와 가격이에요. 정식 메뉴와 가격은 1호점 오픈 때 확정돼요.",
    menuNoteI18n: i18n(
      "Menu and prices from the July 2026 paid popup. Final menu and prices will be set when the first store opens.",
      "以上为 2026 年 7 月付费快闪时的菜单与价格。正式菜单与价格将在 1 号店开业时确定。",
      "2026年7月の有料ポップアップ時点のメニューと価格です。正式メニューと価格は1号店オープン時に確定します。",
    ),
    sauceTitle: "멜젓 갈릭 디핑소스",
    sauceTitleI18n: i18n(
      "Meljeot garlic dipping sauce",
      "鱼酱蒜香蘸酱",
      "メルジョットガーリックディップ",
    ),
    sauceNote:
      "피자를 찍어 먹는 제주식 멜젓 갈릭 소스. 팝업에서 “소스만 따로 사고 싶다”는 요청이 이어져, 튜브 제품으로도 준비하고 있어요. (오른쪽은 패키지 시안)",
    sauceNoteI18n: i18n(
      "A Jeju-style meljeot garlic sauce for dipping pizza. Guests kept asking to buy the sauce alone, so we're also preparing a tube product. (Right: package mockup)",
      "蘸披萨吃的济州风味鱼酱蒜香酱。快闪时不断有人想单独买酱，我们也在准备软管装。（右图为包装草案）",
      "ピザにつける済州風メルジョットガーリックソース。ポップアップで「ソースだけ欲しい」という声が続き、チューブ商品も準備中です。（右はパッケージ案）",
    ),
    sauceImage1: "/images/pizza/sauce-dip.webp",
    sauceImage2: "/images/pizza/sauce-tube.webp",
    teaserTitle: "티저 필름",
    teaserTitleI18n: i18n("Teaser film", "预告短片", "ティーザーフィルム"),
    teaserVideoUrl: "/videos/runie-the-secret-is-served.mp4",
    teaserPosterUrl: "/videos/runie-the-secret-is-served.webp",
    teaserCaption: "THE SECRET IS SERVED.",
    pkgNo: "Package",
    pkgNoI18n: i18n("Package", "Package", "Package"),
    pkgTitle: "RUNIE FOLD",
    pkgBody:
      "접어서 한 손에 들고 다닐 수 있는 패키지. 바다 앞에서, 오름 아래에서, 숙소에서 혼자 먹기 편하도록 준비하고 있어요.",
    pkgBodyI18n: i18n(
      "A package you can fold and carry in one hand — easy to eat alone by the sea, under an oreum, or at your stay.",
      "可折叠单手携带的包装。方便在海边、山丘下或住宿处独自享用。",
      "折りたたんで片手で持てるパッケージ。海辺で、オルムの下で、宿で、ひとりで食べやすいように準備しています。",
    ),
    storeNo: "Store",
    storeNoI18n: i18n("Store", "Store", "Store"),
    storeTitle: "1호점 안내",
    storeTitleI18n: i18n("First store", "1号店信息", "1号店のご案内"),
    storeBody:
      "위치, 운영 시간, 방문 안내는 오픈 일정에 맞춰 이곳에 알려드릴게요. 이후 픽업 주문도 연결할 예정이에요.",
    storeBodyI18n: i18n(
      "Location, hours, and visit info will appear here as we open. Pickup orders will follow.",
      "位置、营业时间与到访说明会随开业进度在此公布。之后也将接入取餐订单。",
      "場所・営業時間・来店案内はオープンに合わせてここに掲載します。その後ピックアップ注文もつなぐ予定です。",
    ),
    storeCta: "오픈 소식 문의하기",
    storeCtaI18n: i18n(
      "Ask about the opening",
      "咨询开业消息",
      "オープン情報を問い合わせる",
    ),
    storeCtaHref: "https://pf.kakao.com/_npFwX",
  };
}
