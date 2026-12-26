(() => {
  const TOKEN_KEY = "DTZ_AI_USER_TOKEN";
  const ICONS = {
    ai_rose_flower: "🌹",
    ai_shrek_ogre: "🧌",
    ai_superhero_cape: "🦸",
    ai_spooky_ghost: "👻",
    ai_pirate_hat: "🏴‍☠️",
    ai_volcano_lava: "🌋",
    ai_rain_storm: "⛈️",
    ai_fortnite_llama: "🦙",
    ai_watercolor_art: "🎨",
    ai_golden_hour: "🌅",
    ai_jungle_leaf: "🌿",
    ai_cute_zombie: "🧟",
    ai_fireworks: "🎆",
    ai_harry_potter: "🧙",
    ai_minecraft: "🧱",
    ai_fire_flame: "🔥",
    ai_giant_spider: "🕷️",
    ai_ocean_underwater: "🌊",
    ai_ufo_alien: "🛸",
    ai_sweet_hearts: "💛",
    disco_lights: "🪩",
    stk_dio_pm2: "✨",
    stk_dio_looksmaxing: "😎",
    stk_dio_influencer: "💅",
    stk_dio_toothless: "😁",
    stk_dio_orange_wig: "🧡",
    stk_dio_bye_brows: "😳",
    stk_dio_braces: "😬",
    stk_dio_tatted: "🖤",
    stk_dio_bearded: "🧔",
    stk_dio_buns: "🎀",
    stk_dio_mohawk: "⚡",
    stk_dio_bob: "💇",
    stk_dio_bowling_ball: "🥚",
    stk_dio_bleached_hair: "💛",
    stk_dio_princess: "👑",
    stk_dio_cash: "💸",
    stk_dio_slimed: "🟢",
    stk_dio_happy_birthday: "🎂",
    stk_dio_flower_crown: "🌸",
    stk_dio_cutesy: "🌷",
    stk_dio_sticker_face: "💕",
    stk_dio_love_bug: "💘",
    stk_dio_cowboy: "🤠",
    stk_dio_giraffe: "🦒",
    stk_dio_wedding: "💍",
    stk_dio_clown: "🤡",
    stk_dio_frosty: "❄️",
    stk_dio_elf: "🧝",
    stk_dio_santa: "🎅",
    stk_dio_easter_bunny: "🐰",
    stk_dio_leprechaun: "🍀",
    stk_dio_easter_chick: "🐥",
    stk_dio_lucky_face: "☘️",
  };

  const TONES = [
    { id: "none", label: "Gốc", css: "none" },
    { id: "warm", label: "Nắng ấm", css: "brightness(1.06) contrast(1.05) saturate(1.16) sepia(0.16)" },
    { id: "film", label: "Film 35mm", css: "contrast(1.08) saturate(0.88) sepia(0.22) brightness(1.02)" },
    { id: "bw", label: "Trắng đen", css: "grayscale(1) contrast(1.18)" },
    { id: "pastel", label: "Pastel", css: "brightness(1.1) contrast(0.92) saturate(1.18)" },
    { id: "cool", label: "Lạnh", css: "brightness(1.03) contrast(1.06) saturate(0.92) hue-rotate(8deg)" },
  ];

  const state = {
    activeTab: "ai",
    // AI Studio
    filters: [],
    aiCat: "ALL",
    selectedFilter: null,
    originalDataUrl: null,
    resultDataUrl: null,
    showingOriginal: false,
    quota: null,
    unitPrice: 3000,
    activeOrder: null,
    pollTimer: null,
    // Photobooth
    frames: window.BOOTH_FRAMES || [],
    frame: (window.BOOTH_FRAMES || [])[0] || null,
    frameCat: "ALL",
    frameRatio: "ALL",
    activeSlot: 0,
    tone: "none",
    slots: [],
    frameImageCache: new Map(),
    stream: null,
    facingMode: "user",
    countdownTimer: null,
  };

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function toast(msg, ms = 2700) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), ms);
  }
  function formatVnd(n) {
    return `${Number(n || 0).toLocaleString("vi-VN")}đ`;
  }
  function authHeaders(extra = {}) {
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? { ...extra, "X-User-Token": token } : extra;
  }
  function escHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  // =========================================================================
  // TAB SWITCHER
  // =========================================================================
  const viewAi = document.getElementById("viewAi");
  const viewBooth = document.getElementById("viewBooth");
  const tabBtnAi = document.getElementById("tabBtnAi");
  const tabBtnBooth = document.getElementById("tabBtnBooth");

  function switchTab(tab) {
    state.activeTab = tab;
    viewAi.hidden = tab !== "ai";
    viewBooth.hidden = tab !== "booth";
    tabBtnAi.classList.toggle("active", tab === "ai");
    tabBtnBooth.classList.toggle("active", tab === "booth");
    if (tab === "booth" && state.frame) {
      renderBoothCanvas();
    }
  }
  tabBtnAi.onclick = () => switchTab("ai");
  tabBtnBooth.onclick = () => switchTab("booth");

  // =========================================================================
  // SHARED QUOTA & AUTO-PAYMENT MODAL
  // =========================================================================
  const quotaPill = document.getElementById("quotaPill");
  const providerStatus = document.getElementById("providerStatus");
  const aiCountBadge = document.getElementById("aiCountBadge");
  const topupModal = document.getElementById("topupModal");
  const backupModal = document.getElementById("backupModal");
  const modalQuotaSummary = document.getElementById("modalQuotaSummary");
  const adminContactText = document.getElementById("adminContactText");
  const redeemCodeInput = document.getElementById("redeemCodeInput");
  const accountKeyDisplay = document.getElementById("accountKeyDisplay");
  const restoreKeyInput = document.getElementById("restoreKeyInput");

  const orderStepSelect = document.getElementById("orderStepSelect");
  const orderStepQr = document.getElementById("orderStepQr");
  const packGrid = document.getElementById("packGrid");
  const customQtyInput = document.getElementById("customQtyInput");
  const orderTotalText = document.getElementById("orderTotalText");
  const autoPayNote = document.getElementById("autoPayNote");
  const btnCreateOrder = document.getElementById("btnCreateOrder");
  const qrImage = document.getElementById("qrImage");
  const pollStatus = document.getElementById("pollStatus");
  const bankCodeTxt = document.getElementById("bankCodeTxt");
  const bankAccTxt = document.getElementById("bankAccTxt");
  const bankNameTxt = document.getElementById("bankNameTxt");
  const orderAmountTxt = document.getElementById("orderAmountTxt");
  const orderCodeTxt = document.getElementById("orderCodeTxt");

  function updatePackPrices() {
    const u = state.unitPrice || 3000;
    packGrid.querySelectorAll(".pack-btn").forEach((btn) => {
      btn.querySelector("span").textContent = formatVnd(Number(btn.dataset.qty || 1) * u);
    });
    const qty = Math.max(1, Math.min(500, Math.floor(Number(customQtyInput.value || 1))));
    orderTotalText.textContent = formatVnd(qty * u);
  }

  function updateQuotaUI(q, refreshBooth = true) {
    state.quota = q;
    if (q.userId) localStorage.setItem(TOKEN_KEY, q.userId);
    if (q.pricePerCredit) state.unitPrice = q.pricePerCredit;

    const total = q.totalRemaining ?? 0;
    const isAdmin = Boolean(q.isAdmin);
    quotaPill.classList.toggle("is-admin", isAdmin);
    if (isAdmin) {
      quotaPill.textContent = "👑 ADMIN • Không giới hạn";
      modalQuotaSummary.textContent = "👑 Chế độ Admin — Dùng thoải mái cả 2 tab không trừ lượt";
    } else {
      quotaPill.textContent =
        total > 0
          ? `Còn ${q.remainingFree}/${q.freeLimit} free${q.paidCredits > 0 ? ` + ${q.paidCredits} lượt` : ""}`
          : `Hết lượt • ${formatVnd(state.unitPrice)}/lượt`;
      modalQuotaSummary.textContent = `Còn ${q.remainingFree}/${q.freeLimit} lượt free • ${q.paidCredits} lượt đã mua • Giá ${formatVnd(state.unitPrice)}/lượt`;
    }
    adminLoginBox.hidden = isAdmin;
    adminPanelBox.hidden = !isAdmin;
    adminContactText.textContent = q.adminContact || "";
    accountKeyDisplay.textContent = q.accountKey || "---";
    providerStatus.textContent = q.providerConfigured
      ? `Sẵn sàng (${q.provider.toUpperCase()})`
      : "Chưa gắn API key AI";

    if (q.autoPayConfigured) {
      autoPayNote.textContent = "Quét VietQR bằng bất kỳ app ngân hàng nào — tự cộng lượt sau 2–5 giây.";
    } else if (q.bankConfigured) {
      autoPayNote.textContent = "Đã bật mã VietQR (chờ gắn SePay Webhook để tự động duyệt).";
    } else {
      autoPayNote.textContent = "Admin chưa cấu hình số TK ngân hàng — tạm dùng mã kích hoạt bên dưới.";
    }
    updatePackPrices();
    if (refreshBooth && state.frame) renderBoothCanvas(true);
  }

  function stopPolling() {
    if (state.pollTimer) {
      clearInterval(state.pollTimer);
      state.pollTimer = null;
    }
  }
  function startPollingOrder(orderCode) {
    stopPolling();
    state.pollTimer = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderCode)}`, { headers: authHeaders() });
        const data = await res.json();
        if (!res.ok || !data.order) return;
        if (data.order.status === "paid") {
          stopPolling();
          updateQuotaUI(data);
          orderStepQr.hidden = true;
          orderStepSelect.hidden = false;
          topupModal.hidden = true;
          toast(`Thanh toán thành công! Đã cộng tự động +${data.order.credits} lượt 🎉`, 4500);
        } else if (data.order.status === "expired") {
          stopPolling();
          pollStatus.innerHTML = "Đơn đã hết hạn — vui lòng tạo đơn mới.";
        }
      } catch (_e) {}
    }, 3000);
  }
  function showOrderQr(order) {
    state.activeOrder = order;
    qrImage.src = order.qrUrl;
    bankCodeTxt.textContent = order.bankCode || "-";
    bankAccTxt.textContent = order.bankAccountNo || "-";
    bankNameTxt.textContent = order.bankAccountName || "-";
    orderAmountTxt.textContent = formatVnd(order.amountVnd);
    orderCodeTxt.textContent = order.orderCode;
    pollStatus.innerHTML = '<span class="dot"></span> Đang chờ chuyển khoản (tự động duyệt sau 2–5 giây)...';
    orderStepSelect.hidden = true;
    orderStepQr.hidden = false;
    startPollingOrder(order.orderCode);
  }

  const adminModal = document.getElementById("adminModal");
  const adminLoginBox = document.getElementById("adminLoginBox");
  const adminPanelBox = document.getElementById("adminPanelBox");
  const adminSecretInput = document.getElementById("adminSecretInput");
  const adminStatsBox = document.getElementById("adminStatsBox");
  const genCodeCredits = document.getElementById("genCodeCredits");
  const genCodeResult = document.getElementById("genCodeResult");
  const genCodeValue = document.getElementById("genCodeValue");

  function openTopupModal() {
    if (state.quota && state.quota.isAdmin) {
      openAdminModal();
      return;
    }
    topupModal.hidden = false;
    updatePackPrices();
  }
  function closeTopupModal() { stopPolling(); topupModal.hidden = true; }
  quotaPill.onclick = openTopupModal;
  document.getElementById("btnOpenTopup").onclick = openTopupModal;
  document.getElementById("btnOpenTopupBooth").onclick = openTopupModal;
  document.getElementById("btnCloseTopup").onclick = closeTopupModal;

  async function loadAdminStats() {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (!res.ok) {
        adminStatsBox.textContent = "Không tải được thống kê.";
        return;
      }
      const u = data.users || {};
      const g = data.generations || {};
      const o = data.orders || {};
      adminStatsBox.innerHTML =
        `<div>👥 Tổng người dùng: <strong>${u.total_users || 0}</strong></div>` +
        `<div>🖼️ Tổng lượt rửa AI / xuất khung: <strong>${g.total_generations || 0}</strong></div>` +
        `<div>💰 Đơn đã duyệt: <strong>${o.paid_orders || 0}</strong> (${formatVnd(o.total_revenue_vnd || 0)})</div>`;
    } catch (_e) {
      adminStatsBox.textContent = "Lỗi tải thống kê.";
    }
  }
  function openAdminModal() {
    adminModal.hidden = false;
    const isAdmin = Boolean(state.quota && state.quota.isAdmin);
    adminLoginBox.hidden = isAdmin;
    adminPanelBox.hidden = !isAdmin;
    if (isAdmin) loadAdminStats();
  }
  document.getElementById("btnOpenAdmin").onclick = openAdminModal;
  document.getElementById("btnOpenAdminBooth").onclick = openAdminModal;
  document.getElementById("btnCloseAdmin").onclick = () => (adminModal.hidden = true);

  document.getElementById("btnAdminLogin").onclick = async () => {
    const secret = adminSecretInput.value.trim();
    if (!secret) return toast("Nhập mật khẩu ADMIN_SECRET!");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ secret }),
      });
      const data = await res.json();
      if (!res.ok) return toast(data.error || "Sai mật khẩu Admin");
      adminSecretInput.value = "";
      updateQuotaUI(data);
      loadAdminStats();
      toast("Đã bật chế độ Admin — dùng thoải mái không trừ lượt!");
    } catch (_e) {
      toast("Lỗi kết nối server");
    }
  };
  document.getElementById("btnAdminLogout").onclick = async () => {
    try {
      const res = await fetch("/api/admin/logout", { method: "POST", headers: authHeaders() });
      const data = await res.json();
      if (res.ok) updateQuotaUI(data);
      adminModal.hidden = true;
      toast("Đã thoát chế độ Admin");
    } catch (_e) {
      toast("Lỗi kết nối server");
    }
  };
  document.getElementById("btnGenCode").onclick = async () => {
    const credits = Math.max(1, Math.min(1000, Math.floor(Number(genCodeCredits.value || 10))));
    try {
      const res = await fetch("/api/admin/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credits, count: 1, maxUses: 1, note: `Admin tạo ${credits} lượt` }),
      });
      const data = await res.json();
      if (!res.ok || !data.codes || !data.codes[0]) return toast(data.error || "Không tạo được mã");
      genCodeValue.textContent = data.codes[0];
      genCodeResult.hidden = false;
      toast(`Đã tạo mã +${credits} lượt!`);
    } catch (_e) {
      toast("Lỗi kết nối server");
    }
  };
  document.getElementById("btnCopyGenCode").onclick = async () => {
    await navigator.clipboard.writeText(genCodeValue.textContent || "").catch(() => {});
    toast("Đã copy mã nạp!");
  };

  packGrid.querySelectorAll(".pack-btn").forEach((btn) => {
    btn.onclick = () => {
      packGrid.querySelectorAll(".pack-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      customQtyInput.value = btn.dataset.qty;
      updatePackPrices();
    };
  });
  customQtyInput.oninput = () => {
    const val = Math.floor(Number(customQtyInput.value || 1));
    packGrid.querySelectorAll(".pack-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.qty) === val));
    updatePackPrices();
  };
  btnCreateOrder.onclick = async () => {
    const qty = Math.max(1, Math.min(500, Math.floor(Number(customQtyInput.value || 0))));
    if (!Number.isFinite(qty) || qty < 1) return toast("Số lượt không hợp lệ");
    btnCreateOrder.disabled = true;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ credits: qty }),
      });
      const data = await res.json();
      if (!res.ok) return toast(data.message || data.error || "Không tạo được đơn hàng");
      showOrderQr(data.order);
    } catch (_e) {
      toast("Lỗi kết nối server");
    } finally {
      btnCreateOrder.disabled = false;
    }
  };
  document.getElementById("btnBackToSelect").onclick = () => { stopPolling(); orderStepQr.hidden = true; orderStepSelect.hidden = false; };
  document.getElementById("btnCopyAcc").onclick = async () => {
    if (state.activeOrder) await navigator.clipboard.writeText(state.activeOrder.bankAccountNo).catch(() => {});
    toast("Đã copy số tài khoản!");
  };
  document.getElementById("btnCopyMemo").onclick = async () => {
    if (state.activeOrder) await navigator.clipboard.writeText(state.activeOrder.orderCode).catch(() => {});
    toast("Đã copy nội dung chuyển khoản!");
  };
  document.getElementById("btnRedeem").onclick = async () => {
    const code = redeemCodeInput.value.trim();
    if (!code) return toast("Nhập mã nạp lượt trước nhé!");
    try {
      const res = await fetch("/api/redeem", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) return toast(data.error || "Mã không hợp lệ");
      updateQuotaUI(data);
      redeemCodeInput.value = "";
      closeTopupModal();
      toast(data.message || "Nạp lượt thành công!");
    } catch (_e) {
      toast("Lỗi kết nối server");
    }
  };

  document.getElementById("btnOpenBackup").onclick = () => (backupModal.hidden = false);
  document.getElementById("btnCloseBackup").onclick = () => (backupModal.hidden = true);
  document.getElementById("btnCopyKey").onclick = async () => {
    if (state.quota && state.quota.accountKey) await navigator.clipboard.writeText(state.quota.accountKey).catch(() => {});
    toast("Đã sao chép mã tài khoản!");
  };
  document.getElementById("btnRestoreKey").onclick = async () => {
    const key = restoreKeyInput.value.trim();
    if (!key) return toast("Nhập mã tài khoản cũ!");
    try {
      const res = await fetch("/api/account/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountKey: key }),
      });
      const data = await res.json();
      if (!res.ok) return toast(data.error || "Không tìm thấy tài khoản");
      updateQuotaUI(data);
      restoreKeyInput.value = "";
      backupModal.hidden = true;
      toast("Khôi phục tài khoản thành công!");
    } catch (_e) {
      toast("Lỗi kết nối server");
    }
  };

  // =========================================================================
  // TAB 1: AI FILTERS (54 UNIQUE)
  // =========================================================================
  const aiCatTabs = document.getElementById("aiCatTabs");
  const filterGrid = document.getElementById("filterGrid");
  const previewImg = document.getElementById("previewImg");
  const emptyStage = document.getElementById("emptyStage");
  const processingOverlay = document.getElementById("processingOverlay");
  const selectedFilterName = document.getElementById("selectedFilterName");
  const btnToggleCompare = document.getElementById("btnToggleCompare");
  const btnGenerate = document.getElementById("btnGenerate");
  const resultActions = document.getElementById("resultActions");
  const fileInput = document.getElementById("fileInput");
  const camInput = document.getElementById("camInput");

  function renderAiCatTabs() {
    const cats = ["ALL", ...new Set(state.filters.map((f) => f.category))];
    aiCatTabs.innerHTML = "";
    cats.forEach((c) => {
      const count = c === "ALL" ? state.filters.length : state.filters.filter((f) => f.category === c).length;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn" + (state.aiCat === c ? " active" : "");
      b.textContent = c === "ALL" ? `Tất cả (${count})` : `${c} (${count})`;
      b.onclick = () => { state.aiCat = c; renderAiCatTabs(); renderAiFilters(); };
      aiCatTabs.appendChild(b);
    });
  }

  function renderAiFilters() {
    const list = state.aiCat === "ALL"
      ? state.filters
      : state.filters.filter((f) => f.category === state.aiCat);

    filterGrid.innerHTML = list.map((f) => {
      const active = state.selectedFilter && state.selectedFilter.id === f.id;
      const c1 = (f.colors && f.colors[0]) || "#6366f1";
      const c2 = (f.colors && f.colors[1]) || "#ec4899";
      const emoji = ICONS[f.id] || "✨";
      const inner = f.iconUrl
        ? `<img src="${escHtml(f.iconUrl)}" alt="${escHtml(f.name)}" loading="lazy" data-fallback="${emoji}" />`
        : emoji;
      return `
        <button type="button" class="filter-card${active ? " active" : ""}" data-id="${escHtml(f.id)}">
          <div class="filter-swatch" style="background:linear-gradient(135deg,${c1},${c2})">${inner}</div>
          <div class="filter-name">${escHtml(f.name)}</div>
          <div class="filter-cat-tag">${escHtml(f.category)}</div>
        </button>`;
    }).join("");

    filterGrid.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.onerror = () => {
        const parent = img.parentElement;
        if (parent) parent.textContent = img.dataset.fallback || "✨";
      };
    });
    filterGrid.querySelectorAll(".filter-card").forEach((el) => {
      el.onclick = () => {
        state.selectedFilter = state.filters.find((f) => f.id === el.dataset.id) || null;
        selectedFilterName.textContent = state.selectedFilter ? `${state.selectedFilter.name} (${state.selectedFilter.category})` : "Chưa chọn";
        renderAiFilters();
      };
    });
  }

  function compressImageFile(file, maxDim = 1024, quality = 0.88) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement("canvas");
          c.width = Math.round(img.naturalWidth * scale);
          c.height = Math.round(img.naturalHeight * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleAiFile(file) {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      state.originalDataUrl = dataUrl;
      state.resultDataUrl = null;
      state.showingOriginal = false;
      previewImg.src = dataUrl;
      previewImg.hidden = false;
      emptyStage.hidden = true;
      btnToggleCompare.hidden = true;
      resultActions.hidden = true;
    } catch (_e) {
      toast("Không đọc được file ảnh");
    }
  }

  document.getElementById("btnUpload").onclick = () => fileInput.click();
  document.getElementById("btnCamera").onclick = () => camInput.click();
  fileInput.onchange = (e) => { handleAiFile(e.target.files[0]); e.target.value = ""; };
  camInput.onchange = (e) => { handleAiFile(e.target.files[0]); e.target.value = ""; };

  btnToggleCompare.onclick = () => {
    if (!state.resultDataUrl) return;
    state.showingOriginal = !state.showingOriginal;
    previewImg.src = state.showingOriginal ? state.originalDataUrl : state.resultDataUrl;
    btnToggleCompare.textContent = state.showingOriginal ? "Xem ảnh AI" : "Xem ảnh gốc";
  };

  btnGenerate.onclick = async () => {
    if (!state.originalDataUrl) return toast("Vui lòng chọn hoặc chụp ảnh trước!");
    if (!state.selectedFilter) return toast("Vui lòng chọn 1 bộ lọc AI!");

    processingOverlay.hidden = false;
    btnGenerate.disabled = true;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          filterId: state.selectedFilter.id,
          mimeType: "image/jpeg",
          imageBase64: state.originalDataUrl,
        }),
      });
      const data = await res.json();
      if (res.status === 402) {
        updateQuotaUI(data);
        openTopupModal();
        toast("Đã hết lượt! Quét VietQR để mua thêm (3.000đ/lượt).");
        return;
      }
      if (!res.ok) return toast(data.message || data.error || "Rửa ảnh thất bại");

      updateQuotaUI(data);
      state.resultDataUrl = data.imageDataUrl;
      state.showingOriginal = false;
      previewImg.src = data.imageDataUrl;
      btnToggleCompare.hidden = false;
      btnToggleCompare.textContent = "Xem ảnh gốc";
      resultActions.hidden = false;
      toast("Rửa ảnh thành công!");
    } catch (_e) {
      toast("Lỗi mạng khi gửi ảnh");
    } finally {
      processingOverlay.hidden = true;
      btnGenerate.disabled = false;
    }
  };

  async function saveOrShareBlob(blob, filename, title) {
    const file = new File([blob], filename, { type: blob.type || "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title });
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast("Đã tải ảnh PNG!");
  }

  document.getElementById("btnSaveResult").onclick = async () => {
    if (!state.resultDataUrl) return;
    try {
      const blob = await (await fetch(state.resultDataUrl)).blob();
      await saveOrShareBlob(blob, `dinhtunz-${state.selectedFilter ? state.selectedFilter.id : "ai"}.png`, "DinhTunz AI Filter");
    } catch (err) {
      if (err && err.name !== "AbortError") toast("Không lưu được ảnh");
    }
  };

  // Send washed AI photo directly into Photobooth Slot #1
  document.getElementById("btnSendToBooth").onclick = () => {
    if (!state.resultDataUrl) return;
    const img = new Image();
    img.onload = () => {
      syncSlotArray();
      state.slots[0] = { img, zoom: 1, ox: 0, oy: 0, flip: false };
      state.activeSlot = 0;
      renderSlotPills();
      syncSliders();
      switchTab("booth");
      toast("Đã đưa ảnh AI vào Ô #1 — chọn khung để ghép ngay!");
    };
    img.src = state.resultDataUrl;
  };

  // =========================================================================
  // TAB 2: 32 PHOTOBOOTH / TREND / TẾT FRAMES (FREE 0Đ)
  // =========================================================================
  const canvas = document.getElementById("boothCanvas");
  const ctx = canvas.getContext("2d");
  const canvasLoading = document.getElementById("canvasLoading");
  const activeFrameName = document.getElementById("activeFrameName");
  const activeFrameMeta = document.getElementById("activeFrameMeta");
  const slotPills = document.getElementById("slotPills");
  const frameGrid = document.getElementById("frameGrid");
  const frameCatTabs = document.getElementById("frameCatTabs");
  const ratioToggle = document.getElementById("ratioToggle");
  const toneChips = document.getElementById("toneChips");
  const zoomRange = document.getElementById("zoomRange");
  const xRange = document.getElementById("xRange");
  const yRange = document.getElementById("yRange");
  const zoomVal = document.getElementById("zoomVal");
  const xVal = document.getElementById("xVal");
  const yVal = document.getElementById("yVal");
  const multiFileInput = document.getElementById("multiFileInput");
  const slotFileInput = document.getElementById("slotFileInput");
  const camFallbackInput = document.getElementById("camFallbackInput");
  const cameraModal = document.getElementById("cameraModal");
  const camTitle = document.getElementById("camTitle");
  const camVideo = document.getElementById("camVideo");
  const camCountdown = document.getElementById("camCountdown");

  function createEmptySlot() { return { img: null, zoom: 1, ox: 0, oy: 0, flip: false }; }
  function syncSlotArray() {
    if (!state.frame) return;
    while (state.slots.length < state.frame.slotCount) state.slots.push(createEmptySlot());
    if (state.activeSlot >= state.frame.slotCount) state.activeSlot = 0;
  }
  function loadFrameImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }
  async function getFrameOverlay(frame) {
    if (state.frameImageCache.has(frame.id)) return state.frameImageCache.get(frame.id);
    const img = await loadFrameImage(frame.imageUrl);
    state.frameImageCache.set(frame.id, img);
    return img;
  }

  function drawCoverPhoto(slotData, box) {
    const img = slotData.img;
    if (!img) return;
    const { x, y, w, h } = box;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = w / h;
    let baseW = w, baseH = h;
    if (imgRatio > boxRatio) baseW = h * imgRatio;
    else baseH = w / imgRatio;

    const drawW = baseW * slotData.zoom;
    const drawH = baseH * slotData.zoom;
    const shiftX = slotData.ox * (Math.max(0, (drawW - w) / 2) || w * 0.25);
    const shiftY = slotData.oy * (Math.max(0, (drawH - h) / 2) || h * 0.25);
    const toneObj = TONES.find((t) => t.id === state.tone);

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.filter = toneObj ? toneObj.css : "none";
    ctx.translate(x + w / 2 + shiftX, y + h / 2 + shiftY);
    if (slotData.flip) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }

  let renderToken = 0;
  function drawPreviewWatermark(w, h) {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
    ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
    ctx.lineWidth = 4;
    ctx.font = "800 58px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let ry = -h; ry <= h; ry += 280) {
      for (let rx = -w; rx <= w; rx += 540) {
        ctx.strokeText("DINHTUNZ PREVIEW", rx, ry);
        ctx.fillText("DINHTUNZ PREVIEW", rx, ry);
      }
    }
    ctx.restore();
  }

  async function renderBoothCanvas(includeWatermark = true) {
    if (!state.frame) return;
    const token = ++renderToken;
    const f = state.frame;
    canvas.width = f.width;
    canvas.height = f.height;
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, f.width, f.height);

    f.slots.forEach((box, idx) => {
      const s = state.slots[idx];
      if (s && s.img) {
        drawCoverPhoto(s, box);
      } else {
        const isSel = idx === state.activeSlot;
        ctx.fillStyle = isSel ? "#1f2937" : "#151c2c";
        ctx.fillRect(box.x, box.y, box.w, box.h);
        ctx.save();
        ctx.strokeStyle = isSel ? "#facc15" : "rgba(148,163,184,0.45)";
        ctx.lineWidth = isSel ? 6 : 3;
        ctx.setLineDash([18, 12]);
        ctx.strokeRect(box.x + 12, box.y + 12, box.w - 24, box.h - 24);
        ctx.restore();
        ctx.fillStyle = isSel ? "#facc15" : "#94a3b8";
        ctx.font = "700 42px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`+ Ô #${idx + 1}`, box.x + box.w / 2, box.y + box.h / 2);
      }
    });

    try {
      const overlay = await getFrameOverlay(f);
      if (token !== renderToken) return;
      canvasLoading.classList.add("hidden");
      ctx.drawImage(overlay, 0, 0, f.width, f.height);
      const isAdmin = Boolean(state.quota && state.quota.isAdmin);
      const hasAnyPhoto = state.slots.some((s) => s && s.img);
      if (includeWatermark && !isAdmin && hasAnyPhoto) {
        drawPreviewWatermark(f.width, f.height);
      }
    } catch (_e) {
      if (token !== renderToken) return;
      canvasLoading.classList.add("hidden");
      toast("Không tải được ảnh khung");
    }
  }

  function renderSlotPills() {
    if (!state.frame) return;
    slotPills.innerHTML = "";
    for (let i = 0; i < state.frame.slotCount; i++) {
      const b = document.createElement("button");
      b.type = "button";
      const filled = Boolean(state.slots[i] && state.slots[i].img);
      b.className = "slot-pill" + (i === state.activeSlot ? " active" : "") + (filled ? " filled" : "");
      b.textContent = `Ô ${i + 1}${filled ? " ✓" : ""}`;
      b.onclick = () => { state.activeSlot = i; syncSliders(); renderSlotPills(); renderBoothCanvas(); };
      slotPills.appendChild(b);
    }
  }
  function syncSliders() {
    const slot = state.slots[state.activeSlot] || createEmptySlot();
    zoomRange.value = Math.round(slot.zoom * 100);
    xRange.value = Math.round(slot.ox * 100);
    yRange.value = Math.round(slot.oy * 100);
    zoomVal.textContent = `${zoomRange.value}%`;
    xVal.textContent = `${xRange.value}%`;
    yVal.textContent = `${yRange.value}%`;
  }
  function selectFrame(frame) {
    state.frame = frame;
    syncSlotArray();
    activeFrameName.textContent = frame.name;
    activeFrameMeta.textContent = `${frame.ratio} • ${frame.width}×${frame.height} • ${frame.slotCount} ô ảnh`;
    canvasLoading.classList.remove("hidden");
    renderSlotPills();
    syncSliders();
    renderFrameGrid();
    renderBoothCanvas();
  }
  function renderToneChips() {
    toneChips.innerHTML = "";
    TONES.forEach((t) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn" + (state.tone === t.id ? " active" : "");
      b.textContent = t.label;
      b.onclick = () => { state.tone = t.id; renderToneChips(); renderBoothCanvas(); };
      toneChips.appendChild(b);
    });
  }
  function renderRatioToggle() {
    ratioToggle.innerHTML = "";
    ["ALL", "1:1", "3:4"].forEach((r) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn" + (state.frameRatio === r ? " active" : "");
      b.textContent = r === "ALL" ? "Mọi tỷ lệ" : r;
      b.onclick = () => { state.frameRatio = r; renderRatioToggle(); renderFrameGrid(); };
      ratioToggle.appendChild(b);
    });
  }
  function renderFrameCatTabs() {
    const cats = ["ALL", ...new Set(state.frames.map((f) => f.category))];
    frameCatTabs.innerHTML = "";
    cats.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn" + (state.frameCat === c ? " active" : "");
      b.textContent = c === "ALL" ? `Tất cả (${state.frames.length})` : c;
      b.onclick = () => { state.frameCat = c; renderFrameCatTabs(); renderFrameGrid(); };
      frameCatTabs.appendChild(b);
    });
  }
  function renderFrameGrid() {
    const list = state.frames.filter(
      (f) => (state.frameCat === "ALL" || f.category === state.frameCat) && (state.frameRatio === "ALL" || f.ratio === state.frameRatio)
    );
    frameGrid.innerHTML = list.map((f) => `
      <button type="button" class="frame-card${state.frame && state.frame.id === f.id ? " active" : ""}" data-id="${escHtml(f.id)}">
        <div class="thumb-wrap"><img src="${escHtml(f.imageUrl)}" alt="${escHtml(f.name)}" loading="lazy" /></div>
        <div class="filter-name">${escHtml(f.name)}</div>
        <div class="filter-cat-tag">${escHtml(f.ratio)} • ${f.slotCount} ảnh</div>
      </button>`).join("");
    frameGrid.querySelectorAll(".frame-card").forEach((el) => {
      el.onclick = () => {
        const found = state.frames.find((f) => f.id === el.dataset.id);
        if (found) selectFrame(found);
      };
    });
  }

  function readFileAsImage(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = r.result;
      };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }
  async function assignFilesToSlots(fileList, startIdx) {
    const files = Array.from(fileList || []);
    if (!files.length || !state.frame) return;
    let idx = startIdx;
    for (const f of files) {
      if (idx >= state.frame.slotCount) break;
      try {
        const img = await readFileAsImage(f);
        state.slots[idx] = { img, zoom: 1, ox: 0, oy: 0, flip: false };
        state.activeSlot = idx++;
      } catch (_e) { toast("Không đọc được file ảnh"); }
    }
    syncSliders(); renderSlotPills(); renderBoothCanvas();
  }

  document.getElementById("btnPickMulti").onclick = () => multiFileInput.click();
  multiFileInput.onchange = async (e) => { await assignFilesToSlots(e.target.files, 0); e.target.value = ""; };
  slotFileInput.onchange = async (e) => { await assignFilesToSlots(e.target.files, state.activeSlot); e.target.value = ""; };
  camFallbackInput.onchange = async (e) => { await assignFilesToSlots(e.target.files, state.activeSlot); e.target.value = ""; };

  zoomRange.oninput = () => { const s = state.slots[state.activeSlot]; if (s) { s.zoom = Number(zoomRange.value) / 100; zoomVal.textContent = `${zoomRange.value}%`; renderBoothCanvas(); } };
  xRange.oninput = () => { const s = state.slots[state.activeSlot]; if (s) { s.ox = Number(xRange.value) / 100; xVal.textContent = `${xRange.value}%`; renderBoothCanvas(); } };
  yRange.oninput = () => { const s = state.slots[state.activeSlot]; if (s) { s.oy = Number(yRange.value) / 100; yVal.textContent = `${yRange.value}%`; renderBoothCanvas(); } };

  document.getElementById("btnFlipSlot").onclick = () => { const s = state.slots[state.activeSlot]; if (!s || !s.img) return toast("Chọn ảnh cho ô này trước!"); s.flip = !s.flip; renderBoothCanvas(); };
  document.getElementById("btnResetSlot").onclick = () => { const s = state.slots[state.activeSlot]; if (s) { s.zoom = 1; s.ox = 0; s.oy = 0; syncSliders(); renderBoothCanvas(); } };
  document.getElementById("btnSwapSlot").onclick = () => {
    if (!state.frame || state.frame.slotCount < 2) return;
    const next = (state.activeSlot + 1) % state.frame.slotCount;
    const tmp = state.slots[state.activeSlot];
    state.slots[state.activeSlot] = state.slots[next];
    state.slots[next] = tmp;
    state.activeSlot = next;
    syncSliders(); renderSlotPills(); renderBoothCanvas();
  };
  document.getElementById("btnClearSlot").onclick = () => { state.slots[state.activeSlot] = createEmptySlot(); syncSliders(); renderSlotPills(); renderBoothCanvas(); };

  let dragState = null;
  canvas.addEventListener("pointerdown", (ev) => {
    if (!state.frame) return;
    const rect = canvas.getBoundingClientRect();
    const px = (ev.clientX - rect.left) * (canvas.width / rect.width);
    const py = (ev.clientY - rect.top) * (canvas.height / rect.height);
    let hit = -1;
    for (let i = state.frame.slots.length - 1; i >= 0; i--) {
      const b = state.frame.slots[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { hit = i; break; }
    }
    if (hit < 0) return;
    state.activeSlot = hit;
    renderSlotPills(); syncSliders();
    const s = state.slots[hit];
    dragState = { slotIdx: hit, startX: ev.clientX, startY: ev.clientY, origOx: s.ox, origOy: s.oy, moved: false };
    canvas.setPointerCapture(ev.pointerId);
    renderBoothCanvas();
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (!dragState) return;
    const dx = ev.clientX - dragState.startX;
    const dy = ev.clientY - dragState.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragState.moved = true;
    const s = state.slots[dragState.slotIdx];
    if (!s || !s.img || !dragState.moved) return;
    s.ox = Math.max(-1, Math.min(1, dragState.origOx + dx / 110));
    s.oy = Math.max(-1, Math.min(1, dragState.origOy + dy / 110));
    syncSliders(); renderBoothCanvas();
  });
  canvas.addEventListener("pointerup", () => {
    if (!dragState) return;
    const s = state.slots[dragState.slotIdx];
    const shouldPick = !dragState.moved && (!s || !s.img);
    dragState = null;
    if (shouldPick) slotFileInput.click();
  });

  function stopCamera() {
    clearInterval(state.countdownTimer);
    camCountdown.hidden = true;
    if (state.stream) { state.stream.getTracks().forEach((t) => t.stop()); state.stream = null; }
    cameraModal.hidden = true;
  }
  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return camFallbackInput.click();
    try {
      if (state.stream) state.stream.getTracks().forEach((t) => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: state.facingMode, width: { ideal: 1080 }, height: { ideal: 1440 } }, audio: false });
      state.stream = stream;
      camVideo.srcObject = stream;
      camVideo.classList.toggle("mirror", state.facingMode === "user");
      camTitle.textContent = `Chụp ô #${state.activeSlot + 1}`;
      cameraModal.hidden = false;
    } catch (_e) { camFallbackInput.click(); }
  }
  function captureFromVideo() {
    if (!camVideo.videoWidth) return;
    const tmp = document.createElement("canvas");
    tmp.width = camVideo.videoWidth; tmp.height = camVideo.videoHeight;
    const tctx = tmp.getContext("2d");
    if (state.facingMode === "user") { tctx.translate(tmp.width, 0); tctx.scale(-1, 1); }
    tctx.drawImage(camVideo, 0, 0);
    const img = new Image();
    img.onload = () => {
      state.slots[state.activeSlot] = { img, zoom: 1, ox: 0, oy: 0, flip: false };
      renderSlotPills(); syncSliders(); renderBoothCanvas();
      const nextEmpty = state.slots.findIndex((s) => !s.img);
      if (nextEmpty >= 0) { state.activeSlot = nextEmpty; camTitle.textContent = `Chụp ô #${nextEmpty + 1}`; }
      else { stopCamera(); toast("Đã đủ ảnh cho tất cả ô!"); }
    };
    img.src = tmp.toDataURL("image/jpeg", 0.94);
  }
  document.getElementById("btnOpenLiveCam").onclick = startCamera;
  document.getElementById("btnCloseCam").onclick = stopCamera;
  document.getElementById("btnSwitchCam").onclick = () => { state.facingMode = state.facingMode === "user" ? "environment" : "user"; startCamera(); };
  document.getElementById("btnShutterNow").onclick = captureFromVideo;
  document.getElementById("btnShutter").onclick = () => {
    clearInterval(state.countdownTimer);
    let sec = 3;
    camCountdown.textContent = String(sec); camCountdown.hidden = false;
    state.countdownTimer = setInterval(() => {
      sec--;
      if (sec <= 0) { clearInterval(state.countdownTimer); camCountdown.hidden = true; captureFromVideo(); }
      else camCountdown.textContent = String(sec);
    }, 1000);
  };

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  document.getElementById("btnSaveBooth").onclick = async () => {
    if (!state.frame) return;
    if (!state.slots.some((s) => s && s.img)) {
      return toast("Vui lòng chọn ít nhất 1 ảnh vào khung trước!");
    }

    const saveBtn = document.getElementById("btnSaveBooth");
    saveBtn.disabled = true;
    try {
      // Thu 1 lượt trên server (Admin tự động miễn phí không giới hạn)
      const chargeRes = await fetch("/api/booth/charge", {
        method: "POST",
        headers: authHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ frameId: state.frame.id }),
      });
      const chargeData = await chargeRes.json();
      if (chargeRes.status === 402) {
        updateQuotaUI(chargeData);
        openTopupModal();
        toast("Đã hết lượt! Quét VietQR (3.000đ/lượt) để tải ảnh không watermark.");
        return;
      }
      if (!chargeRes.ok) {
        toast(chargeData.message || chargeData.error || "Không thể xuất ảnh");
        return;
      }

      updateQuotaUI(chargeData, false);
      // Render bản gốc KHÔNG watermark để xuất
      await renderBoothCanvas(false);
      const blob = await new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/png"));
      await saveOrShareBlob(blob, `dinhtunz-${state.frame.id}.png`, state.frame.name);
      if (chargeData.isAdmin) toast("👑 Đã xuất ảnh Admin (không trừ lượt)!");
      else toast("Đã xuất ảnh không watermark (-1 lượt)!");
    } catch (err) {
      if (err && err.name !== "AbortError") toast("Không xuất được ảnh");
    } finally {
      saveBtn.disabled = false;
      renderBoothCanvas(true);
    }
  };

  // =========================================================================
  // INIT
  // =========================================================================
  async function init() {
    renderToneChips();
    renderRatioToggle();
    renderFrameCatTabs();
    if (state.frames.length) selectFrame(state.frames[0]);

    try {
      const [filtersRes, meRes] = await Promise.all([
        fetch("/api/filters"),
        fetch("/api/me", { headers: authHeaders() }),
      ]);
      const filtersData = await filtersRes.json();
      state.filters = filtersData.filters || [];
      aiCountBadge.textContent = String(state.filters.length);
      if (state.filters.length) {
        state.selectedFilter = state.filters[0];
        selectedFilterName.textContent = `${state.selectedFilter.name} (${state.selectedFilter.category})`;
      }
      renderAiCatTabs();
      renderAiFilters();

      const meData = await meRes.json();
      if (meRes.ok) updateQuotaUI(meData);
      else toast(meData.message || "Chưa kết nối được database D1");
    } catch (_e) {
      toast("Không kết nối được server");
    }
  }

  init();
})();
