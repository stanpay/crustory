/**
 * Aligo(알리고) 카카오 알림톡 HTTP API.
 * API 키는 서버에만 둔다.
 */

import {
  isAlimtalkConfigured,
  SIGNUP_TEMPLATE,
  templateCode,
} from "@/lib/alimtalk";

const SEND_URL = "https://kakaoapi.aligo.in/akv10/alimtalk/send/";
const DETAIL_URL = "https://kakaoapi.aligo.in/akv10/history/detail/";
const SMS_LIST_URL = "https://apis.aligo.in/sms_list/";
const TEMPLATE_BASE = "https://kakaoapi.aligo.in/akv10/template";

export class AligoError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AligoError";
  }
}

function credentials() {
  const apikey = process.env.ALIGO_API_KEY?.trim() || "";
  const userid = process.env.ALIGO_USER_ID?.trim() || "";
  const senderkey = process.env.ALIGO_SENDER_KEY?.trim() || "";
  const missing: string[] = [];
  if (!apikey) missing.push("ALIGO_API_KEY");
  if (!userid) missing.push("ALIGO_USER_ID");
  if (!senderkey) missing.push("ALIGO_SENDER_KEY");
  if (missing.length) {
    throw new AligoError(`${missing.join(", ")} 이(가) 설정되지 않았습니다.`);
  }
  return { apikey, userid, senderkey };
}

async function postForm(
  url: string,
  data: Record<string, string>,
  attempts = 1,
): Promise<Record<string, unknown>> {
  const proxyUrl = process.env.ALIGO_PROXY_URL?.trim() || "";
  const proxySecret = process.env.ALIGO_PROXY_SECRET?.trim() || "";
  let last: Error | null = null;
  for (let i = 0; i < attempts; i++) {
    try {
      let res: Response;
      if (proxyUrl) {
        if (!proxySecret) {
          throw new AligoError("ALIGO_PROXY_SECRET 이(가) 설정되지 않았습니다.");
        }
        res = await fetch(proxyUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Proxy-Secret": proxySecret,
          },
          body: JSON.stringify({ url, form: data }),
        });
      } else {
        const body = new URLSearchParams(data);
        res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
      }
      if (!res.ok) {
        throw new AligoError(
          proxyUrl
            ? `알리고 중계 응답 오류 (HTTP ${res.status})`
            : `알리고 응답 오류 (HTTP ${res.status})`,
        );
      }
      return (await res.json()) as Record<string, unknown>;
    } catch (e) {
      last = e instanceof Error ? e : new Error(String(e));
      if (i < attempts - 1) {
        await new Promise((r) => setTimeout(r, 1000 + i * 2000));
      }
    }
  }
  throw last || new Error("알리고 연결 실패");
}

export type AligoSendInput = {
  phone: string;
  name?: string | null;
  message: string;
  subject?: string;
  tplCode?: string;
  buttons?: { name: string; linkType: string; linkMo?: string; linkPc?: string }[];
};

export type AligoSendResult = {
  sent: boolean;
  mid?: string;
  message?: string;
  raw: Record<string, unknown>;
};

export async function aligoSendAlimtalk(
  input: AligoSendInput,
): Promise<AligoSendResult> {
  const { apikey, userid, senderkey } = credentials();
  const tplCode = input.tplCode || templateCode("signup");
  const subject = input.subject || SIGNUP_TEMPLATE.name;
  const buttons = input.buttons ?? SIGNUP_TEMPLATE.buttons;

  const data: Record<string, string> = {
    apikey,
    userid,
    senderkey,
    tpl_code: tplCode,
    receiver_1: input.phone,
    recvname_1: (input.name || "").trim() || "고객",
    subject_1: subject,
    message_1: input.message,
    button_1: JSON.stringify({ button: buttons }),
  };

  const sender = (process.env.ALIGO_SENDER || "").replace(/\D/g, "");
  if (sender) {
    data.sender = sender;
    data.failover = "Y";
    data.fsubject_1 = subject;
    data.fmessage_1 = input.message;
  }

  const raw = await postForm(SEND_URL, data, 3);
  const sent = String(raw.code) === "0";
  const info = (raw.info || {}) as Record<string, unknown>;
  const mid = info.mid != null ? String(info.mid) : undefined;
  return {
    sent,
    mid,
    message: raw.message != null ? String(raw.message) : undefined,
    raw,
  };
}

export async function aligoHistoryDetail(
  mid: string,
): Promise<Record<string, unknown> | null> {
  const { apikey, userid } = credentials();
  const body = await postForm(DETAIL_URL, { apikey, userid, mid });
  const list = (body.list as unknown[]) || [];
  const item = (list[0] as Record<string, unknown>) || null;
  if (item) delete item.senderKey;
  return item;
}

export async function aligoSmsList(
  smid: string,
): Promise<Record<string, unknown> | null> {
  const { apikey, userid } = credentials();
  const body = await postForm(SMS_LIST_URL, {
    key: apikey,
    user_id: userid,
    mid: smid,
  });
  const list = (body.list as unknown[]) || [];
  return (list[0] as Record<string, unknown>) || null;
}

export type AligoTemplateButton = {
  name: string;
  linkType: string;
  linkMo: string;
  linkPc: string;
};

export type AligoTemplate = {
  code: string;
  name: string;
  content: string;
  status: string;
  inspStatus: string;
  createdAt: string;
  comments: unknown[];
  buttons: AligoTemplateButton[];
  shared: boolean;
  editable: boolean;
  deletable: boolean;
  requestable: boolean;
};

const BUTTON_TYPES = new Set(["WL", "AC", "DS", "MD", "BK"]);
const MAX_BUTTONS = 5;
const MAX_CONTENT = 1000;
const MAX_NAME = 30;

