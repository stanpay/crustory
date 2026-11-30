# 알리고 Azure VM 중계 체크리스트

Vercel(가변 egress IP) → **Azure VM(고정 Public IP)** → 알리고 API  
로 바꿔서 `인증되지 않는 서버 IP` 오류를 피하기 위한 작업 목록입니다.

현재 Crustory에서 알리고를 치는 경로:

| 용도 | 코드 | 알리고 URL |
|------|------|------------|
| 알림톡 발송 | `src/lib/aligo.ts` → `aligoSendAlimtalk` | `https://kakaoapi.aligo.in/akv10/alimtalk/send/` |
| 결과 조회 | `aligoHistoryDetail` | `https://kakaoapi.aligo.in/akv10/history/detail/` |
| SMS 목록 | `aligoSmsList` | `https://apis.aligo.in/sms_list/` |
| 템플릿 CRUD | `aligoTemplateList` / `Mutate` | `https://kakaoapi.aligo.in/akv10/template/.../` |

---

## 0. 목표 아키텍처

```
[브라우저/관리자]
        │
        ▼
[Vercel Next.js]  ← ALIGO_* 시크릿은 여기 또는 VM에
        │  HTTPS + 공유 시크릿
        ▼
[Azure VM 중계 API]  ← Public IP 고정 (알리고 화이트리스트)
        │  form POST (기존과 동일)
        ▼
[알리고 kakaoapi / apis]
```

원칙:

- **알리고로 나가는 실제 TCP 소스 IP = Azure VM Public IP** 이어야 함.
- Vercel → VM 구간은 반드시 인증(공유 시크릿 / mTLS 등).
- 알리고 API Key는 가능하면 **VM에만** 두고, Vercel은 “발송 요청”만 넘기는 편이 안전.  
  (당장 빠르게 가려면 Vercel이 키를 들고 VM은 단순 HTTP 프록시만 해도 됨.)

---

## 1. Azure VM 쪽

### 1-1. Public IP를 고정(Static)으로

- [ ] VM에 연결된 Public IP가 **Dynamic이 아닌지** 확인  
  Azure Portal → Public IP → **Assignment = Static**
- [ ] Static이 아니면 Static으로 변경(또는 새 Static Public IP 만들어 NIC에 연결)
- [ ] Public IP 주소 메모  
  예: `x.x.x.x` → 이후 알리고 IP 등록·방화벽·DNS에 사용

> Ephemeral/Dynamic이면 VM 재할당/재시작 후 IP가 바뀌어 알리고가 다시 막힐 수 있음.

### 1-2. NSG(방화벽) 인바운드

중계 API만 열기.

- [ ] **HTTPS 443** (권장) 또는 당분간 HTTP `8080` 등 한 포트만 Allow
- [ ] Source는 가능하면 제한  
  - 이상적: Vercel egress를 전부 알 수 없으므로 **공유 시크릿으로 인증**하고 Source는 `Internet`/`Any`  
  - 또는 Cloudflare Tunnel / VPN으로 인바운드를 아예 안 열기
- [ ] SSH(22)는 본인 IP만 Allow
- [ ] 그 외 포트 Deny

### 1-3. OS / 런타임

권장: Ubuntu 22.04+

- [ ] 패키지 업데이트
- [ ] Node.js 20+ 또는 Docker 설치
- [ ] (선택) `nginx` + Let’s Encrypt로 TLS
- [ ] 프로세스 관리: `systemd` 또는 Docker Compose + restart policy

### 1-4. 시계 / 지역

- [ ] 타임존 `Asia/Seoul` (로그 맞추기용, 알리고 필수는 아님)
- [ ] NTP 동기화 확인

---

## 2. 알리고 콘솔

### 2-1. 서버 IP 등록 (필수)

