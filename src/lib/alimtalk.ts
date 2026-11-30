/** 알림톡 공용 헬퍼 · 회원가입 템플릿 메타 (Aligo) */

export const ALIMTALK_KINDS = {
  SIGNUP: "signup",
} as const;

export type AlimtalkKind = (typeof ALIMTALK_KINDS)[keyof typeof ALIMTALK_KINDS];

export type AlimtalkResult = "pending" | "alimtalk" | "sms" | "failed";

export const ALIMTALK_KIND_LABEL: Record<string, string> = {
  signup: "회원가입",
  SIGNUP: "회원가입",
};

export const ALIMTALK_RESULT_LABEL: Record<
  AlimtalkResult,
  { label: string; variant: "ok" | "fail" | "pending" | "sms" }
> = {
  pending: { label: "확인 중", variant: "pending" },
  alimtalk: { label: "알림톡 도착", variant: "ok" },
  sms: { label: "문자로 도착", variant: "sms" },
  failed: { label: "실패", variant: "fail" },
};

/** @deprecated use ALIMTALK_RESULT_LABEL */
export const ALIMTALK_STATUS_LABEL: Record<string, string> = {
  PENDING: "확인 중",
  DELIVERED: "알림톡 도착",
  FAILED: "실패",
  SKIPPED: "건너뜀",
  pending: "확인 중",
  alimtalk: "알림톡 도착",
  sms: "문자로 도착",
  failed: "실패",
};

const AC_BUTTON = { name: "채널 추가", linkType: "AC" };

export const SIGNUP_TEMPLATE = {
  kind: "signup" as const,
  code: "signup_welcome",
  env: "ALIGO_TPL_SIGNUP",
  name: "회원가입 환영",
  description: "카카오 로그인으로 처음 가입한 회원에게 보내는 환영 알림톡.",
  buttons: [AC_BUTTON],
  variables: ["고객명"] as string[],
  content: `안녕하세요, #{고객명}님.
크러스토리에 오신 걸 환영해요.

제주에서 혼자 여행하는 러니처럼,
천천히, 당신만의 속도로 둘러보세요.

· Shop 구경하기
· 러니 만나기

문의가 있으면 언제든 카카오 채널로 말씀해 주세요.`,
  /** @deprecated use content */
  get sampleBody() {
    return this.content;
  },
};

export const TEMPLATES = {
  signup: SIGNUP_TEMPLATE,
} as const;

const VAR_RE = /#\{([^}]+)\}/g;

export function isAlimtalkConfigured(): boolean {
  return Boolean(
    process.env.ALIGO_API_KEY?.trim() &&
      process.env.ALIGO_USER_ID?.trim() &&
      process.env.ALIGO_SENDER_KEY?.trim(),
  );
}

export function templateCode(kind: string = "signup"): string {
  const tpl = TEMPLATES[kind as keyof typeof TEMPLATES] ?? SIGNUP_TEMPLATE;
  return (process.env[tpl.env] || tpl.code).trim();
}

export function templateVariables(kind: string = "signup"): string[] {
  const tpl = TEMPLATES[kind as keyof typeof TEMPLATES] ?? SIGNUP_TEMPLATE;
  const seen: string[] = [];
  for (const m of tpl.content.matchAll(VAR_RE)) {
    if (!seen.includes(m[1])) seen.push(m[1]);
  }
  return seen;
}

export function render(content: string, variables: Record<string, string>): string {
  return content.replace(VAR_RE, (_, key: string) => {
    const value = variables[key];
    if (value == null || value === "") {
      throw new Error(`알림톡 변수 '${key}' 값이 없습니다.`);
    }
    return value;
  });
}

export function extractVariables(
  kind: string,
  message: string | null | undefined,
): Record<string, string> | null {
  if (!message) return null;
  const tpl = TEMPLATES[kind as keyof typeof TEMPLATES];
  if (!tpl) return null;
  const content = tpl.content;
  let pattern = "";
  const groups: Record<string, string> = {};
  const parts = content.split(/(#\{[^}]+\})/);
  parts.forEach((part, i) => {
    const m = part.match(/^#\{([^}]+)\}$/);
    if (!m) {
      pattern += part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return;
    }
    const name = m[1];
    const existing = Object.entries(groups).find(([, n]) => n === name);
    if (existing) {
      pattern += `\\k<${existing[0]}>`;
    } else {
      const g = `v${i}`;
      groups[g] = name;
      pattern += `(?<${g}>.+?)`;
    }
  });
  const found = new RegExp(`^${pattern}$`, "s").exec(message);
  if (!found?.groups) return null;
  const out: Record<string, string> = {};
  for (const [g, name] of Object.entries(groups)) {
    out[name] = found.groups[g] ?? "";
  }
  return out;
}

const MAX_VARIABLE = 200;
const MAX_MESSAGE = 1000;

export function checkVariables(
  kind: string,
  values: Record<string, unknown>,
): Record<string, string> {
  const names = templateVariables(kind);
  const extra = Object.keys(values).filter((k) => !names.includes(k));
  if (extra.length) {
    throw new Error(`템플릿에 없는 변수입니다: ${extra.sort().join(", ")}`);
  }
  const cleaned: Record<string, string> = {};
  for (const name of names) {
    const value = String(values[name] ?? "").trim();
    if (!value) throw new Error(`'${name}' 값을 채워 주세요.`);
    if (value.length > MAX_VARIABLE) {
      throw new Error(`'${name}' 값이 너무 깁니다 (${MAX_VARIABLE}자 이하).`);
    }
    if (/\n|\r|#\{/.test(value)) {
      throw new Error(`'${name}' 값에는 줄바꿈이나 '#{' 를 넣을 수 없습니다.`);
    }
    cleaned[name] = value;
  }
  const tpl = TEMPLATES[kind as keyof typeof TEMPLATES] ?? SIGNUP_TEMPLATE;
  if (render(tpl.content, cleaned).length > MAX_MESSAGE) {
    throw new Error(`보낼 내용이 ${MAX_MESSAGE}자를 넘습니다.`);
  }
  return cleaned;
}

export function normalizePhone(value: string | null | undefined): string | null {
  const digits = (value || "").replace(/\D/g, "");
  return /^01\d{8,9}$/.test(digits) ? digits : null;
}

export function isPhoneAllowed(phone: string): boolean {
  const raw = process.env.ALIMTALK_ALLOWED_PHONES?.trim();
  if (!raw) return true;
  const allowed = new Set(
    raw
      .split(",")
      .map((p) => normalizePhone(p))
      .filter(Boolean),
  );
  return allowed.has(phone);
}

export function maskPhone(phone: string | null | undefined): string {
  const digits = (phone || "").replace(/\D/g, "");
  if (!digits) return "번호 없음";
  if (digits.length < 7) return `${digits.slice(0, 3)}-****`;
  return `${digits.slice(0, 3)}-****-${digits.slice(-4)}`;
}

export function formatPhoneDisplay(phone: string): string {
  const d = phone.replace(/\D/g, "");
  if (d.length === 11) return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return phone || "—";
}

export function listManualTemplates() {
  return Object.entries(TEMPLATES).map(([kind, tpl]) => ({
    kind,
    name: tpl.name,
    code: templateCode(kind),
    content: tpl.content,
    buttons: tpl.buttons.map((b) => b.name),
    variables: templateVariables(kind),
    target: "user" as const,
  }));
}
