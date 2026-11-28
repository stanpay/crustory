"use client";

import { useT } from "@/components/i18n/LocaleProvider";

/**
 * RUNIE — 은퇴한 제주 경주마. 무심한 반쯤 감긴 눈이 캐릭터의 핵심.
 * 이미지는 `scripts/generate-site-images.py`가 `참고/디자인` 원본에서 만든다.
 */

const POSES = {
  /** 가슴 위 정면 — 타일 아래에서 올라오는 구도 */
  front: { src: "/images/runie/runie-front.webp", width: 681, height: 733 },
  /** 서 있는 전신 */
  stand: { src: "/images/runie/runie-stand.webp", width: 624, height: 1200 },
  /** 앉아 있는 전신 */
  sit: { src: "/images/runie/runie-sit.webp", width: 863, height: 1200 },
  /** 엎드려 쉬는 모습 */
  rest: { src: "/images/runie/runie-rest.webp", width: 1000, height: 730 },
  /** 눈까지만 — 아래에서 고개만 내민 모습 */
  peek: { src: "/images/runie/runie-peek.webp", width: 480, height: 198 },
} as const;

export type RuniePose = keyof typeof POSES;

type Props = {
  className?: string;
  /** 대체 텍스트. 장식용이면 빈 문자열을 넘긴다. undefined면 기본 번역(러니). */
  title?: string;
  pose?: RuniePose;
  /** 첫 화면에 바로 보이는 이미지면 true (지연 로딩하지 않음) */
  eager?: boolean;
};

export function Runie({ className, title, pose = "front", eager = false }: Props) {
  const t = useT();
  const { src, width, height } = POSES[pose];
  const alt = title === undefined ? t("runieAlt") : title;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      className={["runie", `runie--${pose}`, className].filter(Boolean).join(" ")}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
