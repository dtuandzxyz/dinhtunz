/***********************************************
> Locket Gold VIP
> Tác giả: MOUNT (dinhtunz)
> Hỗ trợ: Shadowrocket, Loon, Surge, Quantumult X
> Tính năng:
  - Chiều Request: Xóa sạch cache 304, phản hồi changeProfileInfo cục bộ.
  - Chiều Response:
    1. Tự động nhận diện tài khoản chủ máy (Self): Cấp Gold, vương miện & viền vàng.
    2. Nhận diện bạn bè trong mạng lưới VIP (tùy chọn bật WORKER_HOST riêng nếu có API).
    3. Hỗ trợ argument "all_friends=true" nếu muốn hiện Gold cho toàn bộ bạn bè.
    4. Gỡ cờ che mờ (unblur) và cờ khóa đòi Gold trên filter/moment.
***********************************************/

(() => {
  const WORKER_HOST = "https://locket.dinhtuanvpbq.workers.dev";
  const ENABLE_VIP_REMOTE_SYNC = false; // Bật true khi Worker đã có /api/vip-users & /api/register-vip (HTTP 200)
  const VIP_STORE_KEY = "LOCKET_VIP_COMMUNITY";
  const SELF_UID_KEY = "LOCKET_SELF_UID";
  const SELF_USERNAME_KEY = "LOCKET_SELF_USERNAME";

  const BASE_VIP_USERS = ["dinhtunz"];

  const GOLD_PROPS = {
    badge: "locket_gold",
    badge_tier: "gold",
    show_badge: true,
    is_gold: true,
    has_gold: true,
    gold: true,
    gold_subscription: true,
    has_gold_subscription: true,
    tier: "gold",
    subscription_status: "active"
  };

  const FALSE_FLAGS = [
    "is_locked", "locked", "requires_gold", "require_gold",
    "gold_only", "is_gold_only", "paywall", "show_paywall",
    "show_upsell", "upsell", "blurred", "is_blurred", "needs_gold"
  ];

  const TRUE_FLAGS = [
    "can_view", "unlocked", "is_unlocked", "is_free", "free",
    "can_use_filter", "allowed", "can_use_filters"
  ];

  const VIP_FIELDS = [
    "uid", "user_id", "id", "friend_uid", "friend_id", "friendId",
    "userId", "username", "friend_username", "display_name", "first_name", "name"
  ];

  const SKIP_KEYS = new Set([
    "badge", "is_gold", "has_gold", "tier", "gold", "next_page_token",
    "page_token", "cursor", "next_cursor", "has_more", "total_count",
    "count", "limit", "offset", "created_at", "updated_at", "timestamp", "expires_at"
  ]);

  const hasStore = typeof $persistentStore !== "undefined";
  const storeRead = (k) => (hasStore ? $persistentStore.read(k) : null);
  const storeWrite = (k, v) => {
    if (hasStore && v !== undefined && v !== null && v !== "") {
      $persistentStore.write(String(v), k);
    }
  };

  function applyGoldBadge(target) {
    if (!target || typeof target !== "object") return;
    Object.assign(target, GOLD_PROPS);
    for (const k of ["user", "friend", "profile"]) {
      if (target[k] && typeof target[k] === "object" && target[k] !== target) {
        applyGoldBadge(target[k]);
      }
    }
  }

  function isNodeVip(target, vSet) {
    if (!target || typeof target !== "object") return false;
    for (const obj of [target, target.user, target.friend]) {
      if (!obj || typeof obj !== "object") continue;
      for (const f of VIP_FIELDS) {
        const v = obj[f];
        if (v && vSet.has(String(v).toLowerCase().trim())) return true;
      }
    }
    return false;
  }

  function decodeJwtUid(token) {
    if (!token || typeof token !== "string") return null;
    const parts = token.replace(/^Bearer\s+/i, "").trim().split(".");
    if (parts.length < 2) return null;
    try {
      let b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      let output = "";
      if (typeof atob === "function") {
        output = atob(b64);
      } else {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        const str = b64.replace(/=+$/, "");
        for (let bc = 0, bs = 0, buffer, idx = 0; (buffer = str.charAt(idx++)); ) {
          buffer = chars.indexOf(buffer);
          if (~buffer) {
            bs = bc % 4 ? bs * 64 + buffer : buffer;
            if (bc++ % 4) output += String.fromCharCode(255 & (bs >> (-2 * bc & 6)));
          }
        }
      }
      if (!output) return null;
      const payload = JSON.parse(output);
      return (payload && (payload.user_id || payload.sub || payload.uid)) || null;
    } catch (e) {
      return null;
    }
  }

  function extractSelfUidFromHeaders(headers) {
    if (!headers || typeof headers !== "object") return null;
    for (const k of Object.keys(headers)) {
      if (["authorization", "x-firebase-auth", "x-auth-token"].includes(k.toLowerCase())) {
        const uid = decodeJwtUid(headers[k]);
        if (uid) return String(uid);
      }
    }
    return null;
  }

  const req = typeof $request !== "undefined" && $request ? $request : {};
  const reqUrl = req.url || "";
  const reqHeaders = req.headers || {};

  // Không can thiệp endpoint generateFilteredImage (do locket_pb_req.js xử lý riêng)
  if (reqUrl.includes("generateFilteredImage")) {
    return $done({});
  }

  // =========================================================================
  // 1. CHIỀU REQUEST: Xóa cache 304 & phản hồi changeProfileInfo thành công
  // =========================================================================
  if (typeof $response === "undefined") {
    if (reqUrl.includes("changeProfileInfo")) {
      const payload = Object.assign({}, GOLD_PROPS, { success: true });
      return $done({
        response: {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*"
          },
          body: JSON.stringify({ data: payload, result: payload })
        }
      });
    }

    const headers = Object.assign({}, reqHeaders);
    for (const k of Object.keys(headers)) {
      if (["if-none-match", "if-modified-since", "x-revenuecat-etag"].includes(k.toLowerCase())) {
        delete headers[k];
      }
    }
    return $done({ headers });
  }

  // =========================================================================
  // 2. CHIỀU RESPONSE: Mở khóa kết quả ảnh, gỡ mờ (unblur) & cấp quyền VIP
  // =========================================================================
  let body = $response.body;
  let status = $response.status || $response.statusCode || 200;

  const isFriendsOrFeed = /getFriends|getUsers|fetchFriends|getRecipients|recipients|moments|fetchMoments|getMoments|contacts|friendships|friend_list|getFeed|fetchFeed|getFollowers|getFollowing|getPeople|searchUsers|suggestedFriends|friend_requests|pendingFriends/i.test(reqUrl);
  const isSelfAccountEndpoint = !isFriendsOrFeed && /getAccountInfo|accountInfo|getSelf|getSubscription|checkSubscription|getEntitlements|changeProfileInfo|updateProfile|syncUser/i.test(reqUrl);

  const customArg = typeof $argument === "string" ? $argument.trim().toLowerCase() : "";
  const unlockAllFriends = customArg.includes("all_friends=true") || customArg.includes("gold_all=true");

  const vipSet = new Set(BASE_VIP_USERS.map((u) => String(u).toLowerCase().trim()));

  const jwtSelfUid = extractSelfUidFromHeaders(reqHeaders);
  let myUid = storeRead(SELF_UID_KEY) || "";
  if (jwtSelfUid) {
    myUid = jwtSelfUid;
    storeWrite(SELF_UID_KEY, myUid);
  }
  const myUidLower = String(myUid).toLowerCase().trim();
  if (myUidLower) vipSet.add(myUidLower);

  const myUname = storeRead(SELF_USERNAME_KEY);
  if (myUname) vipSet.add(String(myUname).toLowerCase().trim());

  try {
    const rawVip = storeRead(VIP_STORE_KEY);
    if (rawVip) {
      const list = JSON.parse(rawVip);
      if (Array.isArray(list)) {
        for (const id of list) {
          if (id) vipSet.add(String(id).toLowerCase().trim());
        }
      }
    }
  } catch (e) {}

  let selfSynced = false;
  function unlockSelfUser(userNode) {
    if (!userNode || typeof userNode !== "object") return;
    applyGoldBadge(userNode);
    userNode.can_use_filters = true;
    userNode.can_use_gold_features = true;
    userNode.can_generate_filtered_image = true;
    userNode.can_create_filtered_image = true;
    userNode.has_ai_access = true;
    userNode.filter_access = true;

    const actual = userNode.user && typeof userNode.user === "object" ? userNode.user : userNode;
    const rawUid = String(
      actual.uid || actual.user_id || actual.id || userNode.uid || userNode.user_id || userNode.id || myUid || ""
    ).trim();
    const uidLower = rawUid.toLowerCase();
    const username = String(actual.username || actual.user_name || userNode.username || userNode.user_name || "").toLowerCase().trim();

    if (rawUid) {
      if (!myUid) myUid = rawUid;
      storeWrite(SELF_UID_KEY, rawUid);
      vipSet.add(uidLower);
    }
    if (username) {
      storeWrite(SELF_USERNAME_KEY, username);
      vipSet.add(username);
    }

    if (selfSynced || typeof $httpClient === "undefined") return;
    selfSynced = true;

    if (ENABLE_VIP_REMOTE_SYNC && WORKER_HOST && (uidLower || username)) {
      try {
        $httpClient.get(
          `${WORKER_HOST}/api/register-vip?uid=${encodeURIComponent(rawUid)}&username=${encodeURIComponent(username)}`,
          () => {}
        );
      } catch (e) {}
    }

    const authHeader = reqHeaders.authorization || reqHeaders.Authorization;
    if (authHeader) {
      const lastSyncTime = Number(storeRead("LOCKET_PROFILE_BADGE_SYNCED") || 0);
      const now = Date.now();
      if (!lastSyncTime || now - lastSyncTime > 3600000) {
        storeWrite("LOCKET_PROFILE_BADGE_SYNCED", now);
        try {
          $httpClient.post(
            {
              url: "https://api.locketcamera.com/changeProfileInfo",
              headers: {
                Authorization: authHeader,
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ data: { badge: "locket_gold" } })
            },
            () => {}
          );
        } catch (e) {}
      }
    }
  }

  function transformNode(node, depth) {
    if (!node || typeof node !== "object" || depth > 8) return;

    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) {
        transformNode(node[i], depth + 1);
      }
      return;
    }

    const actualUser = node.user && typeof node.user === "object" ? node.user : node;
    const nodeUid = String(
      actualUser.uid || actualUser.user_id || actualUser.id || node.uid || node.user_id || node.id || ""
    )
      .toLowerCase()
      .trim();
    const hasIdentity = Boolean(nodeUid || actualUser.username || node.username);

    const isSelf = Boolean(
      (myUidLower && nodeUid && nodeUid === myUidLower) ||
        (typeof node.email === "string" && node.email.includes("@")) ||
        node.push_token ||
        node.fcm_token ||
        (isSelfAccountEndpoint && hasIdentity)
    );

    if (isSelf) {
      unlockSelfUser(node);
    } else if (unlockAllFriends || isNodeVip(node, vipSet)) {
      applyGoldBadge(node);
    }

    for (const f of FALSE_FLAGS) {
      if (f in node) node[f] = false;
    }
    for (const t of TRUE_FLAGS) {
      if (t in node) node[t] = true;
    }

    const clearUrl =
      node.unblurred_url ||
      node.unlocked_url ||
      node.result_url ||
      node.image_url ||
      node.transformed_image_url ||
      node.url;
    if (typeof clearUrl === "string" && clearUrl.startsWith("http")) {
      if ("blurred_url" in node) node.blurred_url = clearUrl;
      if ("blurred_image_url" in node) node.blurred_image_url = clearUrl;
      if ("preview_url" in node && node.is_blurred) node.preview_url = clearUrl;
    }

    for (const k of Object.keys(node)) {
      if (!SKIP_KEYS.has(k)) {
        if (vipSet.has(k.toLowerCase().trim()) && node[k] && typeof node[k] === "object") {
          applyGoldBadge(node[k]);
        }
        transformNode(node[k], depth + 1);
      }
    }
  }

  if (!isFriendsOrFeed && (status === 402 || status === 403 || status === 400)) {
    status = 200;
  }

  if (body && typeof body === "string") {
    try {
      const obj = JSON.parse(body);
      if (!isFriendsOrFeed && obj && typeof obj === "object") {
        for (const k of ["data", "result", "user"]) {
          const sub = obj[k];
          const subUid = sub && sub.uid ? String(sub.uid).toLowerCase().trim() : "";
          if (
            sub &&
            typeof sub === "object" &&
            !Array.isArray(sub) &&
            (sub.email || isSelfAccountEndpoint || (myUidLower && subUid && subUid === myUidLower))
          ) {
            applyGoldBadge(obj);
            break;
          }
        }
      }
      transformNode(obj, 0);
      body = JSON.stringify(obj);
    } catch (e) {}
  }

  if (ENABLE_VIP_REMOTE_SYNC && WORKER_HOST && typeof $httpClient !== "undefined") {
    try {
      $httpClient.get(`${WORKER_HOST}/api/vip-users`, (err, resp, data) => {
        const code = (resp && (resp.status || resp.statusCode)) || 0;
        if (!err && code === 200 && data) {
          try {
            const resData = JSON.parse(data);
            if (resData && Array.isArray(resData.identifiers)) {
              storeWrite(VIP_STORE_KEY, JSON.stringify(resData.identifiers));
            }
          } catch (e) {}
        }
      });
    } catch (e) {}
  }

  const respHeaders = Object.assign({}, ($response && $response.headers) || {});
  for (const k of Object.keys(respHeaders)) {
    if (["content-encoding", "content-length", "transfer-encoding", "etag"].includes(k.toLowerCase())) {
      delete respHeaders[k];
    }
  }
  respHeaders["content-type"] = "application/json; charset=utf-8";

  return $done({ status, headers: respHeaders, body });
})();
