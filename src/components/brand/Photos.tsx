"use client";

import { useT } from "@/components/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n";

/**
 * 사이트 곳곳에 쓰는 브랜드 사진.
 * 이미지는 `scripts/generate-site-images.py`가 `참고/디자인` 원본에서 만든다.
 */
const PHOTOS = {
  /** 8인치 피자 3종 (배경을 지운 컷아웃) */
  pizzaHeukdwaeji: {
    src: "/images/pizza/pizza-heukdwaeji.webp",
    width: 1000,
    height: 793,
    altKey: "photoPizzaHeukdwaeji" as const satisfies MessageKey,
  },
  pizzaDanggeun: {
    src: "/images/pizza/pizza-danggeun.webp",
    width: 1000,
    height: 793,
    altKey: "photoPizzaDanggeun" as const satisfies MessageKey,
  },
  pizzaBanban: {
    src: "/images/pizza/pizza-banban.webp",
    width: 1000,
    height: 787,
    altKey: "photoPizzaBanban" as const satisfies MessageKey,
  },
  /** 멜젓 갈릭 디핑소스 */
  sauceDip: {
    src: "/images/pizza/sauce-dip.webp",
    width: 868,
    height: 771,
    altKey: "photoSauceDip" as const satisfies MessageKey,
  },
  sauceTube: {
    src: "/images/pizza/sauce-tube.webp",
    width: 452,
    height: 1200,
    altKey: "photoSauceTube" as const satisfies MessageKey,
  },
  /** 러니 굿즈 라인업 (티셔츠·모자·토트백·키링·머그) */
  goodsLineup: {
    src: "/images/goods/goods-lineup.webp",
    width: 1122,
    height: 1402,
    altKey: "photoGoodsLineup" as const satisfies MessageKey,
  },
  /** 티셔츠 착용 컷 */
  teeCharcoalWear: {
    src: "/products/tee-charcoal-wear.webp",
    width: 960,
    height: 1200,
    altKey: "photoTeeCharcoalWear" as const satisfies MessageKey,
  },
  teeWhiteWear: {
    src: "/products/tee-white-wear.webp",
    width: 960,
    height: 1280,
    altKey: "photoTeeWhiteWear" as const satisfies MessageKey,
  },
  /** 러니가 혼행객에게 쓴 편지 */
  runieLetter: {
    src: "/images/story/runie-letter.webp",
    width: 1000,
    height: 1250,
    altKey: "photoRunieLetter" as const satisfies MessageKey,
  },
} as const;

export type PhotoName = keyof typeof PHOTOS;

type Props = {
  name: PhotoName;
};

export function Photo({ name }: Props) {
  const t = useT();
  const { src, width, height, altKey } = PHOTOS[name];

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={width}
      height={height}
      alt={t(altKey)}
      loading="lazy"
      decoding="async"
    />
  );
}
