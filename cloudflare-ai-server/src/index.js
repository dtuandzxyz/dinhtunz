import aiFilters from "./ai-filters.json";
import framesCatalog from "./frames-catalog.json";

const FILTERS_BY_ID = new Map(aiFilters.map((f) => [f.id, f]));
const FRAMES_BY_ID = new Map(framesCatalog.frames.map((f) => [f.id, f]));
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const COOKIE_NAME = "dtz_uid";
const ADMIN_COOKIE_NAME = "dtz_adm";
const ORDER_CODE_RE = /\b(DTZ[A-Z0-9]{6})\b/i;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-User-Token",
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

function randomHex(bytes = 16) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function randomOrderCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const arr = new Uint8Array(6);
  crypto.getRandomValues(arr);
  let out = "DTZ";
  for (let i = 0; i < arr.length; i++) out += chars[arr[i] % chars.length];
  return out;
}

function randomRedeemCode(prefix = "DTZ") {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const arr = new Uint8Array(8);
  crypto.getRandomValues(arr);
  let body = "";
  for (let i = 0; i < arr.length; i++) {
    body += chars[arr[i] % chars.length];
    if (i === 3) body += "-";
  }
  return `${prefix}-${body}`;
}

function timingSafeEqualStr(a, b) {
  const sa = String(a || "");
  const sb = String(b || "");
  if (sa.length !== sb.length || sa.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  return diff === 0;
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function parseCookie(header, name) {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

function getFreeLimit(env) {
  const n = Number(env.FREE_QUOTA ?? 2);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 2;
}

function getPricePerCredit(env) {
  const n = Number(env.PRICE_PER_CREDIT || 3000);
  return Number.isFinite(n) && n >= 1000 ? Math.floor(n) : 3000;
}

function getOrderTtlMinutes(env) {
  const n = Number(env.ORDER_TTL_MINUTES || 30);
  return Number.isFinite(n) && n >= 5 && n <= 1440 ? Math.floor(n) : 30;
}

function isBankConfigured(env) {
  const code = String(env.BANK_CODE || "").trim();
  const acc = String(env.BANK_ACCOUNT_NO || "").trim();
  return Boolean(code && acc && !acc.startsWith("CHANGE_ME"));
}

function buildVietQrUrl(env, amountVnd, orderCode) {
  if (!isBankConfigured(env)) return "";
  const bankCode = encodeURIComponent(String(env.BANK_CODE).trim());
  const accNo = encodeURIComponent(String(env.BANK_ACCOUNT_NO).trim());
  const accName = encodeURIComponent(String(env.BANK_ACCOUNT_NAME || "").trim());
  const memo = encodeURIComponent(orderCode);
  return `https://img.vietqr.io/image/${bankCode}-${accNo}-compact2.png?amount=${amountVnd}&addInfo=${memo}&accountName=${accName}`;
}

function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function getClientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
}

async function getIpHash(request, env) {
  const ip = getClientIp(request);
  const salt = env.SESSION_SECRET || "dinhtunz-ai-default-salt";
  return sha256Hex(`${ip}:${salt}`);
}

function isProviderConfigured(env) {
  const provider = (env.AI_PROVIDER || "gemini").toLowerCase();
  if (provider === "gemini") return Boolean(env.GEMINI_API_KEY);
  if (provider === "openai") return Boolean(env.OPENAI_API_KEY);
  return false;
}

function setUserCookie(userId) {
  return {
    "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(userId)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure`,
  };
}

async function getAdminSessionToken(env) {
  if (!env.ADMIN_SECRET) return "";
  const salt = env.SESSION_SECRET || "dinhtunz-admin-salt";
  return sha256Hex(`admin:${env.ADMIN_SECRET}:${salt}`);
}

async function isAdminRequest(request, env) {
  if (!env.ADMIN_SECRET) return false;
  const auth = (request.headers.get("Authorization") || "").trim();
  if (auth && timingSafeEqualStr(auth, `Bearer ${env.ADMIN_SECRET}`)) {
    return true;
  }
  const admCookie = parseCookie(request.headers.get("Cookie"), ADMIN_COOKIE_NAME);
  if (!admCookie) return false;
  const expected = await getAdminSessionToken(env);
  return timingSafeEqualStr(admCookie, expected);
}

function makeAdminCookieHeader(token, maxAge = 2592000) {
  return `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Lax; Secure`;
}

function mergeCookies(userId, extraSetCookie = "") {
  const h = new Headers();
  h.append("Set-Cookie", `${COOKIE_NAME}=${encodeURIComponent(userId)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax; Secure`);
  if (extraSetCookie) h.append("Set-Cookie", extraSetCookie);
  return h;
}

function jsonWithHeaders(data, status = 200, headersObj = null) {
  const h = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...CORS_HEADERS,
  });
  if (headersObj instanceof Headers) {
    headersObj.forEach((v, k) => h.append(k, v));
  } else if (headersObj && typeof headersObj === "object") {
    for (const [k, v] of Object.entries(headersObj)) h.set(k, v);
  }
  return new Response(JSON.stringify(data), { status, headers: h });
}

