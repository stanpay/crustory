"use client";

import { useId, useRef, useState, type ReactNode } from "react";

type Props = {
  html: string;
  css: string;
  onHtmlChange: (html: string) => void;
  onCssChange: (css: string) => void;
  productName?: string;
  /** 기본: 상세 페이지. 배너 등에서 라벨만 바꿀 때 */
  title?: string;
  hint?: ReactNode;
  uploadFolder?: "products" | "banners";
  promptKind?: "product" | "banner";
};

function buildPrompt(
  productName: string,
  imageUrls: string[],
  promptKind: "product" | "banner",
) {
  const imagesBlock =
    imageUrls.length > 0
      ? imageUrls.map((url, i) => `- 이미지${i + 1}: ${url}`).join("\n")
      : "- (없으면 생략 가능. 관리자에서 올린 뒤 다시 복사하면 URL이 들어감)";

  const subject =
    promptKind === "banner"
      ? `CRUSTORY 홈 intro 배너용 HTML/CSS를 만들어줘.

[배너]
- 이름/컨셉: ${productName.trim() || "(배너)"}
- 영역: 홈 왼쪽 intro (대략 5:4), 꽉 차게`
      : `CRUSTORY 상품 상세페이지용 HTML/CSS를 만들어줘.

[상품]
- 상품명: ${productName.trim() || "(상품명)"}
- 설명/강조점: (여기 적어주세요)`;

  return `${subject}

[이미지 URL]
${imagesBlock}

[필수 — 이것만]
1. 모바일·PC 반응형
2. 텍스트는 한국어·영어·중국어·일본어 (레이아웃·이미지는 동일)
3. HTML은 파일 1개, CSS는 1개
4. 언어별 내용은 루트에 data-locale="ko|en|zh|ja" 로 감싸기
5. <script>, onclick 금지

디자인은 자유롭게.

[출력 형식]
=== CSS ===
(공용 CSS)

=== HTML ===
<section data-locale="ko">...한국어...</section>
<section data-locale="en">...English...</section>
<section data-locale="zh">...中文...</section>
<section data-locale="ja">...日本語...</section>`;
}

function readTextFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("파일을 읽을 수 없습니다."));
    reader.readAsText(file, "utf-8");
  });
}

function section(text: string, name: string) {
  const re = new RegExp(
    `===\\s*${name}\\s*===\\s*([\\s\\S]*?)(?===\\s*[A-Z][A-Z0-9 ]*\\s*===|$)`,
    "i",
  );
  return text.match(re)?.[1]?.trim() || undefined;
}

function parseAiOutput(text: string) {
  return {
    css: section(text, "CSS"),
    html: section(text, "HTML"),
  };
}