- [ ] [알리고](https://smartsms.aligo.in) → 문자 API / API 관리
- [ ] **발송 서버 IP**에 Azure VM **Static Public IP** 등록
- [ ] 로컬 개발용 IP(`112.133.116.32` 등)는 필요하면 유지
- [ ] Vercel IP는 등록하지 않아도 됨 (중계를 쓰면 Vercel이 알리고를 직접 안 침)

### 2-2. 발신번호 (필수 — 알림톡 send에도 `sender` 필수)

- [ ] 알리고에 **발신번호 등록·승인** 완료
- [ ] 그 번호를 앱/중계 env의 `ALIGO_SENDER`에 넣을 준비  
  (현재 `01044290097`은 “등록된 발신번호가 아님”으로 거절된 적 있음)

### 2-3. 템플릿

- [ ] `UO_5279` 검수 상태 확인 (`insp=REQ` → 승인 `APR` 되어야 실발송 안정)
- [ ] 승인 전이면 발송 API는 거절될 수 있음 (중계/IP와 별개)

### 2-4. 잔액

- [ ] 알림톡/문자 잔액 충전 확인 (테스트도 과금될 수 있음)

---

## 3. VM에 올릴 중계 API 스펙

최소 요구: **받은 form body를 알리고 URL로 그대로 POST**하고 JSON을 그대로 반환.

### 3-1. 엔드포인트 제안

| Method | Path | 동작 |
|--------|------|------|
| `POST` | `/proxy` | Body: `{ "url": "<알리고 URL>", "form": { ... } }` → form-urlencoded로 알리고 POST |
| `GET` | `/health` | `{ "ok": true }` (인증 없이 가능, IP 노출 최소화) |

또는 URL별 고정:

| Path | Upstream |
|------|----------|
| `POST /alimtalk/send` | `.../akv10/alimtalk/send/` |
| `POST /history/detail` | `.../akv10/history/detail/` |
| `POST /sms/list` | `https://apis.aligo.in/sms_list/` |
| `POST /template/:action` | `.../akv10/template/:action/` |

**범용 `/proxy` 1개**가 Crustory `postForm` 교체에 가장 단순합니다.

### 3-2. 인증 (필수)

- [ ] 헤더 예: `Authorization: Bearer <ALIGO_PROXY_SECRET>`  
  또는 `X-Proxy-Secret: <secret>`
- [ ] 시크릿 불일치 → `401`
- [ ] 시크릿은 충분히 긴 랜덤 (32바이트+)
- [ ] 로그에 시크릿/API Key 찍지 않기

### 3-3. 허용 URL 화이트리스트 (중요)

공개 프록시가 되지 않도록 **알리고 호스트만** 허용:

```
https://kakaoapi.aligo.in/
https://apis.aligo.in/
```

그 외 URL → `400`

### 3-4. 타임아웃 / 재시도

- [ ] Upstream 타임아웃 15~30초
- [ ] 재시도는 Vercel 쪽(`postForm` attempts)과 중복되지 않게 한쪽에만
- [ ] 알리고 응답 body는 수정하지 말고 그대로 전달

### 3-5. 환경변수 (VM)

```bash
# 중계 인증
ALIGO_PROXY_SECRET=....   # Vercel과 동일 값

# (키를 VM에만 둘 경우)
ALIGO_API_KEY=...
ALIGO_USER_ID=...
ALIGO_SENDER_KEY=...
ALIGO_SENDER=...          # 알리고 등록 발신번호 (숫자만)

PORT=8080
```

빠른 방식(키는 계속 Vercel): VM에는 `ALIGO_PROXY_SECRET`만 있어도 됨.  
form에 이미 `apikey` 등이 실려 옴.

### 3-6. 최소 구현 스케치 (Node / Express 예시)

```js
import express from "express";

const app = express();
app.use(express.json({ limit: "1mb" }));

const SECRET = process.env.ALIGO_PROXY_SECRET || "";
const ALLOW = ["https://kakaoapi.aligo.in/", "https://apis.aligo.in/"];

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/proxy", async (req, res) => {
  if (!SECRET || req.get("x-proxy-secret") !== SECRET) {
    return res.status(401).json({ error: "unauthorized" });
  }
  const url = String(req.body?.url || "");
  const form = req.body?.form;
  if (!ALLOW.some((p) => url.startsWith(p))) {
    return res.status(400).json({ error: "url not allowed" });
  }
  if (!form || typeof form !== "object") {
    return res.status(400).json({ error: "form required" });
  }
  const body = new URLSearchParams(form);
  const upstream = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const text = await upstream.text();
  res.status(upstream.status).type("application/json").send(text);
});

app.listen(Number(process.env.PORT || 8080));
```

### 3-7. systemd 예시

`/etc/systemd/system/aligo-proxy.service`

```ini
[Unit]
Description=Aligo proxy for Crustory
After=network.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=/opt/aligo-proxy
EnvironmentFile=/opt/aligo-proxy/.env
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now aligo-proxy
sudo systemctl status aligo-proxy
```

### 3-8. TLS (권장)

- [ ] 도메인 예: `aligo-proxy.yourdomain.com` → VM Static IP A 레코드
- [ ] `certbot --nginx` 등으로 HTTPS
- [ ] Vercel에는 `https://aligo-proxy.yourdomain.com` 사용  
  (IP + HTTP만 쓰면 중간자/도청 위험, 최소한 Vercel→VM은 HTTPS)

인증서 없이 급하면: 우선 `http://x.x.x.x:8080`로 검증만 하고, 바로 HTTPS로 올리기.

---

## 4. VM에서 자체 검증 (Vercel 없이)

SSH로 VM에 접속한 뒤:

### 4-1. 이 VM의 출구 IP 확인

```bash
curl -sS https://ifconfig.me/ip
# → Azure Static Public IP 와 같아야 함
```

### 4-2. 알리고 템플릿 목록 직접 호출

```bash
curl -sS -X POST "https://kakaoapi.aligo.in/akv10/template/list/" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "apikey=$ALIGO_API_KEY" \
  --data-urlencode "userid=$ALIGO_USER_ID" \
  --data-urlencode "senderkey=$ALIGO_SENDER_KEY"
```

기대:

- `code: 0` → IP 등록 OK
- `인증되지 않는 서버 IP` → 알리고에 **이 VM IP** 미등록

### 4-3. 중계 health / proxy 테스트

```bash
curl -sS http://127.0.0.1:8080/health

curl -sS -X POST http://127.0.0.1:8080/proxy \
  -H "Content-Type: application/json" \
  -H "X-Proxy-Secret: $ALIGO_PROXY_SECRET" \
  -d '{"url":"https://kakaoapi.aligo.in/akv10/template/list/","form":{"apikey":"...","userid":"...","senderkey":"..."}}'
```

---

## 5. Crustory(Vercel) 코드 변경

파일: `src/lib/aligo.ts`의 `postForm`.

### 5-1. env

| 변수 | 위치 | 설명 |
|------|------|------|
| `ALIGO_PROXY_URL` | Vercel + `.env` | 예: `https://aligo-proxy.example.com/proxy` |
| `ALIGO_PROXY_SECRET` | Vercel + VM + `.env` | 중계 인증 |
| 기존 `ALIGO_*` | 당분간 Vercel 유지 | 키를 VM으로 옮기면 Vercel에서 제거 가능 |

### 5-2. `postForm` 동작

- `ALIGO_PROXY_URL`이 있으면:  
  `fetch(ALIGO_PROXY_URL, { method:"POST", headers:{ "Content-Type":"application/json", "X-Proxy-Secret": SECRET }, body: JSON.stringify({ url, form: data }) })`
- 없으면: 지금처럼 알리고 직접 호출 (로컬 IP가 화이트리스트일 때)

의사코드:

```ts
async function postForm(url: string, data: Record<string, string>, attempts = 1) {
  const proxyUrl = process.env.ALIGO_PROXY_URL?.trim();
  const proxySecret = process.env.ALIGO_PROXY_SECRET?.trim();

  // ... retry loop
  if (proxyUrl) {
    if (!proxySecret) throw new AligoError("ALIGO_PROXY_SECRET 없음");
    const res = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Proxy-Secret": proxySecret,
      },
      body: JSON.stringify({ url, form: data }),
    });
    // ...
  } else {
    // 기존 직접 호출
  }
}
```

이렇게 하면 send / history / sms / template이 **전부** 중계를 탐.

### 5-3. 배포

- [ ] Vercel에 `ALIGO_PROXY_URL`, `ALIGO_PROXY_SECRET` 추가 (Production / Preview)
- [ ] 프로덕션 재배포
- [ ] 로컬 `.env`에도 동일 값 (로컬에서 중계 경유 테스트용)  
  또는 로컬은 직접 호출 유지(`ALIGO_PROXY_URL` 비움)

---

## 6. 엔드투엔드 테스트 순서

1. [ ] VM `curl ifconfig.me` == 알리고 등록 IP  
2. [ ] VM에서 알리고 `template/list` 직접 `code: 0`  
3. [ ] VM localhost `/proxy` 경유 `code: 0`  
4. [ ] 인터넷에서 VM Public URL `/health` OK  
5. [ ] 잘못된 시크릿 → `401`  
6. [ ] Vercel(또는 로컬+`ALIGO_PROXY_URL`)에서 템플릿 목록  
7. [ ] 관리자 `/admin/kakao` 수동 발송  
   - 발신번호 미등록이면 여전히 sender 오류  
   - 템플릿 미승인이면 검수 관련 오류  
8. [ ] 1분 후 결과 cron / 로그에 mid·결과 반영

테스트 수신은 본인 번호만. 가능하면:

```bash
ALIMTALK_ALLOWED_PHONES=010xxxxxxxx
```

---

## 7. 보안 체크리스트

- [ ] 중계에 URL 화이트리스트
- [ ] 공유 시크릿 필수
- [ ] HTTPS
- [ ] API Key / Secret을 git에 커밋하지 않음
- [ ] VM SSH 키만, 비밀번호 로그인 비활성 권장
- [ ] NSG에서 불필요 포트 닫기
- [ ] (선택) fail2ban / 과도한 401 모니터링
- [ ] 알리고 키를 VM으로만 옮길 경우 Vercel에서 `ALIGO_API_KEY` 등 제거

---

## 8. 운영

- [ ] `systemd`/`docker` 자동 재시작
- [ ] 디스크·메모리 여유 (중계는 가벼움)
- [ ] Azure **비용**: Public IP Static, VM 크기, 아웃바운드 트래픽
- [ ] Public IP를 바꾸면 → 알리고 IP 재등록 + DNS 확인
- [ ] VM 중지/해제 시 Static IP 유지 여부 확인 (리소스 삭제 시 IP 소멸 주의)

---

## 9. 장애 시 증상 → 원인

| 증상 | 원인 |
|------|------|
| `인증되지 않는 서버 IP` | 알리고에 VM IP 미등록 / VM이 다른 IP로 나감 |
| 중계 `401` | `ALIGO_PROXY_SECRET` 불일치 |
| 중계 타임아웃 | NSG/OS 방화벽, 프로세스 다운, URL 오타 |
| `sender ... 등록된 발신번호가 아닙니다` | `ALIGO_SENDER`가 알리고 미등록 번호 |
| `sender` 필수 | `ALIGO_SENDER` 비어 있음 (알림톡 send에도 필수) |
| 템플릿 관련 거절 | `UO_5279` 미승인(`insp=REQ` 등) |
| Vercel만 실패, VM 직접은 성공 | `ALIGO_PROXY_URL` 미설정/구배포, 시크릿 누락 |

---

## 10. 작업 순서 요약 (복붙용)

1. Azure Public IP **Static** 확인·메모  
2. NSG에 중계 포트만 개방  
3. VM에 중계 프로세스 + `ALIGO_PROXY_SECRET`  
4. (권장) 도메인 + HTTPS  
5. 알리고에 **VM Public IP** 등록  
6. VM에서 알리고 직접 호출 성공 확인  
7. VM `/proxy` 경유 성공 확인  
8. Crustory `postForm`에 프록시 분기 + Vercel env  
9. 재배포 후 `/admin/kakao` 발송 테스트  
10. 발신번호·템플릿 승인 이슈가 남으면 각각 처리  

---

## 11. Crustory에서 바로 손대면 되는 파일

- `src/lib/aligo.ts` — `postForm` 프록시 분기 (`ALIGO_PROXY_URL` 있으면 중계)
- `.env` / `.env.example` — `ALIGO_PROXY_URL`, `ALIGO_PROXY_SECRET`
- Vercel env — 동일 키 Production / Preview / Development

---

## 12. 레포 스캐폴드 (`tools/aligo-proxy/`)

| 파일 | 설명 |
|------|------|
| `server.js` | `GET /health`, `POST /proxy` (의존성 없음, Node 20+) |
| `package.json` | `npm start` → `node server.js` |
| `.env.example` | `ALIGO_PROXY_SECRET`, `PORT` |
| `aligo-proxy.service` | systemd 유닛 (`User=jpark`, `/opt/aligo-proxy`) |

### VM 배포 (현재 운영값)

- Host: `jpark@20.249.161.178`
- DNS: `aligo-proxy.crustory.co.kr` → `20.249.161.178`
- 공개 URL: `https://aligo-proxy.crustory.co.kr/proxy` (Caddy TLS)
- 앱 프로세스: `127.0.0.1:8080` only (`HOST=127.0.0.1`)
- TLS: Caddy 자동 HTTPS (Let’s Encrypt, **TLS-ALPN**, 갱신도 443)

```bash
# /etc/caddy/Caddyfile
aligo-proxy.crustory.co.kr {
	encode gzip
	reverse_proxy 127.0.0.1:8080
}
```

알리고 콘솔에 **`20.249.161.178`** 을 발송 서버 IP로 등록해야 중계 경유 호출이 통과합니다.

### Azure NSG (`vm-01-nsg`) — 권장 상태

| 규칙 | 포트 | 권장 |
|------|------|------|
| SSH | 22 | 유지 (소스: 내 IP만) |
| HTTPS | **443** | **필수 유지** (서비스 + 인증서 갱신) |
| HTTP | 80 | 닫아도 됨 (TLS-ALPN 갱신). Caddy HTTP→HTTPS 리다이렉트만 사라짐 |
| `AllowHttp8080Inbound` | 8080 | **삭제/Deny 권장** (앱은 localhost만 사용) |

검증:

```bash
curl -sS https://aligo-proxy.crustory.co.kr/health
# → {"ok":true}
# 시크릿 없이 /proxy → 401
```