async function getOrCreateUser(request, env) {
  const db = env.DB;
  if (!db) throw new Error("D1 database binding 'DB' chưa được cấu hình trong Cloudflare.");

  const now = new Date().toISOString();
  const freeLimit = getFreeLimit(env);
  const ipHash = await getIpHash(request, env);

  const token =
    request.headers.get("X-User-Token") ||
    parseCookie(request.headers.get("Cookie"), COOKIE_NAME) ||
    "";

  let user = null;
  if (token && /^[a-zA-Z0-9_-]{12,80}$/.test(token)) {
    user = await db.prepare("SELECT * FROM users WHERE user_id = ?").bind(token).first();
  }

  if (!user) {
    const newId = `u_${randomHex(16)}`;
    const accountKey = `KEY-${randomHex(6).toUpperCase()}`;
    await db
      .prepare(
        "INSERT INTO users (user_id, account_key, ip_hash, free_used, free_limit, paid_credits, created_at, updated_at) VALUES (?, ?, ?, 0, ?, 0, ?, ?)"
      )
      .bind(newId, accountKey, ipHash, freeLimit, now, now)
      .run();
    user = await db.prepare("SELECT * FROM users WHERE user_id = ?").bind(newId).first();
  }

  let ipFreeUsed = 0;
  if ((env.ENFORCE_IP_FREE_LIMIT || "true").toLowerCase() === "true") {
    const ipRow = await db.prepare("SELECT free_used FROM ip_quota WHERE ip_hash = ?").bind(ipHash).first();
    ipFreeUsed = ipRow ? ipRow.free_used : 0;
  }

  return { user, ipHash, ipFreeUsed, freeLimit };
}

function buildQuotaPayload(user, ipFreeUsed, env, isAdmin = false) {
  const freeLimit = user.free_limit ?? getFreeLimit(env);
  const enforceIp = (env.ENFORCE_IP_FREE_LIMIT || "true").toLowerCase() === "true";
  const effectiveUsed = enforceIp ? Math.max(user.free_used, ipFreeUsed) : user.free_used;
  const remainingFree = isAdmin ? freeLimit : Math.max(0, freeLimit - effectiveUsed);
  const paidCredits = Math.max(0, user.paid_credits || 0);
  const pricePerCredit = getPricePerCredit(env);

  return {
    userId: user.user_id,
    accountKey: user.account_key,
    isAdmin,
    freeUsed: effectiveUsed,
    freeLimit,
    remainingFree,
    paidCredits,
    totalRemaining: isAdmin ? 999999 : remainingFree + paidCredits,
    pricePerCredit,
    autoPayConfigured: isBankConfigured(env) && Boolean(env.SEPAY_API_KEY),
    bankConfigured: isBankConfigured(env),
    bankCode: isBankConfigured(env) ? String(env.BANK_CODE).trim() : "",
    bankAccountNo: isBankConfigured(env) ? String(env.BANK_ACCOUNT_NO).trim() : "",
    bankAccountName: isBankConfigured(env) ? String(env.BANK_ACCOUNT_NAME || "").trim() : "",
    adminContact: env.ADMIN_CONTACT || "",
    provider: (env.AI_PROVIDER || "gemini").toLowerCase(),
    providerConfigured: isProviderConfigured(env),
  };
}

async function consumeOneCredit(env, user, ipHash) {
  const db = env.DB;
  const now = new Date().toISOString();
  const freeLimit = user.free_limit ?? getFreeLimit(env);
  const enforceIp = (env.ENFORCE_IP_FREE_LIMIT || "true").toLowerCase() === "true";

  let ipReserved = false;
  if (enforceIp) {
    await db
      .prepare("INSERT OR IGNORE INTO ip_quota (ip_hash, free_used, updated_at) VALUES (?, 0, ?)")
      .bind(ipHash, now)
      .run();
    const ipRes = await db
      .prepare("UPDATE ip_quota SET free_used = free_used + 1, updated_at = ? WHERE ip_hash = ? AND free_used < ?")
      .bind(now, ipHash, freeLimit)
      .run();
    ipReserved = (ipRes.meta?.changes || 0) === 1;
  }

  if (!enforceIp || ipReserved) {
    const freeRes = await db
      .prepare("UPDATE users SET free_used = free_used + 1, updated_at = ? WHERE user_id = ? AND free_used < free_limit")
      .bind(now, user.user_id)
      .run();
    if ((freeRes.meta?.changes || 0) === 1) {
      return { source: "free", ipReserved };
    }
    if (ipReserved) {
      await db
        .prepare("UPDATE ip_quota SET free_used = MAX(0, free_used - 1), updated_at = ? WHERE ip_hash = ?")
        .bind(now, ipHash)
        .run();
    }
  }

  const paidRes = await db
    .prepare("UPDATE users SET paid_credits = paid_credits - 1, updated_at = ? WHERE user_id = ? AND paid_credits > 0")
    .bind(now, user.user_id)
    .run();
  if ((paidRes.meta?.changes || 0) === 1) {
    return { source: "paid", ipReserved: false };
  }

  return null;
}