export function ProductDetailEditor({
  html,
  css,
  onHtmlChange,
  onCssChange,
  productName = "",
  title = "상세 페이지 (HTML / CSS)",
  hint,
  uploadFolder = "products",
  promptKind = "product",
}: Props) {
  const resolvedHint =
    hint ??
    (
      <>
        HTML·CSS는 <strong>각 1개</strong>만 넣으면 됩니다. 다국어는 같은 HTML 안에서{" "}
        <code>data-locale=&quot;ko|en|zh|ja&quot;</code> 블록으로 구분하고, 사이트 언어에 맞는
        블록만 보여 줍니다.
      </>
    );
  const htmlId = useId();
  const cssId = useId();
  const htmlFileRef = useRef<HTMLInputElement>(null);
  const cssFileRef = useRef<HTMLInputElement>(null);
  const imageFileRef = useRef<HTMLInputElement>(null);
  const pasteRef = useRef<HTMLTextAreaElement>(null);
  const [detailImages, setDetailImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [pasteMsg, setPasteMsg] = useState("");

  const prompt = buildPrompt(productName, detailImages, promptKind);

  function insertImageTag(url: string) {
    const tag = `\n<img src="${url}" alt="" style="max-width:100%;height:auto;display:block;" />\n`;
    onHtmlChange(`${html.trimEnd()}${tag}`);
  }

  async function onUploadImages(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.append("file", file);
        body.append("folder", uploadFolder);
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const data = (await res.json()) as { url?: string; error?: string };
        if (!res.ok || !data.url) throw new Error(data.error || "업로드 실패");
        uploaded.push(data.url);
      }
      setDetailImages((prev) => [...prev, ...uploaded]);
      let next = html;
      for (const url of uploaded) {
        next = `${next.trimEnd()}\n<img src="${url}" alt="" style="max-width:100%;height:auto;display:block;" />\n`;
      }
      onHtmlChange(next);
    } catch (e) {
      alert(e instanceof Error ? e.message : "업로드 실패");
    } finally {
      setUploading(false);
    }
  }

  async function onPickHtml(file: File | null) {
    if (!file) return;
    if (
      !/\.(html?|txt)$/i.test(file.name) &&
      file.type &&
      !file.type.includes("html") &&
      file.type !== "text/plain"
    ) {
      alert("HTML 또는 텍스트 파일을 선택해 주세요.");
      return;
    }
    try {
      onHtmlChange(await readTextFile(file));
    } catch (e) {
      alert(e instanceof Error ? e.message : "파일 읽기 실패");
    }
  }

  async function onPickCss(file: File | null) {
    if (!file) return;
    if (!/\.css$/i.test(file.name) && file.type && file.type !== "text/css") {
      alert("CSS 파일을 선택해 주세요.");
      return;
    }
    try {
      onCssChange(await readTextFile(file));
    } catch (e) {
      alert(e instanceof Error ? e.message : "파일 읽기 실패");
    }
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    } catch {
      alert("복사에 실패했습니다. 직접 드래그해 복사해 주세요.");
    }
  }

  function applyPaste() {
    const raw = pasteRef.current?.value ?? "";
    const parsed = parseAiOutput(raw);
    if (parsed.css) onCssChange(parsed.css);
    if (parsed.html) {
      onHtmlChange(parsed.html);
      setPasteMsg(parsed.css ? "HTML·CSS 반영했습니다." : "HTML 반영했습니다.");
      return;
    }
    if (raw.trim().startsWith("<")) {
      onHtmlChange(raw.trim());
      setPasteMsg("HTML 반영했습니다.");
      return;
    }
    setPasteMsg("=== HTML === / === CSS === 형식으로 붙여넣어 주세요.");
  }

  return (
    <div className="admin-detail-editor">
      <div className="admin-detail-editor__head">
        <div>
          <h2 className="admin-detail-editor__title">{title}</h2>
          <p className="admin-detail-editor__hint">{resolvedHint}</p>
        </div>
      </div>

      <div className="admin-detail-editor__images">
        <div className="admin-detail-editor__label-row">
          <p className="admin-detail-editor__ai-title">상세 이미지</p>
          <div className="admin-detail-editor__file-actions">
            <input
              ref={imageFileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
              multiple
              hidden
              onChange={(e) => {
                void onUploadImages(e.target.files);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="btn btn-ghost"
              disabled={uploading}
              onClick={() => imageFileRef.current?.click()}
            >
              {uploading ? "업로드 중…" : "이미지 업로드"}
            </button>
          </div>
        </div>
        <p className="admin-detail-editor__locale-hint">
          올리면 HTML 끝에 삽입됩니다. AI에 맡길 때는 이미지를 먼저 올린 뒤 프롬프트를 복사하세요.
        </p>
        {detailImages.length > 0 ? (
          <ul className="admin-detail-editor__image-list">
            {detailImages.map((url) => (
              <li key={url} className="admin-detail-editor__image-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" />
                <div className="admin-detail-editor__image-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => insertImageTag(url)}>
                    HTML에 넣기
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => void navigator.clipboard.writeText(url)}
                  >
                    URL 복사
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="admin-detail-editor__ai">
        <div className="admin-detail-editor__ai-row">
          <p className="admin-detail-editor__ai-title">AI에게 맡기기</p>
          <button type="button" className="btn btn-ghost" onClick={() => void copyPrompt()}>
            {promptCopied ? "프롬프트 복사됨" : "프롬프트 복사"}
          </button>
        </div>
        <ol className="admin-detail-editor__ai-steps">
          <li>이미지 업로드(선택) → 프롬프트 복사 → AI에 붙여넣기</li>
          <li>
            AI 답변을{" "}
            <button
              type="button"
              className="admin-detail-editor__linkish"
              onClick={() => setPasteOpen((v) => !v)}
            >
              여기에 붙여넣기
            </button>
            → HTML 1개(+CSS)로 적용
          </li>
        </ol>
        {pasteOpen ? (
          <div className="admin-detail-editor__paste">
            <textarea
              ref={pasteRef}
              className="admin-detail-editor__code"
              rows={8}
              spellCheck={false}
              placeholder={'=== CSS ===\n...\n\n=== HTML ===\n<section data-locale="ko">...</section>'}
            />
            <div className="admin-detail-editor__paste-actions">
              <button type="button" className="btn btn-dark" onClick={applyPaste}>
                붙여넣은 내용 적용
              </button>
              {pasteMsg ? <span className="admin-detail-editor__paste-msg">{pasteMsg}</span> : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="admin-detail-editor__grid">
        <div className="form-field">
          <div className="admin-detail-editor__label-row">
            <label htmlFor={htmlId}>HTML (다국어 포함 1개)</label>
            <div className="admin-detail-editor__file-actions">
              <input
                ref={htmlFileRef}
                type="file"
                accept=".html,.htm,.txt,text/html,text/plain"
                hidden
                onChange={(e) => {
                  void onPickHtml(e.target.files?.[0] ?? null);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => htmlFileRef.current?.click()}
              >
                HTML 파일 불러오기
              </button>
            </div>
          </div>
          <textarea
            id={htmlId}
            className="admin-detail-editor__code"
            rows={16}
            spellCheck={false}
            value={html}
            onChange={(e) => onHtmlChange(e.target.value)}
            placeholder={'<section data-locale="ko">...</section>\n<section data-locale="en">...</section>'}
          />
        </div>

        <div className="form-field">
          <div className="admin-detail-editor__label-row">
            <label htmlFor={cssId}>CSS (공용 1개)</label>
            <div className="admin-detail-editor__file-actions">
              <input
                ref={cssFileRef}
                type="file"
                accept=".css,text/css"
                hidden
                onChange={(e) => {
                  void onPickCss(e.target.files?.[0] ?? null);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => cssFileRef.current?.click()}
              >
                CSS 파일 불러오기
              </button>
            </div>
          </div>
          <textarea
            id={cssId}
            className="admin-detail-editor__code"
            rows={16}
            spellCheck={false}
            value={css}
            onChange={(e) => onCssChange(e.target.value)}
            placeholder={".detail { padding: 2rem 0; }"}
          />
        </div>
      </div>
    </div>
  );
}