function mapTemplate(raw: Record<string, unknown>): AligoTemplate {
  const code = String(raw.templtCode || "");
  const insp = String(raw.inspStatus || "");
  const status = String(raw.status || "");
  const buttons = ((raw.buttons as Record<string, unknown>[]) || []).map((b) => ({
    name: String(b.name || ""),
    linkType: String(b.linkType || ""),
    linkMo: String(b.linkMo || ""),
    linkPc: String(b.linkPc || ""),
  }));
  return {
    code,
    name: String(raw.templtName || ""),
    content: String(raw.templtContent || ""),
    status,
    inspStatus: insp,
    createdAt: String(raw.cdate || ""),
    comments: (raw.comments as unknown[]) || [],
    buttons,
    shared: code.slice(0, 1) === "D" || code.slice(0, 1) === "P",
    editable: status === "R" && (insp === "REG" || insp === "REJ") && !["D", "P"].includes(code.slice(0, 1)),
    deletable: insp !== "APR" && !["D", "P"].includes(code.slice(0, 1)),
    requestable: (insp === "REG" || insp === "REJ") && !["D", "P"].includes(code.slice(0, 1)),
  };
}

async function templateCall(
  path: string,
  params: Record<string, string | undefined> = {},
) {
  const creds = credentials();
  const data: Record<string, string> = { ...creds };
  for (const [k, v] of Object.entries(params)) {
    if (v != null) data[k] = v;
  }
  const parsed = await postForm(`${TEMPLATE_BASE}/${path}/`, data);
  if (String(parsed.code) !== "0") {
    throw new AligoError(String(parsed.message || "알리고 요청이 실패했습니다."));
  }
  return parsed;
}

function cleanText(value: unknown, label: string, limit: number): string {
  const text = String(value || "")
    .replace(/\r\n/g, "\n")
    .trim();
  if (!text) throw new AligoError(`${label}을(를) 입력하세요.`);
  if (text.length > limit) {
    throw new AligoError(`${label}은(는) ${limit}자 이하로 입력하세요.`);
  }
  return text;
}

function buttonJson(buttons: unknown): string | undefined {
  if (!buttons) return undefined;
  if (!Array.isArray(buttons) || buttons.length > MAX_BUTTONS) {
    throw new AligoError(`버튼은 최대 ${MAX_BUTTONS}개입니다.`);
  }
  const out: Record<string, string>[] = [];
  for (const b of buttons as Record<string, unknown>[]) {
    const name = String(b?.name || "").trim();
    const linkType = String(b?.linkType || "")
      .trim()
      .toUpperCase();
    if (!name) throw new AligoError("버튼 이름을 입력하세요.");
    if (!BUTTON_TYPES.has(linkType)) {
      throw new AligoError(`지원하지 않는 버튼 종류입니다: ${linkType || "(없음)"}`);
    }
    const item: Record<string, string> = { name, linkType };
    if (linkType === "WL") {
      const mo = String(b.linkMo || "").trim();
      const pc = String(b.linkPc || "").trim() || mo;
      if (!mo.startsWith("http://") && !mo.startsWith("https://")) {
        throw new AligoError(
          `'${name}' 버튼의 링크는 http:// 또는 https:// 로 시작해야 합니다.`,
        );
      }
      item.linkM = mo;
      item.linkP = pc;
    }
    out.push(item);
  }
  return JSON.stringify({ button: out });
}

export async function aligoTemplateList(): Promise<{
  templates: AligoTemplate[];
  info: Record<string, unknown>;
}> {
  if (!isAlimtalkConfigured()) {
    return {
      templates: [
        {
          code: templateCode("signup"),
          name: SIGNUP_TEMPLATE.name,
          content: SIGNUP_TEMPLATE.content,
          status: "R",
          inspStatus: "REG",
          createdAt: "",
          comments: [],
          buttons: SIGNUP_TEMPLATE.buttons.map((b) => ({
            name: b.name,
            linkType: b.linkType,
            linkMo: "",
            linkPc: "",
          })),
          shared: false,
          editable: false,
          deletable: false,
          requestable: false,
        },
      ],
      info: { local: true },
    };
  }
  const parsed = await templateCall("list");
  const templates = ((parsed.list as Record<string, unknown>[]) || []).map(
    mapTemplate,
  );
  return { templates, info: (parsed.info as Record<string, unknown>) || {} };
}

export async function aligoTemplateMutate(input: {
  action: "add" | "modify" | "delete" | "request";
  code?: string;
  name?: string;
  content?: string;
  buttons?: unknown;
}) {
  if (!isAlimtalkConfigured()) {
    throw new AligoError("알리고 API 키가 설정되지 않았습니다.");
  }
  const { action, code } = input;
  if (action === "add" || action === "modify") {
    const params: Record<string, string | undefined> = {
      tpl_name: cleanText(input.name, "템플릿 이름", MAX_NAME),
      tpl_content: cleanText(input.content, "템플릿 내용", MAX_CONTENT),
      tpl_button: buttonJson(input.buttons),
    };
    if (action === "modify") {
      if (!code) throw new AligoError("템플릿 코드가 필요합니다.");
      params.tpl_code = code;
    }
    const parsed = await templateCall(action, params);
    return { data: parsed.data, message: parsed.message };
  }
  if (action === "delete" || action === "request") {
    if (!code) throw new AligoError("템플릿 코드가 필요합니다.");
    const parsed = await templateCall(action === "delete" ? "del" : "request", {
      tpl_code: code,
    });
    return { data: parsed.data, message: parsed.message };
  }
  throw new AligoError(`알 수 없는 action: ${action}`);
}
