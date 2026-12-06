import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const CACHE_FILE = path.join(os.tmpdir(), "gahana-quotes-cache.json");
const MAX_CACHED_QUOTES = 200;
const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const TARGET_EMAIL = "chgroup22@gmail.com";

if (!globalThis.__gahanaQuotesCache) {
  globalThis.__gahanaQuotesCache = loadCacheFromTmp();
}
if (!globalThis.__gahanaQuoteRateLimit) {
  globalThis.__gahanaQuoteRateLimit = new Map();
}

function loadCacheFromTmp() {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, "utf8");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(-MAX_CACHED_QUOTES) : [];
    }
  } catch {
    // Ignore read errors on cold ephemeral temp disk
  }
  return [];
}

function persistCacheToTmp(entries) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(entries, null, 2), "utf8");
  } catch {
    // Ephemeral /tmp write is best-effort only
  }
}

function cleanText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function isRateLimited(ipKey) {
  const now = Date.now();
  const map = globalThis.__gahanaQuoteRateLimit;
  const recent = (map.get(ipKey) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    map.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  map.set(ipKey, recent);
  return false;
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body);
  }
  return await new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 16 * 1024) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

async function forwardToEmail(entry, reqHeaders) {
  // Skip external email network calls only when explicitly flagged by local QA tests
  if (entry.dryRun) {
    return { forwarded: false, skipped: true };
  }

  try {
    const originHeader =
      reqHeaders?.origin || "https://gahana.mentneo.com";
    const refererHeader =
      reqHeaders?.referer || "https://gahana.mentneo.com/";

    const response = await fetch(
      `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: originHeader,
          Referer: refererHeader,
        },
        body: JSON.stringify({
          _subject: `Mentneo Gahana Quote Request — ${entry.name}`,
          _template: "table",
          _captcha: "false",
          Name: entry.name,
          Phone: entry.phone,
          City: entry.city || "Not specified",
          Home_Details: entry.notes || "Not specified",
          Package: "Mentneo Gahana — Essential Smart Living Package (₹1,49,999)",
          Reference_ID: entry.id,
          Submitted_At: entry.receivedAt,
        }),
      }
    );

    if (!response.ok) {
      return { forwarded: false, status: response.status };
    }
    const payload = await response.json().catch(() => ({}));
    return {
      forwarded: payload?.success === "true" || payload?.success === true,
    };
  } catch {
    return { forwarded: false };
  }
}

function sendJson(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  // Never expose a public GET endpoint so visitor phone numbers & names stay private
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, {
      ok: false,
      error: "Method not allowed",
    });
  }

  const forwardedFor = req.headers?.["x-forwarded-for"];
  const clientIp =
    (typeof forwardedFor === "string"
      ? forwardedFor.split(",")[0].trim()
      : "") ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      ok: false,
      error: "Too many quote requests. Please wait a few minutes.",
    });
  }

  let body;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, {
      ok: false,
      error: err?.message || "Invalid request payload",
    });
  }

  // Honeypot check: bots filling hidden field get silent 200 without storing/forwarding
  if (cleanText(body?.website, 100)) {
    return sendJson(res, 200, { ok: true, id: "ignored" });
  }

  const name = cleanText(body?.name, 100);
  const phone = cleanText(body?.phone, 24);
  const city = cleanText(body?.city, 100);
  const notes = cleanText(body?.notes, 500);
  const dryRun = body?.dryRun === true;

  if (name.length < 2) {
    return sendJson(res, 400, {
      ok: false,
      error: "Please enter your full name.",
    });
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return sendJson(res, 400, {
      ok: false,
      error: "Please enter a valid phone number.",
    });
  }

  const entry = {
    id: crypto.randomUUID(),
    name,
    phone,
    city,
    notes,
    packageName: "Mentneo Gahana — Essential Smart Living Package (₹1,49,999)",
    receivedAt: new Date().toISOString(),
    dryRun,
  };

  // Store in basic ephemeral backend cache (in-memory + /tmp file)
  if (!dryRun) {
    const cache = globalThis.__gahanaQuotesCache;
    cache.push({
      id: entry.id,
      name: entry.name,
      phone: entry.phone,
      city: entry.city,
      notes: entry.notes,
      packageName: entry.packageName,
      receivedAt: entry.receivedAt,
    });
    if (cache.length > MAX_CACHED_QUOTES) {
      cache.splice(0, cache.length - MAX_CACHED_QUOTES);
    }
    persistCacheToTmp(cache);
  }

  const emailResult = await forwardToEmail(entry, req.headers);

  return sendJson(res, 201, {
    ok: true,
    id: entry.id,
    receivedAt: entry.receivedAt,
    cached: !dryRun,
    forwarded: emailResult.forwarded,
    skipped: emailResult.skipped === true,
  });
}
