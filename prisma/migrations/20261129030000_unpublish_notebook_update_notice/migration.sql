-- 러니 여행노트 미판매: 공개 해제 (행 없으면 0행)
UPDATE "Product"
SET "published" = false, "updatedAt" = CURRENT_TIMESTAMP
WHERE "slug" = 'runie-travel-notebook';

-- 상단 공지: 여행노트 문구 제거, /shop 링크로 교체
UPDATE "Notice"
SET
  "title" = '굿즈 샵 열어두었어요 · [보러 가기](/shop)',
  "titleI18n" = '{"en":"Goods shop is open · [Shop](/shop)","zh":"好物商店已开放 · [去看看](/shop)","ja":"グッズショップオープン中 · [見る](/shop)"}',
  "linkHref" = '/shop',
  "linkLabel" = '보러 가기',
  "updatedAt" = CURRENT_TIMESTAMP
WHERE "active" = true;
