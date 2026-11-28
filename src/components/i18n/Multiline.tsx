import { Fragment } from "react";

/** 메시지에 넣은 `\n`을 `<br />`로 렌더 */
export function Multiline({ text }: { text: string }) {
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}
