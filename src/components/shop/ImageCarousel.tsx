"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type TransitionEvent,
} from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PRODUCT_IMAGE_FALLBACK } from "@/lib/format";

const AUTO_MS = 1500;

type Props = {
  images: string[];
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  /** When set, overrides hover/focus pause (e.g. parent card hover). */
  paused?: boolean;
  /** PDP LCP — 첫 장에 high fetch priority */
  priority?: boolean;
};

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden
    >
      <path
        d={
          dir === "left"
            ? "M11.5 3.5 6 9l5.5 5.5"
            : "M6.5 3.5 12 9l-5.5 5.5"
        }
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ImageCarousel({
  images,
  alt = "",
  className = "",
  width = 800,
  height = 800,
  paused: pausedProp,
  priority = false,
}: Props) {
  const { t } = useLocale();
  const slides = images.length > 0 ? images : [PRODUCT_IMAGE_FALLBACK];
  const count = slides.length;
  const multi = count > 1;
  const loopSlides = multi ? [...slides, slides[0]] : slides;

  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [timerKey, setTimerKey] = useState(0);
  const [pausedLocal, setPausedLocal] = useState(false);
  const pendingPrev = useRef(false);
  const paused = pausedProp ?? pausedLocal;

  const realIndex = pos >= count ? 0 : pos;

  useLayoutEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => {
      setAnimate(true);
      if (pendingPrev.current) {
        pendingPrev.current = false;
        setPos(count - 1);
      }
    });
    return () => cancelAnimationFrame(id);
  }, [animate, pos, count]);

  useEffect(() => {
    if (!multi || paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setAnimate(true);
      setPos((p) => (p >= count ? p : p + 1));
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [multi, count, timerKey, paused]);

  useEffect(() => {
    if (pos <= count) return;
    setAnimate(false);
    setPos(0);
  }, [pos, count]);

  const onTrackTransitionEnd = useCallback(
    (e: TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName !== "transform") return;
      if (e.target !== e.currentTarget) return;
      if (pos !== count) return;
      setAnimate(false);
      setPos(0);
    },
    [pos, count],
  );

  const go = useCallback(
    (dir: -1 | 1) => (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setTimerKey((k) => k + 1);

      if (dir === 1) {
        setAnimate(true);
        setPos((p) => (p >= count ? p : p + 1));
        return;
      }

      if (pos > 0) {
        setAnimate(true);
        setPos((p) => p - 1);
        return;
      }

      pendingPrev.current = true;
      setAnimate(false);
      setPos(count);
    },
    [pos, count],
  );

  return (
    <div
      className={`img-carousel${className ? ` ${className}` : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={alt || undefined}
      onMouseEnter={() => {
        if (pausedProp === undefined) setPausedLocal(true);
      }}
      onMouseLeave={() => {
        if (pausedProp === undefined) setPausedLocal(false);
      }}
      onFocusCapture={() => {
        if (pausedProp === undefined) setPausedLocal(true);
      }}
      onBlurCapture={(e) => {
        if (pausedProp !== undefined) return;
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPausedLocal(false);
        }
      }}
    >
      <div className="img-carousel__frame">
        <div
          className={`img-carousel__track${animate ? "" : " is-instant"}`}
          style={{ transform: `translate3d(-${pos * 100}%, 0, 0)` }}
          onTransitionEnd={onTrackTransitionEnd}
        >
          {loopSlides.map((src, i) => {
            const isLcp = priority && i === 0;
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${src}-${i}`}
                src={src}
                alt={i === realIndex ? alt : ""}
                width={width}
                height={height}
                loading={isLcp || i === 0 ? "eager" : "lazy"}
                fetchPriority={isLcp ? "high" : i === 0 ? "auto" : "low"}
                decoding={isLcp ? "sync" : "async"}
                draggable={false}
                aria-hidden={i !== realIndex}
              />
            );
          })}
        </div>
      </div>

      {multi && (
        <>
          <button
            type="button"
            className="img-carousel__nav img-carousel__nav--prev"
            onClick={go(-1)}
            aria-label={t("imagePrev")}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            className="img-carousel__nav img-carousel__nav--next"
            onClick={go(1)}
            aria-label={t("imageNext")}
          >
            <Chevron dir="right" />
          </button>
          <div className="img-carousel__dots" aria-hidden>
            {slides.map((src, i) => (
              <span
                key={src}
                className={`img-carousel__dot${i === realIndex ? " is-active" : ""}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
