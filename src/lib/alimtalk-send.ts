/**
 * 회원가입 알림톡 발송 + 로그 기록.
 * 키 없으면 skip (실패 로그 남기지 않음 — farmassi와 동일).
 */

import { aligoSendAlimtalk } from "@/lib/aligo";
import {
  checkVariables,
  extractVariables,
  isAlimtalkConfigured,
  isPhoneAllowed,
  listManualTemplates,
  normalizePhone,
  render,
  SIGNUP_TEMPLATE,
  templateCode,
  templateVariables,
} from "@/lib/alimtalk";
import { prisma } from "@/lib/prisma";

export type SendResult = {
  sent: boolean;
  skipped?: string;
  error?: string;
  mid?: string;
  message?: string;
  logId?: string;
};

async function alreadySent(customerId: string): Promise<boolean> {
  const row = await prisma.alimtalkLog.findFirst({
    where: {
      kind: "signup",
      customerId,
      mid: { not: null },
    },
    select: { id: true },
  });
  return Boolean(row);
}

async function createLog(data: {
  phone: string;
  customerId?: string | null;
  customerName?: string | null;
  tplCode: string;
  message?: string | null;
  mid?: string | null;
  result: string;
  failReason?: string | null;
  response?: unknown;
  sentBy?: string | null;
  resendOf?: string | null;
}) {
  return prisma.alimtalkLog.create({
    data: {
      kind: "signup",
      phone: data.phone,
      customerId: data.customerId || null,
      customerName: data.customerName || null,
      tplCode: data.tplCode,
      message: data.message || null,
      mid: data.mid || null,
      result: data.result,
      failReason: data.failReason || null,
      response: JSON.stringify(data.response ?? {}),
      sentBy: data.sentBy || null,
      resendOf: data.resendOf || null,
    },
  });
}

export async function sendSignupAlimtalk(opts: {
  customerId?: string | null;
  phone?: string | null;
  name?: string | null;
  variables?: Record<string, string>;
  force?: boolean;
  sentBy?: string | null;
  resendOf?: string | null;
}): Promise<SendResult> {
  try {
    if (!isAlimtalkConfigured()) {
      return { sent: false, skipped: "알림톡을 켜지 않았습니다 (ALIGO_API_KEY 없음)." };
    }

    let customerId = opts.customerId || null;
    let phone = normalizePhone(opts.phone);
    let name = (opts.name || "").trim() || "고객";

    if (customerId) {
      const customer = await prisma.customer.findUnique({ where: { id: customerId } });
      if (!customer) {
        return { sent: false, skipped: "회원을 찾을 수 없습니다." };
      }
      if (!phone) phone = normalizePhone(customer.phone);
      if (!opts.name) name = (customer.name || "").trim() || "고객";
      customerId = customer.id;
    }

    if (!phone) {
      return { sent: false, skipped: "수신 번호가 없습니다." };
    }
    if (!isPhoneAllowed(phone)) {
      return { sent: false, skipped: "ALIMTALK_ALLOWED_PHONES 에 없는 번호입니다." };
    }

    if (!opts.force && customerId) {
      if (await alreadySent(customerId)) {
        return { sent: false, skipped: "이미 보냈습니다." };
      }
    }

    const variables =
      opts.variables && Object.keys(opts.variables).length
        ? checkVariables("signup", opts.variables)
        : checkVariables("signup", { 고객명: name });

    const message = render(SIGNUP_TEMPLATE.content, variables);
    const code = templateCode("signup");

    const result = await aligoSendAlimtalk({
      phone,
      name,
      message,
      subject: SIGNUP_TEMPLATE.name,
      tplCode: code,
      buttons: SIGNUP_TEMPLATE.buttons,
    });

    const log = await createLog({
      phone,
      customerId,
      customerName: name,
      tplCode: code,
      message,
      mid: result.mid || null,
      result: result.sent ? "pending" : "failed",
      failReason: result.sent
        ? null
        : `발송 요청 거절: ${result.message || "알 수 없음"}`,
      response: result.raw,
      sentBy: opts.sentBy || null,
      resendOf: opts.resendOf || null,
    });

    if (customerId && phone) {
      await prisma.customer
        .update({ where: { id: customerId }, data: { phone } })
        .catch(() => undefined);
    }

    if (!result.sent) {
      console.warn("알림톡 발송 거절", code, result.message);
      return {
        sent: false,
        error: result.message || "발송 거절",
        logId: log.id,
      };
    }

    return {
      sent: true,
      mid: result.mid,
      message: result.message,
      logId: log.id,
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("알림톡 발송 실패", msg);
    try {
      const phone = normalizePhone(opts.phone) || "";
      const log = await createLog({
        phone,
        customerId: opts.customerId || null,
        customerName: opts.name || null,
        tplCode: templateCode("signup"),
        result: "failed",
        failReason: `발송 오류: ${msg}`,
        response: { error: msg },
        sentBy: opts.sentBy || null,
        resendOf: opts.resendOf || null,
      });
      return { sent: false, error: msg, logId: log.id };
    } catch {
      return { sent: false, error: msg };
    }
  }
}

export type PreparedSignup = {
  kind: "signup";
  customerId: string | null;
  orderId: null;
  orderNo: null;
  farmName: null;
  recipientName: string | null;
  recipientPhone: string | null;
  variables: Record<string, string>;
  fromLog: boolean;
  skipped?: undefined;
};

export async function prepareSignup(opts: {
  customerId?: string | null;
  logId?: string | null;
  phone?: string | null;
  name?: string | null;
}): Promise<PreparedSignup | { skipped: string }> {
  if (opts.logId) {
    const log = await prisma.alimtalkLog.findUnique({ where: { id: opts.logId } });
    if (!log) throw new Error("로그를 찾을 수 없습니다.");
    const phone = normalizePhone(log.phone);
    if (!phone) {
      return { skipped: "이 로그에는 받는 번호가 없어 다시 보낼 수 없습니다." };
    }
    const names = templateVariables("signup");
    const found = extractVariables("signup", log.message) || {};
    const variables: Record<string, string> = {};
    for (const n of names) variables[n] = found[n] || log.customerName || "고객";
    return {
      kind: "signup",
      customerId: log.customerId,
      orderId: null,
      orderNo: null,
      farmName: null,
      recipientName: log.customerName,
      recipientPhone: phone,
      variables,
      fromLog: true,
    };
  }

  if (opts.customerId) {
    const customer = await prisma.customer.findUnique({
      where: { id: opts.customerId },
    });
    if (!customer) throw new Error("회원을 찾을 수 없습니다.");
    const name = (customer.name || "").trim() || "고객";
    const phone = normalizePhone(opts.phone) || normalizePhone(customer.phone);
    return {
      kind: "signup",
      customerId: customer.id,
      orderId: null,
      orderNo: null,
      farmName: null,
      recipientName: name,
      recipientPhone: phone,
      variables: { 고객명: name },
      fromLog: false,
    };
  }

  const name = (opts.name || "").trim() || "고객";
  const phone = normalizePhone(opts.phone);
  return {
    kind: "signup",
    customerId: null,
    orderId: null,
    orderNo: null,
    farmName: null,
    recipientName: name,
    recipientPhone: phone,
    variables: { 고객명: name },
    fromLog: false,
  };
}

export { listManualTemplates };