async function refundOneCredit(env, userId, ipHash, reservation) {
  if (!reservation) return;
  const db = env.DB;
  const now = new Date().toISOString();
  if (reservation.source === "free") {
    await db
      .prepare("UPDATE users SET free_used = MAX(0, free_used - 1), updated_at = ? WHERE user_id = ?")
      .bind(now, userId)
      .run();
    if (reservation.ipReserved) {
      await db
        .prepare("UPDATE ip_quota SET free_used = MAX(0, free_used - 1), updated_at = ? WHERE ip_hash = ?")
        .bind(now, ipHash)
        .run();
    }
  } else if (reservation.source === "paid") {
    await db
      .prepare("UPDATE users SET paid_credits = paid_credits + 1, updated_at = ? WHERE user_id = ?")
      .bind(now, userId)
      .run();
  }
}

async function settleOrderPaid(env, orderCode, paidAmount, provider, providerTxId, rawContent = "") {
  const db = env.DB;
  const now = new Date().toISOString();
  const order = await db.prepare("SELECT * FROM orders WHERE order_code = ?").bind(orderCode).first();
  if (!order) return { ok: false, reason: "order_not_found" };
  if (order.status === "paid") return { ok: true, alreadyPaid: true, order };
  if (paidAmount < order.amount_vnd) {
    return { ok: false, reason: "amount_mismatch", expected: order.amount_vnd, received: paidAmount };
  }

  // Record unique payment event first to guarantee idempotency across webhook retries
  if (providerTxId) {
    const evt = await db
      .prepare("INSERT OR IGNORE INTO payment_events (provider_tx_id, order_code, amount_vnd, raw_content, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(String(providerTxId), orderCode, paidAmount, String(rawContent || "").slice(0, 300), now)
      .run();
    if ((evt.meta?.changes || 0) !== 1) {
      return { ok: true, duplicateTx: true, order };
    }
  }

  // Conditional status flip: only credits once even under concurrent webhooks
  const flip = await db
    .prepare(
      "UPDATE orders SET status = 'paid', provider = ?, provider_tx_id = ?, paid_amount = ?, paid_at = ? WHERE order_code = ? AND status != 'paid'"
    )
    .bind(provider, String(providerTxId || ""), paidAmount, now, orderCode)
    .run();
  if ((flip.meta?.changes || 0) !== 1) {
    return { ok: true, alreadyPaid: true, order };
  }

  await db
    .prepare("UPDATE users SET paid_credits = paid_credits + ?, updated_at = ? WHERE user_id = ?")
    .bind(order.credits, now, order.user_id)
    .run();

  const updated = await db.prepare("SELECT * FROM orders WHERE order_code = ?").bind(orderCode).first();
  return { ok: true, credited: order.credits, order: updated };
}

async function callGeminiImageEdit(env, prompt, imageBase64, mimeType) {
  const model = env.GEMINI_MODEL || "gemini-2.5-flash-image";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: imageBase64 } },
          ],
        },
      ],
      generationConfig: {
        responseModalities: ["IMAGE", "TEXT"],
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API lỗi (${res.status}): ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data || p.inline_data?.data);
  if (!imgPart) {
    throw new Error("Gemini không trả về ảnh (có thể bị từ chối nội dung hoặc sai model).");
  }
  const inline = imgPart.inlineData || imgPart.inline_data;
  return {
    mimeType: inline.mimeType || inline.mime_type || "image/png",
    base64: inline.data,
  };
}

