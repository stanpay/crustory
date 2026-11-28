-- 프로덕션에 PizzaItem SIGNATURE 행이 없으면 시드와 동일한 3종(+이미지)을 백필한다.
-- 이미 SIGNATURE가 하나라도 있으면(어드민 등록 등) 건드리지 않는다.

INSERT INTO "PizzaItem" (
  "id", "kind", "name", "nameI18n", "meta", "metaI18n",
  "description", "descriptionI18n", "priceLabel", "priceLabelI18n",
  "imageUrl", "published", "sortOrder", "createdAt", "updatedAt"
)
SELECT
  item."id",
  'SIGNATURE'::"PizzaKind",
  item."name",
  item."nameI18n",
  item."meta",
  item."metaI18n",
  item."description",
  item."descriptionI18n",
  '',
  '{}',
  item."imageUrl",
  true,
  item."sortOrder",
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
FROM (
  VALUES
    (
      'pizza_sig_heukdwaeji',
      '대정 마농 흑돼지 피자',
      '{"en":"Daejeong Manong black pork pizza","zh":"大静马农黑猪肉披萨","ja":"大静マノン黒豚ピザ"}',
      'Signature · 12,900원',
      '{"en":"Signature · ₩12,900","zh":"Signature · 12,900韩元","ja":"Signature · 12,900ウォン"}',
      '대정 마농(마늘)과 제주 흑돼지를 올린 시그니처. 7월 팝업에서 가장 많이 팔렸어요.',
      '{"en":"Signature with Daejeong garlic (manong) and Jeju black pork — our July popup bestseller.","zh":"大静蒜（马农）与济州黑猪肉的招牌款。七月快闪店卖得最好。","ja":"大静のマノン（にんにく）と済州黒豚のシグネチャー。7月ポップアップで一番売れました。"}',
      '/images/pizza/pizza-heukdwaeji.webp',
      0
    ),
    (
      'pizza_sig_danggeun',
      '구좌 당근 핫치킨 피자',
      '{"en":"Gujwa carrot hot chicken pizza","zh":"旧左胡萝卜辣鸡披萨","ja":"旧左にんじんホットチキンピザ"}',
      'Signature · 12,900원',
      '{"en":"Signature · ₩12,900","zh":"Signature · 12,900韩元","ja":"Signature · 12,900ウォン"}',
      '구좌 당근 라페와 핫치킨을 올린 시그니처.',
      '{"en":"Signature with Gujwa carrot rapée and hot chicken.","zh":"旧左胡萝卜泥与辣鸡的招牌款。","ja":"旧左のにんじんラペとホットチキンのシグネチャー。"}',
      '/images/pizza/pizza-danggeun.webp',
      1
    ),
    (
      'pizza_sig_banban',
      '흑돼지 + 당근 반반',
      '{"en":"Black pork + carrot half & half","zh":"黑猪肉 + 胡萝卜各半","ja":"黒豚＋にんじん ハーフ＆ハーフ"}',
      'Half & Half',
      '{"en":"Half & Half","zh":"Half & Half","ja":"Half & Half"}',
      '두 시그니처를 한 판에 반씩. 팝업에서 가장 많이 고른 구성이에요.',
      '{"en":"Both signatures on one pie. The popup''s most-picked combo.","zh":"两款招牌各一半。快闪店最受欢迎的组合。","ja":"二つのシグネチャーを一枚に半分ずつ。ポップアップでいちばん選ばれた構成です。"}',
      '/images/pizza/pizza-banban.webp',
      2
    )
) AS item (
  "id", "name", "nameI18n", "meta", "metaI18n",
  "description", "descriptionI18n", "imageUrl", "sortOrder"
)
WHERE NOT EXISTS (
  SELECT 1 FROM "PizzaItem" WHERE "kind" = 'SIGNATURE'
);
