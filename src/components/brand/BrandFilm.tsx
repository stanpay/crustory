"use client";

import { useT } from "@/components/i18n/LocaleProvider";

/**
 * 러니 브랜드 필름 (10초 안팎의 티저).
 * 영상과 포스터는 `scripts/generate-site-videos.sh`가 `참고/디자인/러니영상` 원본에서 만든다.
 */
const FILMS = {
  noFinishLine: {
    title: "NO FINISH LINE",
    src: "/videos/runie-no-finish-line.mp4",
    poster: "/videos/runie-no-finish-line.webp",
  },
  theFirstCut: {
    title: "THE FIRST CUT.",
    src: "/videos/runie-the-first-cut.mp4",
    poster: "/videos/runie-the-first-cut.webp",
  },
  theSecretIsServed: {
    title: "THE SECRET IS SERVED.",
    src: "/videos/runie-the-secret-is-served.mp4",
    poster: "/videos/runie-the-secret-is-served.webp",
  },
} as const;

export type FilmName = keyof typeof FILMS;

type Props =
  | { name: FilmName; src?: never; poster?: never; title?: never }
  | {
      name?: never;
      src: string;
      poster?: string;
      title?: string;
    };

export function BrandFilm(props: Props) {
  const t = useT();
  const film =
    props.name != null
      ? FILMS[props.name]
      : {
          title: props.title || "",
          src: props.src,
          poster: props.poster || "",
        };
  const { title, src, poster } = film;

  return (
    <figure className="film">
      {/* preload="none": 재생을 누르기 전에는 포스터만 받는다 (소리가 있어 자동 재생하지 않음) */}
      <video
        controls
        playsInline
        preload="none"
        poster={poster || undefined}
        width={1920}
        height={1080}
        aria-label={t("filmAria", { title: title || "film" })}
      >
        <source src={src} type="video/mp4" />
        {t("filmUnsupported")}
      </video>
      {title ? <figcaption>{title}</figcaption> : null}
    </figure>
  );
}
