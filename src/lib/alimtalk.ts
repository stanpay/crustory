/** 알림톡 연동 전 공용 헬퍼 · 템플릿 메타 */

export const ALIMTALK_KINDS = {
  SIGNUP: "SIGNUP",
} as const;

export type AlimtalkKind = (typeof ALIMTALK_KINDS)[keyof typeof ALIMTALK_KINDS];

export const ALIMTALK_KIND_LABEL: Record<string, string> = {
  SIGNUP: "회원가입",
};

export const ALIMTALK_STATUS_LABEL: Record<string, string> = {
  PENDING: "발송 대기",
  DELIVERED: "알림톡 도착",
  FAILED: "실패",
  SKIPPED: "건너뜀",
};

export const SIGNUP_TEMPLATE = {
  code: "signup_welcome",
  name: "회원가입 환영",
  description: "카카오 로그인으로 처음 가입한 회원에게 보내는 환영 알림톡.",
  variables: ["#{이름}"],
  sampleBody: `안녕하세요, #{이름}님.
크러스토리에 오신 걸 환영해요.

제주에서 혼자 여행하는 러니처럼,
천천히, 당신만의 속도로 둘러보세요.

· Shop 구경하기
· 러니 만나기

문의가 있으면 언제든 카카오 채널로 말씀해 주세요.`,
};

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "—";
  if (digits.length < 7) return `${digits.slice(0, 3)}-****`;
  return `${digits.slice(0, 3)}-****-${digits.slice(-4)}`;
}

export function formatPhoneDisplay(phone: string): string {
  const d = phone.replace(/\D/g, "");
  if (d.length === 11) return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return phone || "—";
}