async function callOpenAIImageEdit(env, prompt, imageBytes, mimeType) {
  const model = env.OPENAI_MODEL || "gpt-image-1";
  const ext = mimeType === "image/png" ? "png" : mimeType === "image/webp" ? "webp" : "jpg";
  const form = new FormData();
  form.append("model", model);
  form.append("prompt", prompt);
  form.append("size", "1024x1024");
  form.append("image", new Blob([imageBytes], { type: mimeType }), `input.${ext}`);

  const res = await fetch("https://api.openai.com/v1/images/edits", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
    body: form,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API lỗi (${res.status}): ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const b64 = data?.data?.[0]?.b64_json;
  if (!b64) throw new Error("OpenAI không trả về dữ liệu ảnh b64_json.");
  return { mimeType: "image/png", base64: b64 };
}

async function processWithAI(env, prompt, imageBytes, imageBase64, mimeType) {
  const provider = (env.AI_PROVIDER || "gemini").toLowerCase();
  if (provider === "gemini") {
    if (!env.GEMINI_API_KEY) throw new Error("Server chưa cấu hình secret GEMINI_API_KEY.");
    return callGeminiImageEdit(env, prompt, imageBase64, mimeType);
  }
  if (provider === "openai") {
    if (!env.OPENAI_API_KEY) throw new Error("Server chưa cấu hình secret OPENAI_API_KEY.");
    return callOpenAIImageEdit(env, prompt, imageBytes, mimeType);
  }
  throw new Error(`AI_PROVIDER không hợp lệ: ${provider}`);
}

async function checkAdminAuth(request, env) {
  return isAdminRequest(request, env);
}

function checkSepayAuth(request, env) {
  if (!env.SEPAY_API_KEY) return false;
  const auth = (request.headers.get("Authorization") || "").trim();
  // SePay sends "Apikey <KEY>"
  const match = auth.match(/^Apikey\s+(.+)$/i);
  if (!match) return false;
  return timingSafeEqualStr(match[1].trim(), String(env.SEPAY_API_KEY).trim());
}

function serializeOrder(order, env) {
  return {
    orderCode: order.order_code,
    credits: order.credits,
    unitPrice: order.unit_price,
    amountVnd: order.amount_vnd,
    status: order.status,
    paidAmount: order.paid_amount || 0,
    paidAt: order.paid_at || "",
    expiresAt: order.expires_at,
    createdAt: order.created_at,
    qrUrl: buildVietQrUrl(env, order.amount_vnd, order.order_code),
    bankCode: isBankConfigured(env) ? String(env.BANK_CODE).trim() : "",
    bankAccountNo: isBankConfigured(env) ? String(env.BANK_ACCOUNT_NO).trim() : "",
    bankAccountName: isBankConfigured(env) ? String(env.BANK_ACCOUNT_NAME || "").trim() : "",
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    try {
      // 1) Health check
      if (path === "/api/health") {
        return json({
          ok: true,
          service: "dinhtunz-ai-server",
          filtersCount: aiFilters.length,
          framesCount: framesCatalog.frames.length,
          freeQuota: getFreeLimit(env),
          pricePerCredit: getPricePerCredit(env),
          bankConfigured: isBankConfigured(env),
          sepayWebhookConfigured: Boolean(env.SEPAY_API_KEY),
          provider: (env.AI_PROVIDER || "gemini").toLowerCase(),
          providerConfigured: isProviderConfigured(env),
          dbConfigured: Boolean(env.DB),
        });
      }

      // 2) Public filter list (prompts kept strictly on server)
      if (path === "/api/filters" && request.method === "GET") {
        const category = url.searchParams.get("category");
        const list = category && category !== "ALL"
          ? aiFilters.filter((f) => f.category === category)
          : aiFilters;
        return json({
          count: list.length,
          total: aiFilters.length,
          filters: list.map((f) => ({
            id: f.id,
            name: f.name,
            category: f.category,
            colors: f.colors,
            sfSymbol: f.sfSymbol,
            filterType: f.filterType,
            iconUrl: f.iconUrl || "",
          })),
        });
      }

      // 2b) Public 32 Photobooth/Trend/Tet frames catalog (served free from /frames/*.png)
      if (path === "/api/frames" && request.method === "GET") {
        const category = url.searchParams.get("category");
        const ratio = url.searchParams.get("ratio");
        let list = framesCatalog.frames;
        if (category && category !== "ALL") list = list.filter((f) => f.category === category);
        if (ratio && ratio !== "ALL") list = list.filter((f) => f.ratio === ratio);
        return json({
          count: list.length,
          total: framesCatalog.frames.length,
          groups: framesCatalog.groups,
          frames: list,
        });
      }

      if (path.startsWith("/api/frames/") && request.method === "GET") {
        const id = decodeURIComponent(path.slice("/api/frames/".length)).replace(/\.json$/, "");
        const frame = FRAMES_BY_ID.get(id);
        if (!frame) return json({ error: "Frame not found" }, 404);
        return json(frame);
      }

      // 3) User quota status
      if (path === "/api/me" && request.method === "GET") {
        const { user, ipFreeUsed } = await getOrCreateUser(request, env);
        const isAdmin = await isAdminRequest(request, env);
        return json(buildQuotaPayload(user, ipFreeUsed, env, isAdmin), 200, setUserCookie(user.user_id));
      }

      // 3b) Admin login / logout (unlimited usage for Admin across Tab 1 & Tab 2)
      if (path === "/api/admin/login" && request.method === "POST") {
        if (!env.ADMIN_SECRET) {
          return json({ error: "Server chưa cấu hình secret ADMIN_SECRET." }, 503);
        }
        const body = await request.json().catch(() => ({}));
        const secret = String(body.secret || "").trim();
        if (!timingSafeEqualStr(secret, String(env.ADMIN_SECRET).trim())) {
          return json({ error: "Sai mật khẩu Admin." }, 401);
        }
        const { user, ipFreeUsed } = await getOrCreateUser(request, env);
        const admToken = await getAdminSessionToken(env);
        return jsonWithHeaders(
          { ok: true, message: "Đăng nhập Admin thành công! Dùng không giới hạn cả 2 tab.", ...buildQuotaPayload(user, ipFreeUsed, env, true) },
          200,
          mergeCookies(user.user_id, makeAdminCookieHeader(admToken, 2592000))
        );
      }

      if (path === "/api/admin/logout" && request.method === "POST") {
        const { user, ipFreeUsed } = await getOrCreateUser(request, env);
        return jsonWithHeaders(
          { ok: true, message: "Đã thoát chế độ Admin.", ...buildQuotaPayload(user, ipFreeUsed, env, false) },
          200,
          mergeCookies(user.user_id, makeAdminCookieHeader("", 0))
        );
      }

      // 3c) Charge 1 credit when exporting/saving a Photobooth frame (Tab 2)
      // Admin bypasses credit deduction completely.
      if (path === "/api/booth/charge" && request.method === "POST") {
        const { user, ipHash, ipFreeUsed } = await getOrCreateUser(request, env);
        const isAdmin = await isAdminRequest(request, env);
        const body = await request.json().catch(() => ({}));
        const frameId = String(body.frameId || "").trim();
        if (!FRAMES_BY_ID.has(frameId)) {
          return json({ error: "Không tìm thấy khung Photobooth này." }, 404, setUserCookie(user.user_id));
        }

        const now = new Date().toISOString();
        let source = "admin";
        if (!isAdmin) {
          const reservation = await consumeOneCredit(env, user, ipHash);
          if (!reservation) {
            return json(
              {
                error: "quota_exceeded",
                message: `Bạn đã hết lượt. Mua thêm ${getPricePerCredit(env).toLocaleString("vi-VN")}đ/lượt để tải ảnh khung không watermark!`,
                ...buildQuotaPayload(user, ipFreeUsed, env, false),
              },
              402,
              setUserCookie(user.user_id)
            );
          }
          source = reservation.source;
        }

        await env.DB
          .prepare(
            "INSERT INTO generations (id, user_id, filter_id, provider, source, created_at) VALUES (?, ?, ?, ?, ?, ?)"
          )
          .bind(`g_${randomHex(10)}`, user.user_id, `frame:${frameId}`, "booth", source, now)
          .run();

        const updatedUser = await env.DB.prepare("SELECT * FROM users WHERE user_id = ?").bind(user.user_id).first();
        const ipRow = await env.DB.prepare("SELECT free_used FROM ip_quota WHERE ip_hash = ?").bind(ipHash).first();
        return json(
          {
            ok: true,
            frameId,
            source,
            ...buildQuotaPayload(updatedUser, ipRow ? ipRow.free_used : 0, env, isAdmin),
          },
          200,
          setUserCookie(user.user_id)
        );
      }

      // 4) Create VietQR auto-approved order (3.000đ / 1 lượt)
      if (path === "/api/orders" && request.method === "POST") {
        const { user } = await getOrCreateUser(request, env);
        if (!isBankConfigured(env)) {
          return json(
            {
              error: "bank_not_configured",
              message: "Admin chưa cấu hình BANK_CODE / BANK_ACCOUNT_NO / BANK_ACCOUNT_NAME.",
            },
            503,
            setUserCookie(user.user_id)
          );
        }

        const body = await request.json().catch(() => ({}));
        const credits = Math.floor(Number(body.credits || 0));
        if (!Number.isFinite(credits) || credits < 1 || credits > 500) {
          return json({ error: "Số lượt mua phải từ 1 đến 500 lượt." }, 400);
        }

        const unitPrice = getPricePerCredit(env);
        const amountVnd = credits * unitPrice;
        const nowDate = new Date();
        const expiresAt = new Date(nowDate.getTime() + getOrderTtlMinutes(env) * 60 * 1000).toISOString();
        const now = nowDate.toISOString();

        let orderCode = "";
        for (let attempt = 0; attempt < 5; attempt++) {
          const candidate = randomOrderCode();
          const exists = await env.DB
            .prepare("SELECT order_code FROM orders WHERE order_code = ?")
            .bind(candidate)
            .first();
          if (!exists) {
            orderCode = candidate;
            break;
          }
        }
        if (!orderCode) return json({ error: "Không tạo được mã đơn hàng, thử lại." }, 500);

        await env.DB
          .prepare(
            "INSERT INTO orders (order_code, user_id, credits, unit_price, amount_vnd, status, expires_at, created_at) VALUES (?, ?, ?, ?, ?, 'pending', ?, ?)"
          )
          .bind(orderCode, user.user_id, credits, unitPrice, amountVnd, expiresAt, now)
          .run();

        const order = await env.DB.prepare("SELECT * FROM orders WHERE order_code = ?").bind(orderCode).first();
        return json(
          { ok: true, order: serializeOrder(order, env) },
          201,
          setUserCookie(user.user_id)
        );
      }

      // 5) Poll order status (only owner can read)
      if (path.startsWith("/api/orders/") && request.method === "GET") {
        const { user, ipFreeUsed } = await getOrCreateUser(request, env);
        const orderCode = decodeURIComponent(path.slice("/api/orders/".length)).trim().toUpperCase();
        if (!/^DTZ[A-Z0-9]{6}$/.test(orderCode)) {
          return json({ error: "Mã đơn hàng không hợp lệ." }, 400);
        }

        const order = await env.DB.prepare("SELECT * FROM orders WHERE order_code = ?").bind(orderCode).first();
        if (!order || order.user_id !== user.user_id) {
          return json({ error: "Không tìm thấy đơn hàng." }, 404);
        }

        if (order.status === "pending" && Date.parse(order.expires_at) < Date.now()) {
          await env.DB
            .prepare("UPDATE orders SET status = 'expired' WHERE order_code = ? AND status = 'pending'")
            .bind(orderCode)
            .run();
          order.status = "expired";
        }

        const isAdmin = await isAdminRequest(request, env);
        return json(
          {
            ok: true,
            order: serializeOrder(order, env),
            ...buildQuotaPayload(user, ipFreeUsed, env, isAdmin),
          },
          200,
          setUserCookie(user.user_id)
        );
      }

      // 6) SePay auto-approval webhook
      // Configure on https://my.sepay.vn -> Webhooks -> Auth: API Key -> Header: Authorization: Apikey <SEPAY_API_KEY>
      if (path === "/api/webhook/sepay" && request.method === "POST") {
        if (!checkSepayAuth(request, env)) {
          return json({ success: false, error: "Unauthorized" }, 401);
        }

        const payload = await request.json().catch(() => null);
        if (!payload || typeof payload !== "object") {
          return json({ success: false, error: "Invalid JSON" }, 400);
        }

        // Ignore outgoing transfers
        if (String(payload.transferType || "").toLowerCase() !== "in") {
          return json({ success: true, ignored: "not_incoming" });
        }

        const transferAmount = Math.floor(Number(payload.transferAmount || 0));
        const txId = String(payload.id || payload.referenceCode || `${payload.transactionDate || ""}_${transferAmount}`);
        const text = `${payload.code || ""} ${payload.content || ""} ${payload.description || ""}`;
        const match = text.match(ORDER_CODE_RE);

        if (!match) {
          return json({ success: true, ignored: "no_order_code" });
        }

        const orderCode = match[1].toUpperCase();
        const result = await settleOrderPaid(env, orderCode, transferAmount, "sepay", txId, text);
        return json({ success: true, ...result });
      }

      // 7) Restore account credits via backup key
      if (path === "/api/account/restore" && request.method === "POST") {
        const body = await request.json().catch(() => ({}));
        const key = String(body.accountKey || "").trim().toUpperCase();
        if (!key) return json({ error: "Vui lòng nhập mã khôi phục tài khoản." }, 400);

        const user = await env.DB.prepare("SELECT * FROM users WHERE account_key = ?").bind(key).first();
        if (!user) return json({ error: "Không tìm thấy tài khoản với mã này." }, 404);

        const ipHash = await getIpHash(request, env);
        const ipRow = await env.DB.prepare("SELECT free_used FROM ip_quota WHERE ip_hash = ?").bind(ipHash).first();
        const isAdmin = await isAdminRequest(request, env);
        return json(
          { ok: true, ...buildQuotaPayload(user, ipRow ? ipRow.free_used : 0, env, isAdmin) },
          200,
          setUserCookie(user.user_id)
        );
      }

      // 8) Manual redeem code fallback
      if (path === "/api/redeem" && request.method === "POST") {
        const { user } = await getOrCreateUser(request, env);
        const body = await request.json().catch(() => ({}));
        const code = String(body.code || "").trim().toUpperCase();
        if (!code || code.length < 4) return json({ error: "Mã nạp lượt không hợp lệ." }, 400);

        const codeRow = await env.DB.prepare("SELECT * FROM redeem_codes WHERE code = ?").bind(code).first();
        if (!codeRow) return json({ error: "Mã nạp lượt không tồn tại." }, 404);

        const already = await env.DB
          .prepare("SELECT id FROM redemptions WHERE code = ? AND user_id = ?")
          .bind(code, user.user_id)
          .first();
        if (already) return json({ error: "Bạn đã sử dụng mã này rồi." }, 409);

        const now = new Date().toISOString();
        const inc = await env.DB
          .prepare("UPDATE redeem_codes SET used_count = used_count + 1 WHERE code = ? AND used_count < max_uses")
          .bind(code)
          .run();
        if ((inc.meta?.changes || 0) !== 1) return json({ error: "Mã này đã hết lượt sử dụng." }, 409);

        await env.DB.batch([
          env.DB
            .prepare("INSERT INTO redemptions (code, user_id, credits, created_at) VALUES (?, ?, ?, ?)")
            .bind(code, user.user_id, codeRow.credits, now),
          env.DB
            .prepare("UPDATE users SET paid_credits = paid_credits + ?, updated_at = ? WHERE user_id = ?")
            .bind(codeRow.credits, now, user.user_id),
        ]);

        const updatedUser = await env.DB.prepare("SELECT * FROM users WHERE user_id = ?").bind(user.user_id).first();
        const ipHash = await getIpHash(request, env);
        const ipRow = await env.DB.prepare("SELECT free_used FROM ip_quota WHERE ip_hash = ?").bind(ipHash).first();
        const isAdmin = await isAdminRequest(request, env);
        return json(
          {
            ok: true,
            addedCredits: codeRow.credits,
            message: `Nạp thành công +${codeRow.credits} lượt!`,
            ...buildQuotaPayload(updatedUser, ipRow ? ipRow.free_used : 0, env, isAdmin),
          },
          200,
          setUserCookie(user.user_id)
        );
      }

      // 9) Generate AI filtered image
      if (path === "/api/generate" && request.method === "POST") {
        const { user, ipHash, ipFreeUsed } = await getOrCreateUser(request, env);

        if (!isProviderConfigured(env)) {
          return json(
            {
              error: "provider_not_configured",
              message: "Server chưa gắn API key AI (GEMINI_API_KEY hoặc OPENAI_API_KEY).",
            },
            503,
            setUserCookie(user.user_id)
          );
        }

        let filterId = "";
        let mimeType = "image/jpeg";
        let imageBytes = null;
        let imageBase64 = "";

        const contentType = request.headers.get("Content-Type") || "";
        if (contentType.includes("multipart/form-data")) {
          const form = await request.formData();
          filterId = String(form.get("filterId") || "").trim();
          const file = form.get("image");
          if (!file || typeof file === "string") return json({ error: "Thiếu file ảnh tải lên." }, 400);
          mimeType = file.type || "image/jpeg";
          if (!ALLOWED_MIME.has(mimeType)) return json({ error: "Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP." }, 400);
          if (file.size > MAX_IMAGE_BYTES) return json({ error: "Ảnh tối đa 4 MB. Vui lòng chọn ảnh nhẹ hơn." }, 413);
          imageBytes = new Uint8Array(await file.arrayBuffer());
          imageBase64 = bytesToBase64(imageBytes);
        } else {
          const body = await request.json().catch(() => ({}));
          filterId = String(body.filterId || "").trim();
          const rawData = String(body.imageBase64 || "");
          mimeType = String(body.mimeType || "image/jpeg");
          const cleanB64 = rawData.replace(/^data:image\/[a-zA-Z+]+;base64,/, "");
          if (!ALLOWED_MIME.has(mimeType)) return json({ error: "Chỉ hỗ trợ ảnh JPG, PNG hoặc WebP." }, 400);
          if (!cleanB64) return json({ error: "Thiếu dữ liệu ảnh." }, 400);
          imageBytes = base64ToBytes(cleanB64);
          if (imageBytes.byteLength > MAX_IMAGE_BYTES) return json({ error: "Ảnh tối đa 4 MB. Vui lòng chọn ảnh nhẹ hơn." }, 413);
          imageBase64 = cleanB64;
        }

        const filter = FILTERS_BY_ID.get(filterId);
        if (!filter) return json({ error: "Không tìm thấy bộ lọc AI này." }, 404);

        const isAdmin = await isAdminRequest(request, env);
        let reservation = null;
        if (!isAdmin) {
          reservation = await consumeOneCredit(env, user, ipHash);
          if (!reservation) {
            return json(
              {
                error: "quota_exceeded",
                message: `Bạn đã hết lượt miễn phí. Mua thêm với giá ${getPricePerCredit(env).toLocaleString("vi-VN")}đ/lượt (duyệt tự động)!`,
                ...buildQuotaPayload(user, ipFreeUsed, env, false),
              },
              402,
              setUserCookie(user.user_id)
            );
          }
        }

        let result;
        try {
          result = await processWithAI(env, filter.prompt, imageBytes, imageBase64, mimeType);
        } catch (err) {
          if (reservation) await refundOneCredit(env, user.user_id, ipHash, reservation);
          return json(
            {
              error: "ai_failed",
              message: err.message || "Xử lý ảnh AI thất bại (đã hoàn lại lượt cho bạn).",
            },
            502,
            setUserCookie(user.user_id)
          );
        }

        const source = isAdmin ? "admin" : reservation.source;
        const now = new Date().toISOString();
        await env.DB
          .prepare(
            "INSERT INTO generations (id, user_id, filter_id, provider, source, created_at) VALUES (?, ?, ?, ?, ?, ?)"
          )
          .bind(`g_${randomHex(10)}`, user.user_id, filter.id, (env.AI_PROVIDER || "gemini").toLowerCase(), source, now)
          .run();

        const updatedUser = await env.DB.prepare("SELECT * FROM users WHERE user_id = ?").bind(user.user_id).first();
        const ipRow = await env.DB.prepare("SELECT free_used FROM ip_quota WHERE ip_hash = ?").bind(ipHash).first();
        return json(
          {
            ok: true,
            filterId: filter.id,
            filterName: filter.name,
            source,
            imageDataUrl: `data:${result.mimeType};base64,${result.base64}`,
            ...buildQuotaPayload(updatedUser, ipRow ? ipRow.free_used : 0, env, isAdmin),
          },
          200,
          setUserCookie(user.user_id)
        );
      }

      // 10) Admin: manually approve a pending order if needed
      if (path.startsWith("/api/admin/orders/") && path.endsWith("/approve") && request.method === "POST") {
        if (!(await checkAdminAuth(request, env))) return json({ error: "Unauthorized" }, 401);
        const orderCode = decodeURIComponent(
          path.slice("/api/admin/orders/".length, -"/approve".length)
        )
          .trim()
          .toUpperCase();
        const order = await env.DB.prepare("SELECT * FROM orders WHERE order_code = ?").bind(orderCode).first();
        if (!order) return json({ error: "Order not found" }, 404);
        const result = await settleOrderPaid(env, orderCode, order.amount_vnd, "admin_manual", `manual_${orderCode}`, "manual approve");
        return json({ ok: true, ...result });
      }

      // 11) Admin: generate manual redeem codes
      if (path === "/api/admin/codes" && request.method === "POST") {
        if (!(await checkAdminAuth(request, env))) return json({ error: "Unauthorized" }, 401);
        const body = await request.json().catch(() => ({}));
        const credits = Math.max(1, Math.min(10000, Number(body.credits || 10)));
        const count = Math.max(1, Math.min(100, Number(body.count || 1)));
        const maxUses = Math.max(1, Math.min(1000, Number(body.maxUses || 1)));
        const note = String(body.note || "").slice(0, 120);
        const prefix = String(body.prefix || "DTZ").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "DTZ";
        const now = new Date().toISOString();

        const created = [];
        const stmts = [];
        for (let i = 0; i < count; i++) {
          const code = randomRedeemCode(prefix);
          created.push(code);
          stmts.push(
            env.DB
              .prepare("INSERT INTO redeem_codes (code, credits, max_uses, used_count, note, created_at) VALUES (?, ?, ?, 0, ?, ?)")
              .bind(code, credits, maxUses, note, now)
          );
        }
        await env.DB.batch(stmts);
        return json({ ok: true, credits, maxUses, note, codes: created });
      }

      // 12) Admin: stats + recent orders
      if (path === "/api/admin/stats" && request.method === "GET") {
        if (!(await checkAdminAuth(request, env))) return json({ error: "Unauthorized" }, 401);
        const [usersRow, genRow, ordersRow, recentOrders] = await Promise.all([
          env.DB.prepare("SELECT COUNT(*) as total_users, SUM(free_used) as total_free_used, SUM(paid_credits) as total_paid_balance FROM users").first(),
          env.DB.prepare("SELECT COUNT(*) as total_generations FROM generations").first(),
          env.DB.prepare("SELECT COUNT(*) as total_orders, SUM(CASE WHEN status='paid' THEN amount_vnd ELSE 0 END) as total_revenue_vnd, SUM(CASE WHEN status='paid' THEN 1 ELSE 0 END) as paid_orders FROM orders").first(),
          env.DB.prepare("SELECT order_code, credits, amount_vnd, status, provider, paid_at, created_at FROM orders ORDER BY created_at DESC LIMIT 20").all(),
        ]);
        return json({ ok: true, users: usersRow, generations: genRow, orders: ordersRow, recentOrders: recentOrders.results || [] });
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      return json({ error: "server_error", message: err.message || "Lỗi hệ thống" }, 500);
    }
  },
};
