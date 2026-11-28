import { WORDMARK_PATH, WORDMARK_VIEW_BOX } from "./wordmark-path";

type WordmarkProps = {
  className?: string;
  /** When parent already has an accessible name, hide decorative SVG. */
  decorative?: boolean;
};

/**
 * Official CRUSTORY logo (crustory_logo.pdf black) — outlines, not live text.
 * Parent keeps `.wordmark` for sizing/color; the logo follows `currentColor`.
 */
export function Wordmark({ className = "wordmark__svg", decorative = true }: WordmarkProps) {
  return (
    <svg
      className={className}
      viewBox={WORDMARK_VIEW_BOX}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      focusable="false"
    >
      {!decorative && <title>CRUSTORY</title>}
      <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
