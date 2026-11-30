"use client";

export type TimelineProfile = {
  createdAt: string | null;
  phone?: string | null;
};

export type TimelineLog = {
  kind: string;
  result: string;
  createdAt: string;
  atReqAt: string | null;
  atSentAt: string | null;
  atResultAt: string | null;
  atReportAt: string | null;
  smsSentAt: string | null;
};

type Step = { label: string; note?: string; at: string };

function formatSeconds(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("ko-KR", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function formatGap(prev: string, next: string) {
  const a = new Date(prev).getTime();
  const b = new Date(next).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return "";
  const sec = Math.round((b - a) / 1000);
  if (sec < 60) return `+${sec}s`;
  if (sec < 3600) return `+${Math.floor(sec / 60)}m ${sec % 60}s`;
  return `+${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
}

function steps(log: TimelineLog, profile?: TimelineProfile | null): Step[] {
  const out: Step[] = [];
  if (log.kind === "signup" && profile?.createdAt) {
    out.push({ label: "가입", at: profile.createdAt });
  }
  out.push({ label: "발송 요청", note: "서버 → 알리고", at: log.createdAt });
  if (log.atReqAt) out.push({ label: "알리고 접수", at: log.atReqAt });
  if (log.atSentAt) out.push({ label: "카카오 발송", at: log.atSentAt });
  if (log.atResultAt) {
    out.push({
      label: "결과 수신",
      note: log.result === "alimtalk" ? "알림톡 도착" : undefined,
      at: log.atResultAt,
    });
  }
  if (log.atReportAt) out.push({ label: "리포트", at: log.atReportAt });
  if (log.smsSentAt) out.push({ label: "대체문자 발송", at: log.smsSentAt });
  return out;
}

export function AlimtalkTimeline({
  log,
  profile,
}: {
  log: TimelineLog;
  profile?: TimelineProfile | null;
}) {
  const list = steps(log, profile);
  return (
    <ol className="alimtalk-timeline" aria-label="시간 (초 단위)">
      {list.map((step, i) => (
        <li key={`${step.label}-${i}`} className="alimtalk-timeline__row">
          <span className="alimtalk-timeline__label">{step.label}</span>
          <span className="alimtalk-timeline__time">
            {formatSeconds(step.at)}
            {step.note ? (
              <span className="alimtalk-timeline__note"> · {step.note}</span>
            ) : null}
          </span>
          <span className="alimtalk-timeline__gap">
            {i > 0 ? formatGap(list[i - 1].at, step.at) : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}
