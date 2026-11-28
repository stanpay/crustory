-- 프로덕션에 PizzaItem MENU 행이 없으면 시드와 동일한 7종을 백필한다.
-- 이미 MENU가 하나라도 있으면(어드민 등록 등) 건드리지 않는다.

INSERT INTO "PizzaItem" (
  "id", "kind", "name", "nameI18n", "meta", "metaI18n",
  "description", "descriptionI18n", "priceLabel", "priceLabelI18n",
  "imageUrl", "published", "sortOrder", "createdAt", "updatedAt"
)
SELECT
  item."id",
  'MENU'::"PizzaKind",
  item."name",
  item."nameI18n",
  '',
  '{}',
  item."description",
  item."descriptionI18n",
  item."priceLabel",
  item."priceLabelI18n",
  '',
  true,
  item."sortOrder",
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
FROM (
  VALUES
    (
      'pizza_menu_manong',
      '대정 마농 흑돼지 피자',
      '{"en":"Daejeong Manong black pork pizza","zh":"大静马农黑猪肉披萨","ja":"大静マノン黒豚ピザ"}',
      '제주 흑돼지와 대정 마농',
      '{"en":"Jeju black pork & Daejeong garlic","zh":"济州黑猪肉与大静蒜","ja":"済州黒豚と大静マノン"}',
      '12,900원',
      '{"en":"₩12,900","zh":"12,900韩元","ja":"12,900ウォン"}',
      0
    ),
    (
      'pizza_menu_carrot',
      '구좌 당근 핫치킨 피자',
      '{"en":"Gujwa carrot hot chicken pizza","zh":"旧左胡萝卜辣鸡披萨","ja":"旧左にんじんホットチキンピザ"}',
      '구좌 당근 라페와 핫치킨',
      '{"en":"Gujwa carrot rapée & hot chicken","zh":"旧左胡萝卜泥与辣鸡","ja":"旧左にんじんラペとホットチキン"}',
      '12,900원',
      '{"en":"₩12,900","zh":"12,900韩元","ja":"12,900ウォン"}',
      1
    ),
    (
      'pizza_menu_potato',
      '포테이토 피자',
      '{"en":"Potato pizza","zh":"土豆披萨","ja":"ポテトピザ"}',
      '',
      '{}',
      '10,900원',
      '{"en":"₩10,900","zh":"10,900韩元","ja":"10,900ウォン"}',
      2
    ),
    (
      'pizza_menu_pepperoni',
      '페퍼로니 피자',
      '{"en":"Pepperoni pizza","zh":"意式辣肠披萨","ja":"ペパロニピザ"}',
      '',
      '{}',
      '9,900원',
      '{"en":"₩9,900","zh":"9,900韩元","ja":"9,900ウォン"}',
      3
    ),
    (
      'pizza_menu_cheese',
      '치즈 피자',
      '{"en":"Cheese pizza","zh":"芝士披萨","ja":"チーズピザ"}',
      '',
      '{}',
      '8,900원',
      '{"en":"₩8,900","zh":"8,900韩元","ja":"8,900ウォン"}',
      4
    ),
    (
      'pizza_menu_half',
      '반반',
      '{"en":"Half & half","zh":"各半","ja":"ハーフ＆ハーフ"}',
      '흑돼지 + 당근',
      '{"en":"Black pork + carrot","zh":"黑猪肉 + 胡萝卜","ja":"黒豚＋にんじん"}',
      '',
      '{}',
      5
    ),
    (
      'pizza_menu_meljeot',
      '멜젓 갈릭 디핑소스',
      '{"en":"Meljeot garlic dipping sauce","zh":"鱼酱蒜香蘸酱","ja":"メルジョットガーリックディップ"}',
      '제주식 멜젓으로 만든 갈릭 디핑소스',
      '{"en":"Garlic dip made with Jeju-style meljeot","zh":"用济州风味鱼酱做的蒜香蘸酱","ja":"済州風メルジョットのガーリックディップ"}',
      '1,000원',
      '{"en":"₩1,000","zh":"1,000韩元","ja":"1,000ウォン"}',
      6
    )
) AS item (
  "id", "name", "nameI18n", "description", "descriptionI18n",
  "priceLabel", "priceLabelI18n", "sortOrder"
)
WHERE NOT EXISTS (
  SELECT 1 FROM "PizzaItem" WHERE "kind" = 'MENU'
);
