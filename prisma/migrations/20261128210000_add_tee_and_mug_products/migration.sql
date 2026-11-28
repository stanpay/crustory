-- 데이터 마이그레이션 (스키마 변경 없음)
-- 러니 굿즈 3종(티셔츠 2종, 머그컵)을 예약판매 상품으로 추가한다.
-- 이미지는 public/products/*.webp — 이 파일들이 배포된 뒤에 적용해야 한다.
-- 같은 slug의 상품이 이미 있으면(관리자가 먼저 등록한 경우) 건드리지 않는다.
-- createdAt을 1ms씩 벌려 Shop 목록(createdAt 오름차순)에서 아래 순서대로 나오게 한다.

INSERT INTO "Product" (
    "id", "name", "slug", "description", "runieNote", "detailHtml", "detailCss",
    "price", "stock", "images", "saleType", "options", "category", "published", "featured",
    "createdAt", "updatedAt"
)
SELECT
    item."id",
    item."name",
    item."slug",
    item."description",
    item."runieNote",
    '<section class="note-band"><div class="note-band__inner"><blockquote>“' || item."runieNote" || '”<cite>— 러니, 은퇴한 제주 경주마</cite></blockquote></div></section>',
    '.note-band{background:#1e1b17;color:#f3f0e8;padding:2.5rem 0}.note-band__inner{max-width:720px;margin:0 auto;padding:0 1.25rem}.note-band blockquote{margin:0;font-size:1.15rem;line-height:1.7;font-weight:600;letter-spacing:-0.02em}.note-band cite{display:block;margin-top:0.85rem;font-size:0.85rem;font-style:normal;opacity:0.7}',
    item."price",
    30,
    item."images",
    'PREORDER'::"SaleType",
    '[]',
    'goods',
    true,
    false,
    CURRENT_TIMESTAMP + item."position" * INTERVAL '1 millisecond',
    CURRENT_TIMESTAMP
FROM (
    VALUES
        (
            1,
            'goods_runie_tee_charcoal',
            '러니 티셔츠 차콜',
            'runie-tee-charcoal',
            '러니 얼굴과 CRUSTORY 로고를 앞면에 프린트한 워싱 차콜 반팔 티셔츠.',
            '입는다고 빨라지진 않아. 그게 좋은 거야.',
            29900,
            '["/products/tee-charcoal.webp","/products/tee-charcoal-wear.webp","/products/tee-charcoal-print.webp"]'
        ),
        (
            2,
            'goods_runie_carrot_tee_white',
            '러니 당근 티셔츠 화이트',
            'runie-carrot-tee-white',
            'CRUSTORY 로고 아래 러니와 당근 아홉 칸을 프린트한 화이트 반팔 티셔츠.',
            '당근은 내가 다 먹었어. 티셔츠에 있는 건 그림이야.',
            29900,
            '["/products/tee-white.webp","/products/tee-white-wear.webp"]'
        ),
        (
            3,
            'goods_runie_mug',
            '러니 머그컵',
            'runie-mug',
            '러니 얼굴이 그려진 화이트 머그컵.',
            '천천히 마셔. 식어도 괜찮아.',
            8000,
            '["/products/mug.webp"]'
        )
) AS item ("position", "id", "name", "slug", "description", "runieNote", "price", "images")
ON CONFLICT ("slug") DO NOTHING;
