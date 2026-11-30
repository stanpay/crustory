"use strict";

/**
 * Aligo fixed-IP relay.
 * POST /proxy  { url, form }  + header X-Proxy-Secret
 * GET  /health
 */

const http = require("node:http");
const { URL } = require("node:url");

const PORT = Number(process.env.PORT || 8080);
const HOST = (process.env.HOST || "0.0.0.0").trim() || "0.0.0.0";
const SECRET = (process.env.ALIGO_PROXY_SECRET || "").trim();
const ALLOW_PREFIXES = [
  "https://kakaoapi.aligo.in/",
  "https://apis.aligo.in/",
];
const MAX_BODY = 1_000_000;
const UPSTREAM_TIMEOUT_MS = 30_000;

function sendJson(res, status, body) {
  const raw = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(raw),
  });
  res.end(raw);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error("body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function isAllowedUrl(url) {
  return ALLOW_PREFIXES.some((p) => url.startsWith(p));
}

async function forwardToAligo(url, form) {
  const body = new URLSearchParams(form).toString();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: controller.signal,
    });
    const text = await upstream.text();
    return { status: upstream.status, text };
  } finally {
    clearTimeout(timer);
  }
}

const server = http.createServer(async (req, res) => {
  const path = (req.url || "/").split("?")[0];

  if (req.method === "GET" && path === "/health") {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && path === "/proxy") {
    if (!SECRET || req.headers["x-proxy-secret"] !== SECRET) {
      return sendJson(res, 401, { error: "unauthorized" });
    }

    let payload;
    try {
      const raw = await readBody(req);
      payload = JSON.parse(raw || "{}");
    } catch {
      return sendJson(res, 400, { error: "invalid json" });
    }

    const url = String(payload.url || "").trim();
    const form = payload.form;
    if (!url || !isAllowedUrl(url)) {
      return sendJson(res, 400, { error: "url not allowed" });
    }
    if (!form || typeof form !== "object" || Array.isArray(form)) {
      return sendJson(res, 400, { error: "form required" });
    }

    const cleaned = {};
    for (const [k, v] of Object.entries(form)) {
      if (v == null) continue;
      cleaned[String(k)] = String(v);
    }

    try {
      const { status, text } = await forwardToAligo(url, cleaned);
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      res.end(text);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      sendJson(res, 502, { error: "upstream failed", message });
    }
    return;
  }

  sendJson(res, 404, { error: "not found" });
});

if (!SECRET) {
  console.warn("[aligo-proxy] ALIGO_PROXY_SECRET is empty — all /proxy requests will 401");
}

server.listen(PORT, HOST, () => {
  console.log(`[aligo-proxy] listening on ${HOST}:${PORT}`);
});
