-- 데이터 마이그레이션 (스키마 변경 없음)
-- 임시 SVG 상품 이미지를 실제 사진(public/products/*.webp)으로 바꾼다.
-- images(JSON 배열 문자열) 안의 임시 경로만 치환하므로, 관리자가 직접 올린 이미지는 그대로 남는다.
-- 여행노트(/products/notebook.svg)는 대응하는 실제 사진이 없어 바꾸지 않는다.

UPDATE "Product"
SET "images" = REPLACE("images", '"/products/plush-keyring.svg"', '"/products/plush-keyring.webp"'),
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "images" LIKE '%"/products/plush-keyring.svg"%';

UPDATE "Product"
SET "images" = REPLACE("images", '"/products/acrylic-keyring.svg"', '"/products/acrylic-keyring.webp"'),
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "images" LIKE '%"/products/acrylic-keyring.svg"%';

UPDATE "Product"
SET "images" = REPLACE("images", '"/products/sticker.svg"', '"/products/sticker.webp"'),
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "images" LIKE '%"/products/sticker.svg"%';

UPDATE "Product"
SET "images" = REPLACE("images", '"/products/postcard.svg"', '"/products/postcard.webp"'),
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "images" LIKE '%"/products/postcard.svg"%';
