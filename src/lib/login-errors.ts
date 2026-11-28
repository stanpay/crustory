/** Allowlisted login error query codes (never reflect raw user text). */
export const LOGIN_ERROR_CODES = [
  "kakao_config",
  "cancelled",
  "invalid",
  "expired",
  "not_admin",
  "no_session",
  "session_expired",
  "generic",
] as const;

export type LoginErrorCode = (typeof LOGIN_ERROR_CODES)[number];

const CODE_SET = new Set<string>(LOGIN_ERROR_CODES);

export function isLoginErrorCode(value: string | null | undefined): value is LoginErrorCode {
  return Boolean(value && CODE_SET.has(value));
}

/** Map ?error= to a safe display key; unknown → generic. */
export function resolveLoginErrorCode(
  raw: string | null | undefined,
): LoginErrorCode | null {
  if (!raw) return null;
  if (isLoginErrorCode(raw)) return raw;
  return "generic";
}

export const LOGIN_ERROR_MESSAGE_KEYS = {
  kakao_config: "loginErrorKakaoConfig",
  cancelled: "loginErrorCancelled",
  invalid: "loginErrorInvalid",
  expired: "loginErrorExpired",
  not_admin: "loginErrorNotAdmin",
  no_session: "loginErrorNoSession",
  session_expired: "loginErrorSessionExpired",
  generic: "loginErrorGeneric",
} as const;

/** Admin login uses Korean strings (admin UI is KO-only). */
export const ADMIN_LOGIN_ERROR_MESSAGES: Record<LoginErrorCode, string> = {
  kakao_config: "카카오 로그인이 아직 설정되지 않았습니다.",
  cancelled: "카카오 로그인이 취소되었습니다.",
  invalid: "잘못된 로그인 요청입니다.",
  expired: "로그인 세션이 만료되었습니다. 다시 시도해 주세요.",
  not_admin: "관리자로 등록된 카카오 계정이 아닙니다.",
  no_session: "세션이 없습니다.",
  session_expired: "세션이 만료되었습니다.",
  generic: "로그인에 실패했습니다. 다시 시도해 주세요.",
};
