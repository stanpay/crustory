-- 1128 신규 굿즈 17종: 예약판매(PREORDER) → 판매중(NORMAL)
UPDATE "Product"
SET "saleType" = 'NORMAL'::"SaleType",
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" IN (
  'runie-mug-peek',
  'runie-bottle-opener',
  'runie-apron-red',
  'runie-sweat-navy-dolhareubang',
  'runie-cap-beige',
  'runie-cap-terracotta',
  'runie-tote-knot',
  'runie-hoodie-gray-logo',
  'runie-pouch-zip',
  'crustory-business-card',
  'runie-sticker-heart-red',
  'runie-sticker-heart-orange',
  'runie-shot-glass',
  'runie-can-glass',
  'runie-sweat-black-chest',
  'runie-hoodie-black-peek',
  'crustory-calendar-2027'
);
