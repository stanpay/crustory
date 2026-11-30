/**
 * 알림톡 도착 결과 확인 (관리자 수동 확인 + Vercel cron 일 1회).
 */

import { aligoHistoryDetail, aligoSmsList } from "@/lib/aligo";
import { isAlimtalkConfigured } from "@/lib/alimtalk";
import { prisma } from "@/lib/prisma";

const GIVE_UP_MINUTES = 60;
const SMID_WAIT_MINUTES = 10;
const SMS_PENDING = new Set(["", "대기", "전송중", "발송중", "결과대기"]);
const SMS_DONE = new Set(["발송완료", "성공", "수신완료"]);

function parseKst(value: unknown): Date | null {
  try {
    const s = String(value);
    // '2026-11-25 23:18:02' KST → Date (store as UTC-equivalent local parse)
    const m = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(s);
    if (!m) return null;
    // Interpret as KST (UTC+9)
    const utc = Date.UTC(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      Number(m[4]) - 9,
      Number(m[5]),
      Number(m[6]),
    );
    return new Date(utc);
  } catch {
    return null;
  }
}

function extractTimes(raw: Record<string, unknown>): {
  atReqAt: Date | null;
  atSentAt: Date | null;
  atResultAt: Date | null;
  atReportAt: Date | null;
  smsSentAt: Date | null;
} {
  const at = (raw.alimtalk || {}) as Record<string, unknown>;
  const sms = (raw.sms || {}) as Record<string, unknown>;
  return {
    atReqAt: parseKst(at.reqdate),
    atSentAt: parseKst(at.sentdate),
    atResultAt: parseKst(at.rsltdate),
    atReportAt: parseKst(at.reportdate),
    smsSentAt: parseKst(sms.send_date),
  };
}

type CheckOutcome = {
  result: "pending" | "alimtalk" | "sms" | "failed";
  atRslt?: string | null;
  atRsltMessage?: string | null;
  smid?: string | null;
  smsState?: string | null;
  failReason?: string | null;
  raw?: Record<string, unknown>;
};

async function checkOne(row: {
  mid: string;
  smid: string | null;
  ageMin: number;
}): Promise<CheckOutcome> {
  const age = row.ageMin;
  const item = await aligoHistoryDetail(row.mid);
  const raw: Record<string, unknown> = { alimtalk: item };
  const rslt = String((item || {}).rslt || "").trim();

  if (!rslt) {
    if (age > GIVE_UP_MINUTES) {
      return { result: "failed", failReason: "알림톡 결과 확인 시간 초과", raw };
    }
    return { result: "pending", raw };
  }

  const base: CheckOutcome = {
    result: "pending",
    atRslt: rslt,
    atRsltMessage: item?.rslt_message != null ? String(item.rslt_message) : null,
    raw,
  };

  if (rslt === "0") {
    return { ...base, result: "alimtalk" };
  }

  const smid = String(item?.smid || row.smid || "").trim();
  if (!smid || smid === "0") {
    if (age > SMID_WAIT_MINUTES) {
      return {
        ...base,
        result: "failed",
        failReason: `알림톡 실패(${item?.rslt_message}), 대체문자 없음`,
      };
    }
    return { ...base, result: "pending" };
  }

  const sms = await aligoSmsList(smid);
  raw.sms = sms;
  const state = String((sms || {}).sms_state || "").trim();
  base.smid = smid;
  base.smsState = state || null;

  if (SMS_DONE.has(state)) {
    return { ...base, result: "sms" };
  }
  if (SMS_PENDING.has(state)) {
    if (age > GIVE_UP_MINUTES) {
      return {
        ...base,
        result: "failed",
        failReason: "대체문자 결과 확인 시간 초과",
      };
    }
    return { ...base, result: "pending" };
  }
  return {
    ...base,
    result: "failed",
    failReason: `알림톡 실패(${item?.rslt_message}), 대체문자 실패(${state})`,
  };
}

export async function checkPendingAlimtalk(
  limit = 50,
): Promise<Record<string, number>> {
  const counts = { checked: 0, alimtalk: 0, sms: 0, failed: 0, pending: 0 };

  if (!isAlimtalkConfigured()) {
    return counts;
  }

  const rows = await prisma.alimtalkLog.findMany({
    where: { result: "pending", mid: { not: null } },
    orderBy: { createdAt: "asc" },
    take: limit,
    select: { id: true, mid: true, smid: true, createdAt: true, response: true },
  });

  const now = Date.now();

  for (const row of rows) {
    counts.checked += 1;
    const ageMin = (now - row.createdAt.getTime()) / 60_000;
    try {
      const outcome = await checkOne({
        mid: row.mid!,
        smid: row.smid,
        ageMin,
      });
      const times = extractTimes(outcome.raw || {});
      let prev: Record<string, unknown> = {};
      try {
        prev = JSON.parse(row.response || "{}") as Record<string, unknown>;
      } catch {
        prev = {};
      }
      await prisma.alimtalkLog.update({
        where: { id: row.id },
        data: {
          result: outcome.result,
          atRslt: outcome.atRslt ?? undefined,
          atRsltMessage: outcome.atRsltMessage ?? undefined,
          smid: outcome.smid ?? undefined,
          smsState: outcome.smsState ?? undefined,
          failReason: outcome.failReason ?? undefined,
          checkedAt: new Date(),
          checkCount: { increment: 1 },
          response: JSON.stringify({
            ...prev,
            result_check: outcome.raw || {},
          }),
          atReqAt: times.atReqAt ?? undefined,
          atSentAt: times.atSentAt ?? undefined,
          atResultAt: times.atResultAt ?? undefined,
          atReportAt: times.atReportAt ?? undefined,
          smsSentAt: times.smsSentAt ?? undefined,
        },
      });
      if (outcome.result in counts) {
        counts[outcome.result as keyof typeof counts] += 1;
      }
    } catch (error) {
      console.error("알림톡 결과 확인 실패", row.mid, error);
      await prisma.alimtalkLog.update({
        where: { id: row.id },
        data: { checkedAt: new Date(), checkCount: { increment: 1 } },
      });
    }
  }

  return counts;
}
